// OAuth for the theme deploy scripts.
//
// Exchanges a confidential OAuth client's credentials for a short-lived access
// token (client_credentials grant), restricted to the scopes the caller needs.
// https://developer.zendesk.com/api-reference/ticketing/oauth/grant_type_tokens/
//
// The token acts as the Zendesk user who owns the OAuth client, so that user
// must be allowed to use the endpoints (theming: Guide managers). The scopes
// further limit what the token can be used for.

// Long enough to cover the build-free part of a deploy, including the
// job-status wait (MAX_WAIT_TIME, 5 minutes). Zendesk accepts 300-172800.
const TOKEN_LIFETIME_SECONDS = 15 * 60;

const REQUIRED_ENV = ['ZENDESK_SUBDOMAIN', 'ZENDESK_OAUTH_CLIENT_ID', 'ZENDESK_OAUTH_CLIENT_SECRET'];

function missingEnv() {
    return REQUIRED_ENV.filter(name => !process.env[name]);
}

async function getAccessToken(scopes) {
    const response = await fetch(`https://${process.env.ZENDESK_SUBDOMAIN}.zendesk.com/oauth/tokens`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            grant_type: 'client_credentials',
            client_id: process.env.ZENDESK_OAUTH_CLIENT_ID,
            client_secret: process.env.ZENDESK_OAUTH_CLIENT_SECRET,
            // Space-separated string: Zendesk documents that an array creates
            // a token that is refused on every request.
            scope: scopes.join(' '),
            expires_in: TOKEN_LIFETIME_SECONDS,
        }),
    });

    if (!response.ok) {
        // The error body describes the failure (e.g. invalid_client,
        // invalid_scope) and does not echo the client secret.
        const text = await response.text();
        throw new Error(`OAuth token request failed: ${response.status} ${response.statusText}: ${text}`);
    }

    const data = await response.json();
    if (!data.access_token) {
        throw new Error('OAuth token response did not include an access_token.');
    }
    // Keep the token out of the Actions log even if something prints it.
    console.log(`::add-mask::${data.access_token}`);
    console.log(`Obtained OAuth access token (scope: ${data.scope || scopes.join(' ')}, expires in ${data.expires_in || TOKEN_LIFETIME_SECONDS}s).`);
    return data.access_token;
}

// Returns a function that resolves to an access token, requesting it once on
// first use and reusing it for the rest of the run.
function createTokenProvider(scopes) {
    let tokenPromise;
    return () => {
        if (!tokenPromise) tokenPromise = getAccessToken(scopes);
        return tokenPromise;
    };
}

module.exports = { REQUIRED_ENV, missingEnv, createTokenProvider };
