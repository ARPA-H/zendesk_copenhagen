import{p as e,r as t,aY as n,h as s,M as a,aZ as r,j as i,a_ as o,a$ as l,a4 as c,u,b0 as d,a3 as h,b1 as m,b2 as p,b3 as g,au as f,c as j,d as b,b4 as v,O as x,S as w,aG as y,A as _,aW as k,aR as $,aS as C,aU as S,aQ as q,b5 as L,b6 as E,b7 as I,ay as T,n as A,B as z,G as R,H as F,J as N,K as P,L as U,N as M,Q as O,g as H,b8 as D,b9 as B,R as V,ba as G,x as W,k as J,m as K,bb as Z,aB as Q,v as X,F as Y,a as ee,f as te,aX as ne,bc as se,bd as ae}from"shared";import{i as re,h as ie,g as oe,b as le,u as ce,A as ue,R as de,t as he}from"ticket-fields";const me="attachments",pe="zen:custom_object:standard::itam_asset_type",ge="zen:custom_object:standard::itam_asset",fe="is-service-catalog-preview",je="preview",be="true",ve=["true","false"],xe=["pre","strong","b","p","blockquote","ul","ol","li","h2","h3","h4","i","em","br"],we={priority:["priority","basic_priority"],type:["tickettype"]},ye={"www.youtube.com":"/embed/","www.youtube-nocookie.com":"/embed/","player.vimeo.com":"/video/"};function _e(t){return e.sanitize(t,{ADD_ATTR:["target"]})}function ke(e){if(!e)return"";const t=document.createElement("template");return t.innerHTML=e,t.content.textContent??""}e.addHook("uponSanitizeElement",(e,t)=>{if("iframe"===t.tagName){(function(e){const t=e?.trim();if(!t)return!1;try{const e=new URL(t,window.location.origin);if(e.origin===window.location.origin)return!0;const n=ye[e.hostname];return"https:"===e.protocol&&""===e.port&&void 0!==n&&e.pathname.startsWith(n)}catch{return!1}})(e instanceof Element?e.getAttribute("src"):null)||e.parentNode?.removeChild(e)}});const $e=/^\d{4}-\d{2}-\d{2}$/,Ce=/^[0-9A-HJKMNP-TV-Z]{26}$/i,Se=/^\d+$/;function qe(e,t){const n=e.trim();if(""!==n&&!Number.isNaN(Number(n))){const e=Number(n);return t.find(t=>t.id===e)}const s=we[n];if(s)return t.find(e=>s.includes(e.type))}function Le(t,n){const s=e.sanitize(n,{ALLOWED_TAGS:xe});switch(t.type){case"partialcreditcard":{const e=s.replace(/\D/g,"");return e?e.slice(-4):void 0}case"multiselect":return s.split(",").filter(e=>t.options.some(t=>t.value===e));case"checkbox":if(!ve.includes(s))return;return"true"===s;case"date":return function(e){if(!$e.test(e))return!1;const t=new Date(e),[n,s,a]=e.split("-").map(Number);return t.getUTCFullYear()===n&&t.getUTCMonth()+1===s&&t.getUTCDate()===a}(s)?s:void 0;case"lookup":if(function(e){return e.relationship_target_type===ge||e.relationship_target_type===pe}(t))return;if(!(re(t)?Se.test(s):Ce.test(s)))return;return s;default:return s}}function Ee(){return t.useMemo(()=>"undefined"==typeof window?new Map:function(e,t=e.length){const n=new Map;if(t>2048)return n;const s=new URLSearchParams(e);for(const[e,t]of s){if(!e.startsWith("tf_"))continue;const s=e.substring(3);0!==s.length&&n.set(s,t)}return n}(window.location.search,window.location.href.length),[])}const Ie=e=>"tagger"===e.type?e.custom_field_options.find(e=>e.default)?.value??null:null,Te=["standard::service_catalog_item","standard::service_catalog_category"],Ae=async(e,t)=>{const[s,a]=await Promise.all([fetch(`/api/v2/ticket_forms/${e}`),fetch(`/api/v2/ticket_fields?locale=${t}`)]);if(!s.ok)throw new Error("Error fetching form data");if(!a.ok)throw new Error("Error fetching fields data");const r=await s.json(),i=await a.json();if(!r.ticket_form.active)throw new Error("Associated ticket form is not active");const o=r.ticket_form,l=o.ticket_field_ids,c=o.end_user_conditions||[],u=i.ticket_fields;let d=null,h=null;const m=l.map(e=>{const t=u.find(t=>t.id===e);return t&&"subject"!==t.type&&"description"!==t.type&&t.active&&t.editable_in_portal?"lookup"===t.type&&(e=>{const t=le(e.relationship_target_type);return Te.includes(t)})(t)?("standard::service_catalog_item"===le(t.relationship_target_type)?d=t:(e=>"standard::service_catalog_category"===le(e.relationship_target_type))(t)&&(h=t),null):(e=>{const{id:t,type:s,description:a,title_in_portal:r,custom_field_options:i,required_in_portal:o,relationship_target_type:l,relationship_filter:c}=e;return{id:t,type:s,name:`custom_fields_${t}`,description:_e(n(a)),label:r,options:i,required:o,relationship_target_type:l,relationship_filter:c,error:null,value:Ie(e)}})(t):null}).filter(Boolean);if(!d)throw new Error("Associated lookup field not found");return{requestFields:m,associatedLookupField:d,categoryLookupField:h,endUserConditions:c}};function ze(e,n){const[s,a]=t.useState([]),[r,i]=t.useState([]),[o,l]=t.useState(),[c,u]=t.useState(null),[d,h]=t.useState(null),[m,p]=t.useState(!1),g=t.useMemo(()=>((e,t)=>{const n=e?.is_hidden??!1,s=e?.asset_type_ids??[];return{assetTypeIds:s,assetIds:t?.asset_filter_ids??[],isAssetTypeHidden:n,assetTypeHiddenValue:n&&s[0]?s[0]:"",assetTypeLabel:e?.name,assetTypeDescription:e?.description,assetTypeIsRequired:e?.is_required||!1,assetLabel:t?.name,assetDescription:t?.description,assetIsRequired:t?.is_required||!1}})(e?.asset_type_option,e?.asset_option),[e]),f=Ee();t.useEffect(()=>{if(!e?.form_id)return;let t=!0;return(async()=>{p(!0),h(null);try{const s=await Ae(e.form_id,n);if(!t)return;const{requestFields:r,associatedLookupField:o,categoryLookupField:c,endUserConditions:d}=s;l(o),u(c),i(d);const h=((e,t)=>e.map(e=>e.relationship_target_type===pe?{...e,label:t.assetTypeLabel||e.label,description:_e(t.assetTypeDescription||e.description),required:t.assetTypeIsRequired||e.required}:e.relationship_target_type===ge?{...e,label:t.assetLabel||e.label,description:_e(t.assetDescription||e.description),required:t.assetIsRequired||e.required}:e))(r,g),m=function(e,t){if(0===t.size)return e;const n=new Set;let s=e;for(const[e,a]of t){const t=qe(e,s);if(!t||n.has(t.id))continue;const r=Le(t,a);void 0!==r&&(n.add(t.id),s=s.map(e=>e.id===t.id?{...e,value:r}:e))}return s}(h,f);a(m)}catch(e){t&&h(e)}finally{t&&p(!1)}})(),()=>{t=!1}},[n,e?.form_id,g,f]);const j=t.useCallback((e,t)=>{const n=ie({...e,value:t});a(s=>s.map(s=>s.name===e.name?{...s,value:t,error:n?null:s.error}:s))},[]);return{requestFields:oe(s,r),associatedLookupField:o,categoryLookupField:c,error:d,setRequestFields:a,handleChange:j,isRequestFieldsLoading:m,assetTypeHiddenValue:g.assetTypeHiddenValue,isAssetTypeHidden:g.isAssetTypeHidden,assetTypeIds:g.assetTypeIds,assetIds:g.assetIds}}const Re=a(c)`
  background-color: ${({theme:e})=>s({theme:e,hue:"grey",shade:100})};
  width: ${e=>"large"===e.size?72:40}px !important;
  height: ${e=>"large"===e.size?72:40}px !important;

  /* Iconify sets (uil, mdi, etc.) bake their own padding into the 24x24
     viewBox, so shrinking the svg box further on top of that made icons look
     much smaller than uploaded PNGs, which are full-bleed. Fill the avatar
     the same way img does (Garden's default "& > img { width/height: 100% }")
     instead of applying an extra size reduction.
     !important needed: Garden's own "&& > svg { width: 1em; height: 1em }"
     rule has identical specificity, so cascade order alone can't be trusted. */
  && > svg {
    width: 100% !important;
    height: 100% !important;
    color: ${({theme:e})=>s({theme:e,hue:"grey",shade:600})};
  }
`,Fe=({size:e,name:t,description:n,url:s})=>{const a=r({name:t,description:n,thumbnailUrl:s}),c=s&&s.trim()?i.jsx("img",{src:s,alt:""}):i.jsx(o,{"aria-hidden":"true"});return i.jsx(Re,{size:e,isSystem:!0,children:"iconify"===a.kind?i.jsx(l,{icon:a.name,"aria-hidden":"true",fallback:c}):"image"===a.kind?i.jsx("img",{src:a.url,alt:""}):i.jsx(o,{"aria-hidden":"true"})})},Ne=a.div`
  border-bottom: ${e=>e.theme.borders.sm}
    ${({theme:e})=>s({theme:e,hue:"grey",shade:300})};
  padding-bottom: ${e=>e.theme.space.lg};
  margin-inline-end: ${e=>e.theme.space.xl};

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    margin-inline-end: 0;
  }
`,Pe=a(g)`
  font-weight: ${e=>e.theme.fontWeights.semibold};
  margin-bottom: 0;
  min-width: 0;
  overflow-wrap: break-word;
  max-width: 100%;
`,Ue=a.div`
  font-size: var(--font-size-xs, 1rem);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${e=>e.isCollapsed?3:"none"};
  overflow: hidden;
  margin-top: ${e=>e.theme.space.md};
  padding-inline-end: ${e=>e.theme.space.xl};
  overflow-wrap: break-word;

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    padding-inline-end: 0;
  }
`,Me=a(h)`
  margin-top: ${e=>e.theme.space.sm};
  font-size: var(--font-size-2xs, 0.875rem);
  &:hover {
    text-decoration: none;
  }
`,Oe=a.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${e=>e.theme.space.md};

  /* A long service name wraps; it never squeezes the icon. */
  > :first-child {
    flex-shrink: 0;
  }
`,He=({title:n,description:s,thumbnailUrl:a})=>{const[r,o]=t.useState(!0),[l,c]=t.useState(!1),{t:g}=u(),f=t.useRef(null),j=t.useMemo(()=>{return t=d(s),e.sanitize(t,{ADD_TAGS:["iframe"],ADD_ATTR:["allow","allowfullscreen","frameborder","scrolling","target","title"]});var t},[s]);t.useEffect(()=>{const e=f.current;if(!e||!r)return;const t=()=>{const t=e.getBoundingClientRect().height,n=e.scrollHeight;c(n-t>1)},n=requestAnimationFrame(t),s=document.fonts;s?.addEventListener("loadingdone",t);const a="undefined"==typeof ResizeObserver?null:new ResizeObserver(t);return a?.observe(e),()=>{cancelAnimationFrame(n),s?.removeEventListener("loadingdone",t),a?.disconnect()}},[j,r]);return i.jsxs(Ne,{children:[i.jsxs(Oe,{children:[i.jsx(Fe,{size:"large",name:n,description:s,url:a}),i.jsx(Pe,{tag:"h1",children:n})]}),j&&i.jsx(Ue,{ref:f,className:"service-catalog-description",isCollapsed:r,dangerouslySetInnerHTML:{__html:j}}),l&&i.jsxs(Me,{isLink:!0,onClick:()=>{o(!r)},children:[r?g("service-catalog.item.read-more","Read more"):g("service-catalog.item.read-less","Read less"),i.jsx(h.EndIcon,{children:r?i.jsx(p,{}):i.jsx(m,{})})]})]})},De=a(f.Header)`
  color: ${({theme:e})=>s({theme:e,hue:"successHue",shade:700})};
`,Be=a.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
`,Ve=a(f.Body)`
  padding-bottom: 48px;
`,Ge=a(x)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
`,We=a.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
`,Je=a.div`
  display: flex;
  gap: ${e=>e.theme.space.xs};
`,Ke=a.div`
  display: flex;
  flex-direction: column;
`,Ze=a(f.Footer)`
  padding: 32px 40px;
  border-top: 1px solid
    ${({theme:e})=>s({theme:e,variable:"border.subtle"})};
`,Qe=({onCancel:e,onCreate:n,selectedUser:s,setSelectedUser:a})=>{const{t:r}=u(),[o,l]=t.useState(!1),c=t.useRef(null),[d,m]=t.useState(s),[p,g]=t.useState(s?.name??""),[y,_]=t.useState(!1),k=t.useRef(!1),{options:$,isLoadingOptions:C,searchUsers:S,clearOptions:q}=ce(d,()=>{k.current=!1}),L=(e,t)=>{if(!t.trim())return e;const n=e.toLowerCase().indexOf(t.toLowerCase());if(-1===n)return e;const s=e.slice(0,n),a=e.slice(n,n+t.length),r=e.slice(n+t.length);return i.jsxs(i.Fragment,{children:[s,i.jsx("strong",{children:a}),r]})},E={id:"loading",name:r("service-catalog.change-user-modal.loading-users","Loading users..."),email:""},I={id:"no-results",name:r("service-catalog.change-user-modal.no-matches-found","Type to search"),email:""},T=t.useCallback(({type:e,inputValue:t,selectionValue:n})=>{if(void 0!==n){const e=$.find(e=>e.id===n);e&&"loading"!==e.id&&"no-results"!==e.id&&(m(e),g(e.name),l(!1),k.current=!1)}"input:change"===e&&void 0!==t&&(g(t),k.current=!0,t.trim().length>=3?S(t.trim()):(q(),m(null),k.current=!1))},[$,S,q]),A=t.useCallback(()=>{if(!p.trim())return void(d&&(m(null),l(!1)));if(d&&(d.name.toLowerCase()===p.toLowerCase()||d.email.toLowerCase()===p.toLowerCase()))return;const e=$.find(e=>e.name.toLowerCase()===p.toLowerCase());e&&(m(e),g(e.name),l(!1))},[p,$,d]),z=t.useCallback(()=>{k.current||A()},[A]),R=t.useCallback(e=>{"Enter"!==e.key||k.current||C||A()},[C,A]),F=C?[E]:0===$.length?[I]:$;return i.jsxs(i.Fragment,{children:[i.jsx(De,{tag:"h2",children:r("service-catalog.change-user-modal.requester-title","Change requester")}),i.jsx(Ve,{children:i.jsx(Be,{children:i.jsx(i.Fragment,{children:i.jsxs(j,{children:[i.jsx(j.Label,{children:r("service-catalog.change-user-modal.select-requester-label","Select requester* (required)")}),i.jsx(b,{ref:c,inputValue:p,selectionValue:d?.id,onChange:T,validation:o?"error":void 0,"data-test-id":"user-autocomplete-input",isAutocomplete:!0,placeholder:r("service-catalog.change-user-modal.requester-search-placeholder","Search requesters..."),renderValue:()=>d?.name||"",inputProps:{onBlur:z,onKeyDown:R},children:F.length>0?F.map(e=>i.jsx(Ge,{value:e.id,label:e.name,isDisabled:"loading"===e.id||"no-results"===e.id,children:e.email?i.jsxs(Je,{children:[i.jsx(v,{}),i.jsxs(Ke,{children:[i.jsx("span",{children:L(e.name,p)}),i.jsx(x.Meta,{children:i.jsx(w,{hue:"grey",children:e.email})})]})]}):i.jsx(We,{children:i.jsx("span",{children:e.name})})},e.id)):null}),o&&i.jsx(j.Message,{validation:"error",validationLabel:r("service-catalog.validation.error.aria.label","Error"),children:r("service-catalog.change-user-modal.requester-required","Select a requester")})]})})})}),i.jsxs(Ze,{children:[i.jsx(f.FooterItem,{children:i.jsx(h,{onClick:e,isBasic:!0,"data-test-id":"cancel-button",children:r("service-catalog.change-user-modal.cancel","Cancel")})}),i.jsx(f.FooterItem,{children:i.jsx(h,{isPrimary:!0,onClick:async()=>{if(d){_(!0);try{await n(d.name,d.id),a(d)}catch(e){console.error("Error changing user:",e)}finally{_(!1)}}else l(!0)},disabled:y||!d,"data-test-id":"change-user-button",children:r("service-catalog.change-user-modal.change-user","Save")})})]})]})},Xe=({onClose:e,onCreate:t,selectedUser:n,setSelectedUser:s})=>{const{t:a}=u();return i.jsxs(f,{onClose:e,focusOnMount:!1,children:[i.jsx(Qe,{onCancel:e,onCreate:async(e,n)=>{await t(e,n)},selectedUser:n,setSelectedUser:s}),i.jsx(y,{"aria-label":a("service-catalog.change-user-modal.close","Close dialog")})]})},Ye=a.form`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: ${e=>e.theme.space.md};

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    flex-direction: column;
  }
`,et=a.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
  margin-inline-end: ${e=>e.theme.space.xl};

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    margin-inline-end: 0;
  }
`,tt=a.div`
  flex: 1;
  padding: ${e=>e.theme.space.lg};
  border: ${e=>e.theme.borders.sm}
    ${({theme:e})=>s({theme:e,hue:"grey",shade:300})};
  height: fit-content;
  max-width: 360px;

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    position: sticky;
    top: 0;
    background: ${({theme:e})=>s({theme:e,variable:"background.default"})};
    padding: ${e=>e.theme.space.lg};
    border: none;
    border-top: ${e=>e.theme.borders.sm}
      ${({theme:e})=>s({theme:e,hue:"grey",shade:300})};
    width: 100vw;
    margin-inline-start: 0;
  }
`,nt=a.div`
  flex: 1;
  margin-inline-start: ${e=>e.theme.space.xl};

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    position: sticky;
    bottom: 0;
    margin-inline-start: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`,st=a.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.lg};
  margin-inline-end: ${e=>e.theme.space.xl};
  min-width: 0;

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    margin-inline-end: 0;
  }
`,at=a(k)`
  width: 100%;
  height: 48px;
  display: block;
`,rt=a.div`
  margin-bottom: 16px;
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: ${e=>e.theme.space.xxs};
`,it=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,ot=a.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,lt=e=>e.relationship_target_type===ge,ct=e=>e.relationship_target_type===pe;function ut({requestFields:e,serviceCatalogItem:n,baseLocale:s,locale:a,hasAtMentions:r,userRole:o,requesterId:l,requestOnBehalfEnabled:c,userName:d,selectedUser:m,setSelectedUser:p,brandId:g,defaultOrganizationId:f,handleChange:j,onSubmit:b,attachmentsOption:v,attachmentsRequiredError:y,setAttachmentsRequiredError:k,isRequestFieldsLoading:$,assetTypeError:C,assetError:S,assetTypeHiddenValue:q,isAssetTypeHidden:L,assetTypeIds:E,assetIds:I,onAttachmentUploadingChange:T,isFormInitializing:A,isPreviewMode:z=!1,isSubmitting:R=!1}){const{t:F}=u(),[N,P]=t.useState(!1),[U,M]=t.useState(d),O=()=>{P(!1)},H=async(e,t)=>{if(!Array.isArray(e)||0===e.length)return[];const n=e.map(e=>{const t={name:e.name,value:e.id,serialNumber:e.custom_object_fields["standard::serial_number"]};if("standard::itam_asset"===e.custom_object_key){const n=e.custom_object_fields??{};return{...t,item_asset_type_id:n["standard::asset_type"]??""}}return{...t,item_asset_type_id:""}});if(ct(t))return L?[]:E?.length?n.filter(e=>E.includes(e.value)):[];if(lt(t)){let e=n;return I?.length&&(e=e.filter(e=>I.includes(e.item_asset_type_id??""))),e}return n.map(({name:e,value:t,serialNumber:n})=>({name:e,value:t,serialNumber:n}))},D=e=>e.serialNumber?i.jsxs(i.Fragment,{children:[e.name,i.jsx(x.Meta,{children:i.jsx(w,{hue:"grey",children:F("service-catalog.item.serial-number-label","SN: {{serialNumber}}",{serialNumber:e.serialNumber})})})]}):e.name,B=t.useCallback(e=>{k(null),T(e)},[k,T]);return i.jsxs(i.Fragment,{children:[i.jsxs(Ye,{onSubmit:b,noValidate:!0,children:[i.jsxs(st,{children:[i.jsx(He,{title:n.name,description:n.description,thumbnailUrl:n.thumbnail_url}),i.jsx(et,{children:(()=>{if($)return null;const n=v?.position_in_portal??e.length,c=v?i.jsx(ue,{field:{name:me,label:F("service-catalog.item.attachments-label","Upload a file"),description:v.description,error:y,attachments:[],isRequired:v.is_required},baseLocale:s,onUploadingChange:B},"attachments"):null,u=[];return e.forEach((d,h)=>{if(c&&"number"==typeof n&&h===n&&u.push(c),ct(d)&&L)return void u.push(i.jsxs(t.Fragment,{children:[i.jsx("input",{type:"hidden",name:d.name,value:q}),i.jsx("input",{type:"hidden",name:"isAssetTypeHidden",value:"true"})]},d.id));const m={...d,error:lt(d)?S||d.error:ct(d)&&C||d.error};u.push(i.jsx(de,{field:m,baseLocale:s,locale:a,hasAtMentions:r,userRole:o,userId:l,brandId:g,defaultOrganizationId:f,handleChange:j,visibleFields:e,buildLookupFieldOptions:H,renderLookupFieldOption:D},d.id))}),c&&"number"==typeof n&&n>=e.length&&u.push(c),u})()})]}),i.jsx(nt,{children:i.jsxs(tt,{children:[i.jsxs(it,{children:[i.jsxs(rt,{children:[i.jsx(w,{isBold:!0,children:F("service-catalog.item.requester","Requester")}),i.jsx(ot,{children:U})]}),c&&i.jsx(i.Fragment,{children:i.jsx(_,{isUnderlined:!1,onClick:()=>{P(!0)},children:F("service-catalog.item.change-user-requesting-on-behalf","Change")})})]}),A?i.jsx(at,{}):i.jsx(h,{isPrimary:!0,size:"large",isStretched:!0,type:"submit","data-svc-native-submit":!0,disabled:z||R,title:z?F("service-catalog.item.preview-mode.submit-disabled-tooltip","Submitting requests is disabled while previewing a draft"):void 0,children:F("service-catalog.item.submit-button","Submit request")})]})})]}),N&&i.jsx(Xe,{onClose:O,onCreate:async e=>{M(e),O()},setSelectedUser:p,selectedUser:m})]})}const dt=a(q)`
  max-width: min(420px, calc(100vw - 32px));

  [data-garden-id="dropdowns.menu.item.content"] {
    min-width: 0;
    flex: 1 1 auto;
    overflow: hidden;
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow-wrap: anywhere;
  }
`,ht=a(C)`
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
`;function mt({categories:e,selectedCategoryId:t,onCategoryChange:n}){const{t:s}=u();return e.length<2?null:i.jsx(dt,{button:e=>i.jsxs(h,{...e,isBasic:!0,children:[s("service-catalog.item.change-category","Change category"),i.jsx(h.EndIcon,{children:i.jsx(S,{})})]}),onChange:({value:e})=>{e&&n(e)},children:i.jsx($,{type:"radio",children:e.map(e=>i.jsxs(ht,{value:e.id,isSelected:e.id===t,children:[e.name,e.path?.length>0&&i.jsx(C.Meta,{children:e.path.join(" > ")})]},e.id))})})}const pt=a(L)`
  background: ${({theme:e})=>s({theme:e,hue:"blue",shade:200})};
  border-bottom: 1px solid
    ${({theme:e})=>s({theme:e,hue:"blue",shade:300})};
  color: ${({theme:e})=>s({theme:e,hue:"blue",shade:700})};
  box-shadow: none;

  svg {
    color: ${({theme:e})=>s({theme:e,hue:"blue",shade:600})};
  }
`,gt=a(L.Title)`
  color: ${({theme:e})=>s({theme:e,hue:"blue",shade:800})};
`;function ft(){const{t:e}=u(),[n,s]=t.useState(null),a=t.useRef("");return t.useEffect(()=>{const e=document.createElement("div");return e.setAttribute("data-preview-mode-banner-host","true"),e.style.position="fixed",e.style.top="0",e.style.left="0",e.style.right="0",e.style.zIndex=String(E),a.current=document.body.style.paddingTop,document.body.prepend(e),s(e),()=>{e.remove(),document.body.style.paddingTop=a.current,s(null)}},[]),t.useEffect(()=>{if(!n)return;let e="",t=null;const s=()=>{t=null;const s=`${n.offsetHeight}px`;s!==e&&(document.body.style.paddingTop=s,e=s)},r=()=>{null===t&&(t=window.requestAnimationFrame(s))};let i;return s(),"undefined"!=typeof ResizeObserver&&(i=new ResizeObserver(r),i.observe(n)),window.addEventListener("resize",r),()=>{null!==t&&window.cancelAnimationFrame(t),i?.disconnect(),window.removeEventListener("resize",r),document.body.style.paddingTop=a.current}},[n]),n?I.createPortal(i.jsx("div",{"data-testid":"preview-mode-banner",children:i.jsx(pt,{type:"info",children:i.jsxs(L.Content,{children:[i.jsx(gt,{children:e("service-catalog.item.preview-mode.title","Preview mode")}),e("service-catalog.item.preview-mode.message","If you navigate away from this page or click on anything outside of this preview, you'll exit the preview mode.")]})})}),n):null}const jt=e=>Array.isArray(e)?e.map(String).map(e=>e.trim()).filter(Boolean):[],bt=e=>!0===e||1===e||"1"===e,vt=e=>{if(null==e||""===e)return null;const t=Number(e);return Number.isNaN(t)?null:t},xt=e=>{if(e)return{id:String(e.id),name:String(e.name??""),description:e.description??"",asset_filter_ids:jt(e.asset_filter_ids),is_required:bt(e.is_required)}},wt=e=>{if(e)return{id:String(e.id),name:String(e.name??""),description:e.description??"",asset_type_ids:jt(e.asset_type_ids),is_required:bt(e.is_required),is_hidden:bt(e.is_hidden)}},yt=e=>{if(e)return{id:String(e.id),name:String(e.name??""),description:e.description??"",is_required:bt(e.is_required),position_in_portal:vt(e.position_in_portal)}};function _t(e){const[n,s]=t.useState(),[a,r]=t.useState(null);return t.useEffect(()=>{(async()=>{try{const n=await fetch(`/api/v2/help_center/service_catalog/items/${e}`);if(!n.ok)throw new Error("Error fetching service catalog item");{const e=await n.json();s((t=e.service_catalog_item,{id:String(t.id),name:String(t.name??""),description:t.description??null,form_id:String(t.form_id??""),thumbnail_url:t.thumbnail_url??null,categories:t.categories??[],is_request_on_behalf:t.is_request_on_behalf??!1,published_at:t.published_at??null,asset_option:xt(t.asset_option),asset_type_option:wt(t.asset_type_option),attachment_option:yt(t.attachment_option)}))}}catch(e){r(e)}var t})()},[e]),{serviceCatalogItem:n,errorFetchingItem:a}}const kt=(e,t,n)=>{const s=document.createElement("a");if(s.setAttribute("href",`${window.location.origin}${t}/services/${e.id}`),s.setAttribute("style","text-decoration: underline"),s.setAttribute("target","_blank"),s.setAttribute("rel","noopener noreferrer"),s.textContent=e.name,!n)return s.outerHTML;const a=document.createElement("p");a.setAttribute("style","margin:0;padding:0"),a.textContent=n.submitterLabel;const r=document.createElement("p");return r.setAttribute("style","margin:0;padding:0"),r.textContent=n.requesterLabel,`${s.outerHTML}${a.outerHTML}${r.outerHTML}`};async function $t(e,t,n,s,a,r,i,o,l){try{const c=await(async()=>{try{const e=await fetch("/api/v2/users/me.json");if(!e.ok)throw new Error("Error fetching current user data");return await e.json()}catch{throw new Error("Error fetching current user data")}})(),u=s.map(e=>e.id),d=t.map(e=>({id:e.id,value:e.value})),h=[{id:n.id,value:e.id}];r&&i&&h.push({id:r.id,value:i});const m=c.user.id,p=null!=o&&o!==m;return await fetch("/hc/api/v2/service_catalog/requests",{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-Token":c.user.authenticity_token},body:JSON.stringify({request:{item_id:e.id,subject:`${e.name}`,comment:{html_body:kt(e,a,l),uploads:u},custom_fields:[...d,...h],via:{channel:"web form",source:50},...p?{requester_id:o,collaborators:[m]}:{}}})})}catch(e){return void console.error("Error submitting service request:",e)}}function Ct(e){const t=Array.from(e.querySelectorAll('[role="alert"]'));for(const e of t){if(!e.textContent?.trim())continue;const t=e.closest('[data-garden-id$="field"]'),n=Array.from(t?.querySelectorAll('input, textarea, select, button, [role="combobox"], [tabindex]')??[]).find(e=>!e.matches('[type="hidden"], [disabled], [hidden], [aria-hidden="true"], [tabindex="-1"]'));if(n)return n.focus(),!0}return!1}function St(e){return e.relationship_target_type===pe}function qt(e){return e.relationship_target_type===ge}const Lt=a.div`
  display: flex;
  flex-direction: column;
`,Et=a(_)`
  text-decoration: underline;
  display: block;
  margin-top: ${e=>e.theme.space.xxs}px;
`,It=e=>e.relationship_target_type===pe;function Tt({serviceCatalogItemId:e,baseLocale:n,locale:s,hasAtMentions:a,userRole:r,organizations:o,userId:l,brandId:c,userName:d,helpCenterPath:h}){const{serviceCatalogItem:m,errorFetchingItem:p}=_t(e),{requestFields:g,associatedLookupField:f,categoryLookupField:j,error:b,setRequestFields:v,handleChange:x,isRequestFieldsLoading:w,assetTypeHiddenValue:y,isAssetTypeHidden:_,assetTypeIds:k,assetIds:$}=ze(m,n),{t:C}=u(),[S,q]=t.useState(null),[L,E]=t.useState(null);t.useEffect(()=>{if(!m?.categories?.length)return;const e=new URLSearchParams(window.location.search).get("category_id"),t=m.categories.find(t=>t.id===e);q(t?t.id:m.categories[0]?.id??null)},[m]);const z=t.useCallback(e=>{q(e);const t=new URLSearchParams(window.location.search);t.set("category_id",e),window.history.replaceState({},"",`${window.location.pathname}?${t.toString()}`)},[]),R=m?.attachment_option,F=m?.is_request_on_behalf,N=L?Number(L.id):l,{validate:P}=function(e){const{t:n}=u();return{validate:t.useCallback((t,s)=>{const a={attachments:null,assetType:null,asset:null,fields:{}},r={};e?.is_required&&0===s.length&&(a.attachments=n("service-catalog.attachments-required-error","Upload a file to continue."));const i=n("service-catalog.field-required-error","This field is required.");for(const e of t)e.required&&!ie(e)&&(St(e)?a.assetType=n("service-catalog.asset-type-required-error","Select an asset type"):qt(e)?a.asset=n("service-catalog.asset-required-error","Select an asset"):r[e.id]=i);return{hasError:Boolean(a.attachments||a.assetType||a.asset||Object.keys(r).length>0),errors:a,fieldErrors:r}},[e,n])}}(R),[U,M]=t.useState(null),[O,H]=t.useState(null),[D,B]=t.useState(null),[V,G]=t.useState(!1),[W,J]=t.useState(!1);t.useEffect(()=>{const e=e=>{e.persisted&&G(!1)};return window.addEventListener("pageshow",e),()=>window.removeEventListener("pageshow",e)},[]);const K=!m||w||!(!((m?.categories?.length??0)>0)||!!S),Z="undefined"!=typeof window&&new URLSearchParams(window.location.search).get(je)===be,Q=m?null===m.published_at:Z;t.useEffect(()=>{if("undefined"!=typeof document&&Q)return document.documentElement.classList.add(fe),()=>{document.documentElement.classList.remove(fe)}},[Q]),t.useEffect(()=>{if("undefined"==typeof window||!m)return;const e=new URL(window.location.href),t=null===m.published_at,n=e.searchParams.get(je)===be;t&&!n?(e.searchParams.set(je,be),window.history.replaceState(null,"",e.toString())):!t&&n&&(e.searchParams.delete(je),window.history.replaceState(null,"",e.toString()))},[m]);const X=!(Q||K||V||W||!m||!f);if(b)throw b;if(p)throw p;function Y(e){A({type:"error",title:C("service-catalog.item.service-request-error-title","Service couldn't be submitted"),message:e??C("service-catalog.item.service-request-error-message","Give it a moment and try it again")})}async function ee(e){if(422===e?.status)try{await async function(e){const t=await e.json(),n=t?.details?.base??[];n.filter(e=>null!=e.field_id&&!g.some(t=>t.id===e.field_id)).length>0?Y(i.jsxs(i.Fragment,{children:[C("service-catalog.item.service-request-refresh-message","Refresh the page and try again in a few seconds.")," ",i.jsx(Et,{href:`${h}/services/${m.id}`,children:C("service-catalog.item.service-request-refresh-link-text","Refresh the page")})]})):n.length>0&&Y(C("service-catalog.item.service-request-form-errors-message","Check the form for errors and try again.")),I.flushSync(()=>v(e=>e.map(e=>{const t=n.find(t=>t.field_id===e.id);return{...e,error:t?.description||null}})))}(e)}catch{Y()}else Y()}const te=o.length>0&&o[0]?.id?o[0]?.id?.toString():null,[ne,se]=t.useState(null);return t.useEffect(()=>{se(document.getElementById("category-selector"))},[]),i.jsxs(Lt,{children:[Q&&i.jsx(ft,{}),ne&&m&&S&&m.categories.length>0&&I.createPortal(i.jsx(mt,{categories:m.categories,selectedCategoryId:S,onCategoryChange:z}),ne),m&&i.jsx(ut,{requestFields:g,isRequestFieldsLoading:w,serviceCatalogItem:m,baseLocale:n,locale:s,hasAtMentions:a,userRole:r,requesterId:N,requestOnBehalfEnabled:F,userName:d,selectedUser:L,setSelectedUser:E,brandId:c,defaultOrganizationId:te,handleChange:(e,t)=>{It(e)&&t?H(null):(e=>e.relationship_target_type===ge)(e)&&t&&B(null),x(e,t)},onSubmit:async e=>{if(e.preventDefault(),Q)return;if(!X)return void Y();const t=e.currentTarget,n=new FormData(t),s="true"===n.get("isAssetTypeHidden"),a=function(e){return e.getAll(me).filter(e=>"string"==typeof e).map(e=>JSON.parse(e))}(n),r=g.map(e=>It(e)&&s?{...e,value:n.get(e.name)}:e);if(I.flushSync(()=>G(!0)),function(e,t){const{hasError:n,errors:s,fieldErrors:a}=P(e,t);return M(s.attachments),H(s.assetType),B(s.asset),v(t=>t.map(t=>{const n=e.find(e=>e.id===t.id);return n?{...n,error:a[t.id]??null}:t})),n}(r,a))return I.flushSync(()=>G(!1)),void Ct(t);if(m&&f){try{const e=null!=L&&Number(L.id)!==l,n=e?Number(L.id):null,s=e&&L?{submitterLabel:C("service-catalog.item.submitter-label","Submitter: {{name}}",{name:d}),requesterLabel:C("service-catalog.item.requester-label","Requester: {{name}}",{name:L.name})}:null,i=await $t(m,r,f,a,h,j,S,n,s);if(i?.ok){T({type:"success",message:C("service-catalog.item.service-request-submitted","Service request submitted")});const e=await i.json();return void(window.location.href=`${h}/requests/${e.request.id}`)}await ee(i),422===i?.status&&(I.flushSync(()=>G(!1)),Ct(t))}catch{}G(!1)}else I.flushSync(()=>G(!1))},attachmentsOption:R,attachmentsRequiredError:U,setAttachmentsRequiredError:M,assetTypeError:O,assetError:D,assetTypeHiddenValue:y,isAssetTypeHidden:_,assetTypeIds:k,assetIds:$,onAttachmentUploadingChange:J,isFormInitializing:K,isPreviewMode:Q,isSubmitting:V})]})}async function At(e,t,n){const{baseLocale:s,locale:a,helpCenterPath:r}=n,o=z(r);R(s),await F(a,s,[H("service-catalog",e=>function(e){switch(e){case"./translations/locales/af.json":return import("service-catalog-translations").then(function(e){return e.a});case"./translations/locales/ar-x-pseudo.json":return import("service-catalog-translations").then(function(e){return e.b});case"./translations/locales/ar.json":return import("service-catalog-translations").then(function(e){return e.c});case"./translations/locales/az.json":return import("service-catalog-translations").then(function(e){return e.d});case"./translations/locales/be.json":return import("service-catalog-translations").then(function(e){return e.e});case"./translations/locales/bg.json":return import("service-catalog-translations").then(function(e){return e.f});case"./translations/locales/bn.json":return import("service-catalog-translations").then(function(e){return e.g});case"./translations/locales/bs.json":return import("service-catalog-translations").then(function(e){return e.h});case"./translations/locales/ca.json":return import("service-catalog-translations").then(function(e){return e.i});case"./translations/locales/cs.json":return import("service-catalog-translations").then(function(e){return e.j});case"./translations/locales/cy.json":return import("service-catalog-translations").then(function(e){return e.k});case"./translations/locales/da.json":return import("service-catalog-translations").then(function(e){return e.l});case"./translations/locales/de-de.json":return import("service-catalog-translations").then(function(e){return e.m});case"./translations/locales/de-x-informal.json":return import("service-catalog-translations").then(function(e){return e.n});case"./translations/locales/de.json":return import("service-catalog-translations").then(function(e){return e.o});case"./translations/locales/el.json":return import("service-catalog-translations").then(function(e){return e.p});case"./translations/locales/en-001.json":return import("service-catalog-translations").then(function(e){return e.q});case"./translations/locales/en-150.json":return import("service-catalog-translations").then(function(e){return e.r});case"./translations/locales/en-au.json":return import("service-catalog-translations").then(function(e){return e.s});case"./translations/locales/en-ca.json":return import("service-catalog-translations").then(function(e){return e.t});case"./translations/locales/en-gb.json":return import("service-catalog-translations").then(function(e){return e.u});case"./translations/locales/en-my.json":return import("service-catalog-translations").then(function(e){return e.v});case"./translations/locales/en-ph.json":return import("service-catalog-translations").then(function(e){return e.w});case"./translations/locales/en-se.json":return import("service-catalog-translations").then(function(e){return e.x});case"./translations/locales/en-us.json":return import("service-catalog-translations").then(function(e){return e.y});case"./translations/locales/en-x-dev.json":return import("service-catalog-translations").then(function(e){return e.z});case"./translations/locales/en-x-keys.json":return import("service-catalog-translations").then(function(e){return e.A});case"./translations/locales/en-x-obsolete.json":return import("service-catalog-translations").then(function(e){return e.B});case"./translations/locales/en-x-pseudo.json":return import("service-catalog-translations").then(function(e){return e.C});case"./translations/locales/en-x-test.json":return import("service-catalog-translations").then(function(e){return e.D});case"./translations/locales/es-419.json":return import("service-catalog-translations").then(function(e){return e.E});case"./translations/locales/es-ar.json":return import("service-catalog-translations").then(function(e){return e.F});case"./translations/locales/es-cl.json":return import("service-catalog-translations").then(function(e){return e.G});case"./translations/locales/es-es.json":return import("service-catalog-translations").then(function(e){return e.H});case"./translations/locales/es-mx.json":return import("service-catalog-translations").then(function(e){return e.I});case"./translations/locales/es-pe.json":return import("service-catalog-translations").then(function(e){return e.J});case"./translations/locales/es.json":return import("service-catalog-translations").then(function(e){return e.K});case"./translations/locales/et.json":return import("service-catalog-translations").then(function(e){return e.L});case"./translations/locales/eu.json":return import("service-catalog-translations").then(function(e){return e.M});case"./translations/locales/fa-af.json":return import("service-catalog-translations").then(function(e){return e.N});case"./translations/locales/fa.json":return import("service-catalog-translations").then(function(e){return e.O});case"./translations/locales/fi.json":return import("service-catalog-translations").then(function(e){return e.P});case"./translations/locales/fil.json":return import("service-catalog-translations").then(function(e){return e.Q});case"./translations/locales/fo.json":return import("service-catalog-translations").then(function(e){return e.R});case"./translations/locales/fr-ca.json":return import("service-catalog-translations").then(function(e){return e.S});case"./translations/locales/fr-dz.json":return import("service-catalog-translations").then(function(e){return e.T});case"./translations/locales/fr-mu.json":return import("service-catalog-translations").then(function(e){return e.U});case"./translations/locales/fr.json":return import("service-catalog-translations").then(function(e){return e.V});case"./translations/locales/ga.json":return import("service-catalog-translations").then(function(e){return e.W});case"./translations/locales/gl.json":return import("service-catalog-translations").then(function(e){return e.X});case"./translations/locales/he.json":return import("service-catalog-translations").then(function(e){return e.Y});case"./translations/locales/hi.json":return import("service-catalog-translations").then(function(e){return e.Z});case"./translations/locales/hr.json":return import("service-catalog-translations").then(function(e){return e._});case"./translations/locales/hu.json":return import("service-catalog-translations").then(function(e){return e.$});case"./translations/locales/hy.json":return import("service-catalog-translations").then(function(e){return e.a0});case"./translations/locales/id.json":return import("service-catalog-translations").then(function(e){return e.a1});case"./translations/locales/is.json":return import("service-catalog-translations").then(function(e){return e.a2});case"./translations/locales/it-ch.json":return import("service-catalog-translations").then(function(e){return e.a3});case"./translations/locales/it.json":return import("service-catalog-translations").then(function(e){return e.a4});case"./translations/locales/ja.json":return import("service-catalog-translations").then(function(e){return e.a5});case"./translations/locales/ka.json":return import("service-catalog-translations").then(function(e){return e.a6});case"./translations/locales/kk.json":return import("service-catalog-translations").then(function(e){return e.a7});case"./translations/locales/kl-dk.json":return import("service-catalog-translations").then(function(e){return e.a8});case"./translations/locales/km.json":return import("service-catalog-translations").then(function(e){return e.a9});case"./translations/locales/ko.json":return import("service-catalog-translations").then(function(e){return e.aa});case"./translations/locales/ku.json":return import("service-catalog-translations").then(function(e){return e.ab});case"./translations/locales/ky.json":return import("service-catalog-translations").then(function(e){return e.ac});case"./translations/locales/lt.json":return import("service-catalog-translations").then(function(e){return e.ad});case"./translations/locales/lv.json":return import("service-catalog-translations").then(function(e){return e.ae});case"./translations/locales/mk.json":return import("service-catalog-translations").then(function(e){return e.af});case"./translations/locales/mn.json":return import("service-catalog-translations").then(function(e){return e.ag});case"./translations/locales/ms.json":return import("service-catalog-translations").then(function(e){return e.ah});case"./translations/locales/mt.json":return import("service-catalog-translations").then(function(e){return e.ai});case"./translations/locales/my.json":return import("service-catalog-translations").then(function(e){return e.aj});case"./translations/locales/ne.json":return import("service-catalog-translations").then(function(e){return e.ak});case"./translations/locales/nl-be.json":return import("service-catalog-translations").then(function(e){return e.al});case"./translations/locales/nl.json":return import("service-catalog-translations").then(function(e){return e.am});case"./translations/locales/no.json":return import("service-catalog-translations").then(function(e){return e.an});case"./translations/locales/oc-es.json":return import("service-catalog-translations").then(function(e){return e.ao});case"./translations/locales/oc.json":return import("service-catalog-translations").then(function(e){return e.ap});case"./translations/locales/pl.json":return import("service-catalog-translations").then(function(e){return e.aq});case"./translations/locales/pt-br.json":return import("service-catalog-translations").then(function(e){return e.ar});case"./translations/locales/pt.json":return import("service-catalog-translations").then(function(e){return e.as});case"./translations/locales/ro-md.json":return import("service-catalog-translations").then(function(e){return e.at});case"./translations/locales/ro.json":return import("service-catalog-translations").then(function(e){return e.au});case"./translations/locales/ru.json":return import("service-catalog-translations").then(function(e){return e.av});case"./translations/locales/si.json":return import("service-catalog-translations").then(function(e){return e.aw});case"./translations/locales/sk.json":return import("service-catalog-translations").then(function(e){return e.ax});case"./translations/locales/sl.json":return import("service-catalog-translations").then(function(e){return e.ay});case"./translations/locales/sq.json":return import("service-catalog-translations").then(function(e){return e.az});case"./translations/locales/sr-me.json":return import("service-catalog-translations").then(function(e){return e.aA});case"./translations/locales/sr.json":return import("service-catalog-translations").then(function(e){return e.aB});case"./translations/locales/sv.json":return import("service-catalog-translations").then(function(e){return e.aC});case"./translations/locales/sw-ke.json":return import("service-catalog-translations").then(function(e){return e.aD});case"./translations/locales/ta.json":return import("service-catalog-translations").then(function(e){return e.aE});case"./translations/locales/th.json":return import("service-catalog-translations").then(function(e){return e.aF});case"./translations/locales/tr.json":return import("service-catalog-translations").then(function(e){return e.aG});case"./translations/locales/uk.json":return import("service-catalog-translations").then(function(e){return e.aH});case"./translations/locales/ur-pk.json":return import("service-catalog-translations").then(function(e){return e.aI});case"./translations/locales/ur.json":return import("service-catalog-translations").then(function(e){return e.aJ});case"./translations/locales/uz.json":return import("service-catalog-translations").then(function(e){return e.aK});case"./translations/locales/vi.json":return import("service-catalog-translations").then(function(e){return e.aL});case"./translations/locales/zh-cn.json":return import("service-catalog-translations").then(function(e){return e.aM});case"./translations/locales/zh-tw.json":return import("service-catalog-translations").then(function(e){return e.aN});default:return new Promise(function(t,n){("function"==typeof queueMicrotask?queueMicrotask:setTimeout)(n.bind(null,new Error("Unknown variable dynamic import: "+e)))})}}(`./translations/locales/${e}.json`)),he,O]),N.createRoot(e).render(i.jsx(P,{theme:M(),children:i.jsx(U,{helpCenterPath:o,children:i.jsx(Tt,{...n,helpCenterPath:o})})}))}const zt="all-categories-virtual-id",Rt="uncategorized-virtual-id";function Ft(e){return"all_services"===e.built_in||e.id===zt}function Nt(e){return"uncategorized"===e.built_in||e.id===Rt}function Pt(e,t){for(const n of e){if(n.id===t)return n;if(n.children?.length){const e=Pt(n.children,t);if(e)return e}}return null}function Ut(e,t){for(const n of e){if(n.id===t)return[];if(n.children?.length){const e=Ut(n.children,t);if(null!==e)return[n.id,...e]}}return null}const Mt=a.div`
  width: 100%;
`,Ot=a.div`
  display: flex;
  align-items: center;
  width: 100%;
  padding-left: ${e=>20*Math.min(e.$nestingLevel,6)+"px"};
`,Ht=a.div`
  position: relative;
  display: flex;
  align-items: center;
  height: 40px;
  padding-right: 12px;
  padding-left: ${e=>{const t=32+20*Math.min(e.$nestingLevel,6);return e.$hasChildren?"12px":`${t}px`}};
  cursor: pointer;
  background-color: ${e=>e.$active?s({theme:e.theme,hue:"blue",shade:100}):"transparent"};
  border-radius: 4px;

  &:hover {
    background-color: ${e=>e.$active?s({theme:e.theme,hue:"blue",shade:200}):s({theme:e.theme,hue:"grey",shade:100})};
  }
`,Dt=a.button`
  position: relative;
  /* Above the select button's overlay, so the toggle takes its own clicks. */
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  /* A 24px hit area around the 12px chevron (WCAG 2.5.8 target size); the
     negative margins keep the chevron exactly where it was. */
  width: 24px;
  height: 24px;
  margin-block: -6px;
  margin-inline: -6px 2px;
  color: ${({theme:e})=>s({theme:e,hue:"grey",shade:600})};
  flex-shrink: 0;

  &:hover {
    color: ${({theme:e})=>s({theme:e,hue:"grey",shade:800})};
  }

  svg {
    width: 12px;
    height: 12px;
  }
`,Bt=a.button`
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 4px;
  }

  &:focus-visible {
    /* The row-wide ring below replaces the theme's own ring on the button. */
    outline: none;
    box-shadow: none;
  }

  &:focus-visible::after {
    /* The transparent outline is repainted in forced-colors mode, where the
       box-shadow ring is dropped. */
    outline: 2px solid transparent;
    outline-offset: -2px;
    box-shadow: inset 0 0 0 2px
      ${e=>s({theme:e.theme,variable:"border.primaryEmphasis"})};
  }
`,Vt=a.span`
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Gt=a.span`
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
  color: ${({theme:e})=>s({theme:e,variable:"foreground.subtle"})};
`,Wt=({category:e,nestingLevel:n,expandedCategories:s,onToggleExpand:a,selectedCategoryId:r,onSelect:o})=>{const l=(e.children?.length??0)>0,c=s.has(e.id),d=Ft(e),h=Nt(e),m=r===e.id,{t:p,i18n:g}=u(),f=t.useId(),j=t.useId(),b=t.useId(),v="number"==typeof e.items_count,x=d?p("service-catalog-sidebar.all-services","All services"):h?p("service-catalog-sidebar.uncategorized","Uncategorized"):e.name,w=g.exists("service-catalog-sidebar.subcategories-named")?p("service-catalog-sidebar.subcategories-named","{{name}} subcategories",{name:x}):`${c?p("service-catalog-sidebar.collapse-category","Collapse"):p("service-catalog-sidebar.expand-category","Expand")} ${x}`;return i.jsxs(i.Fragment,{children:[i.jsx(Mt,{children:i.jsx(Ht,{$active:m,$nestingLevel:n,$hasChildren:l,"data-test-id":d?"sidebar-all-services":`sidebar-category-${e.id}`,children:i.jsxs(Ot,{$nestingLevel:l?n:0,children:[l&&i.jsx(Dt,{onClick:()=>a(e.id),"aria-label":w,"aria-expanded":c,"aria-controls":c?b:void 0,type:"button",children:c?i.jsx(D,{}):i.jsx(B,{})}),i.jsxs(Bt,{onClick:()=>o(e.id),"aria-current":m?"true":void 0,"aria-labelledby":v?`${f} ${j}`:f,type:"button",children:[i.jsx(Vt,{id:f,children:x}),v&&i.jsx(Gt,{id:j,children:e.items_count})]})]})})}),l&&c&&i.jsx("div",{id:b,children:e.children?.map(e=>i.jsx(Wt,{category:e,nestingLevel:n+1,selectedCategoryId:r,onSelect:o,expandedCategories:s,onToggleExpand:a},e.id))})]})},Jt=a.div`
  width: ${250}px;

  @media (max-width: 768px) {
    width: 100%;
  }
`,Kt=a.button`
  display: none;

  svg {
    transform: rotate(${e=>e.$isOpen?"180deg":"0deg"});
    transition: transform var(--motion-fast) ease;
  }

  @media (max-width: 768px) {
    display: flex;
  }
`,Zt=a.div`
  @media (max-width: 768px) {
    display: ${e=>e.$isOpen?"block":"none"};
  }
`,Qt=({categories:e,selectedCategoryId:n,onSelect:s})=>{const{t:a}=u(),[r,o]=t.useState(new Set),[l,c]=t.useState(!1),d=t.useCallback(e=>{o(t=>{const n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),h=t.useCallback(t=>{const n=new URLSearchParams(window.location.search);n.set("category_id",t),window.history.pushState({},"",`${window.location.pathname}?${n.toString()}`);const a=Ut(e,t);a?.length&&o(e=>{const t=new Set(e);for(const e of a)t.add(e);return t}),s(t),c(!1)},[e,s]),m=t.useMemo(()=>n&&n!==zt?n===Rt?a("service-catalog-sidebar.uncategorized","Uncategorized"):Pt(e,n)?.name??a("service-catalog-sidebar.all-services","All services"):a("service-catalog-sidebar.all-services","All services"),[e,n,a]);return t.useEffect(()=>{if(n){const t=Ut(e,n);return void(t?.length&&o(e=>{const n=new Set(e);for(const e of t)n.add(e);return n}))}const t=e[0];t&&s(t.id)},[e,n,s]),i.jsxs(Jt,{children:[i.jsxs(Kt,{type:"button",className:"svc-cat-sidebar-toggle",$isOpen:l,"aria-expanded":l,onClick:()=>c(e=>!e),children:[i.jsxs("span",{className:"svc-cat-sidebar-toggle-label",children:[a("service-catalog-sidebar.categories","Categories"),":"," ",m]}),i.jsx(B,{"aria-hidden":"true"})]}),i.jsx(Zt,{className:"svc-cat-sidebar-list",$isOpen:l,children:e.map(e=>i.jsx(Wt,{category:e,nestingLevel:0,selectedCategoryId:n,onSelect:h,expandedCategories:r,onToggleExpand:d},e.id))})]})},Xt=a.div`
  height: 100%;
`,Yt=a.a`
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: ${e=>e.theme.borderRadii.md};
  padding: ${e=>e.theme.space.md};
  border: ${e=>e.theme.borders.sm}
    ${({theme:e})=>s({theme:e,hue:"grey",shade:300})};
  color: ${({theme:e})=>s({theme:e,variable:"foreground.default"})};

  &:hover {
    border-color: ${({theme:e})=>s({theme:e,variable:"border.primaryEmphasis"})};
  }

  &:hover,
  &:visited {
    text-decoration: none;
  }
`,en=a.div`
  font-size: var(--font-size-xs, 1rem);
  font-weight: ${e=>e.theme.fontWeights.semibold};
  word-break: break-word;
`,tn=a.div`
  font-size: var(--font-size-2xs, 0.875rem);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  word-break: break-word;
`,nn=a.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${e=>e.theme.space.xxs};
  color: ${({theme:e})=>s({theme:e,variable:"foreground.default"})};
  margin-top: ${e=>e.theme.space.sm};
`,sn=({serviceItem:e,helpCenterPath:n,selectedCategoryId:s})=>{const a=s?`${n}/services/${e.id}?category_id=${s}`:`${n}/services/${e.id}`,r=t.useMemo(()=>ke(e.name||""),[e.name]),o=t.useMemo(()=>ke(d(e.description||"")),[e.description]);return i.jsx(Xt,{"data-testid":"service-catalog-list-item-container",children:i.jsxs(Yt,{href:a,children:[i.jsx(Fe,{size:"medium",name:e.name,description:e.description,url:e.thumbnail_url}),i.jsxs(nn,{children:[i.jsx(en,{children:r}),i.jsx(tn,{children:o})]})]})})},an=a.div`
  display: flex;
  flex-direction: column;
  background-color: ${({theme:e})=>s({theme:e,hue:"grey",shade:300})};
  height: 100%;
  border-radius: ${e=>e.theme.borderRadii.md};
  padding: ${e=>e.theme.space.md};
  border: ${e=>e.theme.borders.sm}
    ${({theme:e})=>s({theme:e,hue:"grey",shade:300})};
`,rn=()=>i.jsx(an,{"aria-hidden":"true","data-testid":"service-catalog-list-item-skeleton",children:i.jsx(k,{width:"100%",height:"140px"})}),on=a(V)`
  padding: 0;
`,ln=a(V.Col)`
  @media (min-width: 0px) {
    margin-bottom: ${e=>e.theme.space.md};
  }
`,cn=({count:e=8})=>{const t=Math.max(1,e);return i.jsx(on,{children:i.jsx(V.Row,{wrap:"wrap",children:Array.from({length:t},(e,t)=>i.jsx(ln,{xs:12,sm:6,md:4,lg:3,children:i.jsx(rn,{})},t))})})},un=a.div`
  padding: ${e=>e.theme.space.xl} 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.md};
`,dn=a.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${e=>e.theme.space.xxs};
`,hn=({helpCenterPath:e,searchInputValue:t})=>{const{t:n}=u();return i.jsxs(un,{children:[i.jsxs(dn,{children:[i.jsx(G,{children:n("service-catalog.empty-state.no-services","No services in sight")}),""===t?i.jsx(W,{children:n("service-catalog.empty-state.description","Once services are added to catalog, you'll find them here.")}):i.jsx(W,{children:n("service-catalog.empty-state.search-description","Try a different keyword, or clear the search to see all services.")})]}),""===t&&i.jsx(h,{isPrimary:!0,onClick:()=>{window.location.href=e},children:n("service-catalog.empty-state.go-to-homepage","Go to the homepage")})]})},mn=a(Z)`
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
`,pn=({onChange:e})=>{const{t:t}=u();return i.jsx(J,{content:t("service-catalog.clear-search","Clear search"),placement:"bottom",size:"small",children:i.jsx(mn,{"aria-label":t("service-catalog.clear-search","Clear search"),size:"small",focusInset:!0,onClick:()=>e(""),children:i.jsx(K,{})})})},gn=a(Y)`
  align-items: center;
  width: 320px;
  @media (max-width: 768px) {
    width: 100%;
    display: flex;
  }
`,fn=a(ee)`
  padding-inline-end: ${e=>7*e.theme.space.base}px;
`,jn=({searchInputValue:e,isLoading:t,onChange:n})=>{const{t:s}=u();return i.jsxs(gn,{className:"service-catalog-search",children:[i.jsx(gn.Label,{hidden:!0,children:s("service-catalog.search-services","Search for services")}),i.jsx(fn,{start:i.jsx(X,{}),type:"search",autoComplete:"off",end:t&&e?i.jsx(Q,{}):void 0,value:e,placeholder:s("service-catalog.search-services","Search for services"),onChange:e=>n(e.target.value)}),!t&&e&&i.jsx(pn,{onChange:n})]})};const bn="name_asc",vn="sort",xn=new Set(["name_asc","name_desc","created_at_desc"]);function wn(e=window.location.search){const t=new URLSearchParams(e).get(vn);return function(e){return"string"==typeof e&&xn.has(e)}(t)?t:bn}function yn(e){switch(e){case"name_asc":return{sort_by:"name",sort_order:"asc"};case"name_desc":return{sort_by:"name",sort_order:"desc"};case"created_at_desc":return{sort_by:"created_at",sort_order:"desc"}}}const _n=a(h)`
  white-space: nowrap;
  font-size: var(--font-size-2xs, 0.875rem);
`;function kn({selectedOption:e,onChange:t}){const{t:n}=u(),s={name_asc:n("service-catalog.sort.name-asc","A-Z"),name_desc:n("service-catalog.sort.name-desc","Z-A"),created_at_desc:n("service-catalog.sort.newest","Newest")},a=n("service-catalog.sort.aria-label","Sort services"),r=`${a}: ${s[e]}`;return i.jsx(q,{button:t=>i.jsxs(_n,{...t,className:"service-catalog-sort",isBasic:!0,size:"small","aria-label":r,children:[s[e],i.jsx(h.EndIcon,{children:i.jsx(S,{})})]}),onChange:({value:e})=>{e&&t(e)},children:i.jsxs($,{type:"radio","aria-label":a,children:[i.jsx(C,{value:"name_asc",isSelected:"name_asc"===e,children:s.name_asc}),i.jsx(C,{value:"name_desc",isSelected:"name_desc"===e,children:s.name_desc}),i.jsx(C,{value:"created_at_desc",isSelected:"created_at_desc"===e,children:s.created_at_desc})]})})}const $n=a(V.Col)`
  margin-bottom: ${e=>e.theme.space.md};
`,Cn=a.div`
  gap: ${e=>6*e.theme.space.base+"px"};
  display: flex;
  flex-direction: column;
`,Sn=a(V)`
  padding: 0;
`,qn=a(se).attrs({tag:"h2",isBold:!0})`
  margin-bottom: 8px;
  max-width: 100%;
  overflow-wrap: anywhere;
`,Ln=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
  flex-wrap: wrap;
`,En=a.span`
  border: 0;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`;function In({helpCenterPath:e,selectedCategoryId:n,selectedCategoryName:s}){const[a,r]=t.useState(""),o=t.useRef(a);o.current=a;const[l,c]=t.useState(wn),d=t.useRef(l);d.current=l,t.useEffect(()=>{const e=()=>{const e=wn();e!==d.current&&c(e)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)},[]);const{t:h}=u(),{serviceCatalogItems:m,meta:p,count:g,isLoading:f,errorFetchingItems:j,fetchServiceCatalogItems:b}=function(){const[e,n]=t.useState(null),[s,a]=t.useState(0),[r,i]=t.useState(!0),[o,l]=t.useState(null),[c,u]=t.useState([]),d=t.useCallback(async(e,t,s,r)=>{i(!0);const o=new URLSearchParams;if(o.set("page[size]",16..toString()),t){const[e,n]=t.split("=");e&&n&&o.set(e,n)}e&&o.set("query",e),s&&o.set("category_id",String(s)),r&&(o.set("sort_by",r.sort_by),o.set("sort_order",r.sort_order));try{const e=await fetch(`/api/v2/help_center/service_catalog/items/search?${o.toString()}`);if(!e.ok)throw new Error(`HTTP error! status: ${e.status}`);const t=await e.json();n(t.meta),u(t.service_catalog_items),a(t.count)}catch(e){l(e)}finally{i(!1)}},[]);return{serviceCatalogItems:c,meta:e,count:s,isLoading:r,errorFetchingItems:o,fetchServiceCatalogItems:d}}();if(t.useEffect(()=>{j&&A({title:h("service-catalog.service-list-error-title","Services couldn't be loaded"),message:h("service-catalog.service-list-error-message","Give it a moment and try it again"),type:"error"})},[j,h]),j)throw j;const v=t.useMemo(()=>te((e,t,n,s)=>b(e,t,n,yn(s)),300),[b]),x=function(e){return e?e===zt?null:e:null}(n),w=t.useRef(x),y=w.current!==x,_=t.useRef(0);f||(_.current=m.length);const k=y?void 0:_.current||void 0;t.useEffect(()=>{v.cancel(),w.current=x,b(o.current,null,x,yn(l))},[b,x,l,v]),t.useEffect(()=>()=>v.cancel(),[v]);const $=s===zt?h("service-catalog-sidebar.all-services","All services"):s===Rt?h("service-catalog-sidebar.uncategorized","Uncategorized"):s,C=h("service-catalog.service-count","{{count}} services",{"defaultValue.one":"{{count}} service",count:g}),S=!f&&!y;return i.jsxs(Cn,{children:[$&&i.jsx(qn,{children:$}),i.jsx(jn,{searchInputValue:a,isLoading:f,onChange:e=>{r(e),v(e,null,x,l)}}),i.jsx(En,{role:"status","data-service-count":!0,children:S?C:""}),!y&&i.jsxs(Ln,{children:[i.jsx("span",{"aria-hidden":"true",children:C}),i.jsx(kn,{selectedOption:l,onChange:e=>{e!==l&&(!function(e){const t=new URLSearchParams(window.location.search);e===bn?t.delete(vn):t.set(vn,e);const n=t.toString(),s=n?`${window.location.pathname}?${n}`:window.location.pathname;window.history.pushState({},"",s)}(e),c(e))}})]}),f||y?i.jsx(cn,{count:k}):i.jsxs(i.Fragment,{children:[i.jsx(Sn,{children:i.jsx(V.Row,{wrap:"wrap",children:m.map(t=>i.jsx($n,{xs:12,sm:6,md:4,lg:3,children:i.jsx(sn,{serviceItem:t,helpCenterPath:e,selectedCategoryId:x})},t.id))})}),0===m.length&&i.jsx(hn,{helpCenterPath:e,searchInputValue:a}),p&&(p.before_cursor||p.after_cursor)&&i.jsxs(ne,{children:[i.jsx(ne.Previous,{onClick:()=>{p?.before_cursor&&b(a,"page[before]="+p.before_cursor,x,yn(l))},disabled:null===p.before_cursor,children:h("service-catalog.pagination.previous","Previous")}),i.jsx(ne.Next,{onClick:()=>{p?.after_cursor&&b(a,"page[after]="+p.after_cursor,x,yn(l))},disabled:null===p.after_cursor,children:h("service-catalog.pagination.next","Next")})]})]})]})}function Tn(){return new URLSearchParams(window.location.search).get("category_id")}const An=({helpCenterPath:e,categoryTree:n})=>{const s=n.length>0,[a,r]=t.useState(Tn);t.useEffect(()=>{const e=()=>{r(Tn())};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)},[]);const o=t.useMemo(()=>{if(!a||!s)return null;if(a===zt)return zt;if(a===Rt)return Rt;const e=Pt(n,a);return e?Ft(e)?zt:Nt(e)?Rt:e.name:null},[a,n,s]),l=t.useCallback(e=>{r(e)},[]);return i.jsxs(i.Fragment,{children:[s&&i.jsx("aside",{className:"service-catalog-sidebar",children:i.jsx(Qt,{categories:(c=n,c.filter(e=>!Nt(e))),selectedCategoryId:a,onSelect:l})}),i.jsx("div",{className:"service-catalog-list",children:i.jsx(In,{helpCenterPath:e,selectedCategoryId:s?a:null,selectedCategoryName:o})})]});var c},zn=a.div`
  width: ${250}px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Rn=a.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${e=>6*e.theme.space.base+"px"};
`,Fn=a(V)`
  padding: 0;
`,Nn=a(V.Col)`
  @media (min-width: 0px) {
    margin-bottom: ${e=>e.theme.space.md};
  }
`,Pn=()=>i.jsxs(zn,{children:[i.jsx(k,{width:"100%",height:"40px"}),i.jsx(k,{width:"100%",height:"40px"}),i.jsx(k,{width:"100%",height:"40px"}),i.jsx(k,{width:"80%",height:"40px"}),i.jsx(k,{width:"80%",height:"40px"}),i.jsx(k,{width:"100%",height:"40px"})]}),Un=()=>i.jsxs(Rn,{children:[i.jsx(k,{width:"200px",height:"28px"}),i.jsx(k,{width:"320px",height:"40px"}),i.jsx(k,{width:"120px",height:"20px"}),i.jsx(Fn,{children:i.jsxs(V.Row,{wrap:"wrap",children:[i.jsx(Nn,{xs:12,sm:6,md:4,lg:3,children:i.jsx(k,{width:"100%",height:"140px"})}),i.jsx(Nn,{xs:12,sm:6,md:4,lg:3,children:i.jsx(k,{width:"100%",height:"140px"})}),i.jsx(Nn,{xs:12,sm:6,md:4,lg:3,children:i.jsx(k,{width:"100%",height:"140px"})}),i.jsx(Nn,{xs:12,sm:6,md:4,lg:3,children:i.jsx(k,{width:"100%",height:"140px"})})]})})]}),Mn=()=>i.jsxs(i.Fragment,{children:[i.jsx("aside",{className:"service-catalog-sidebar",children:i.jsx(Pn,{})}),i.jsx("div",{className:"service-catalog-list",children:i.jsx(Un,{})})]});async function On({publishedOnly:e}){try{const t=new URLSearchParams({published_only:String(e)}),n=await fetch(`/api/v2/help_center/service_catalog/categories?${t.toString()}`);if(n.ok){const e=await n.json();return Array.isArray(e.service_catalog_categories)?e.service_catalog_categories:[]}return[]}catch{return[]}}async function Hn(e,t,n,s,a){const r=z(s);R(n);const o=M(),l=N.createRoot(e);l.render(i.jsx(P,{theme:o,children:i.jsx(Mn,{})}));const[,c]=await Promise.all([F(a,n,[H("service-catalog",e=>function(e){switch(e){case"./translations/locales/af.json":return import("service-catalog-translations").then(function(e){return e.a});case"./translations/locales/ar-x-pseudo.json":return import("service-catalog-translations").then(function(e){return e.b});case"./translations/locales/ar.json":return import("service-catalog-translations").then(function(e){return e.c});case"./translations/locales/az.json":return import("service-catalog-translations").then(function(e){return e.d});case"./translations/locales/be.json":return import("service-catalog-translations").then(function(e){return e.e});case"./translations/locales/bg.json":return import("service-catalog-translations").then(function(e){return e.f});case"./translations/locales/bn.json":return import("service-catalog-translations").then(function(e){return e.g});case"./translations/locales/bs.json":return import("service-catalog-translations").then(function(e){return e.h});case"./translations/locales/ca.json":return import("service-catalog-translations").then(function(e){return e.i});case"./translations/locales/cs.json":return import("service-catalog-translations").then(function(e){return e.j});case"./translations/locales/cy.json":return import("service-catalog-translations").then(function(e){return e.k});case"./translations/locales/da.json":return import("service-catalog-translations").then(function(e){return e.l});case"./translations/locales/de-de.json":return import("service-catalog-translations").then(function(e){return e.m});case"./translations/locales/de-x-informal.json":return import("service-catalog-translations").then(function(e){return e.n});case"./translations/locales/de.json":return import("service-catalog-translations").then(function(e){return e.o});case"./translations/locales/el.json":return import("service-catalog-translations").then(function(e){return e.p});case"./translations/locales/en-001.json":return import("service-catalog-translations").then(function(e){return e.q});case"./translations/locales/en-150.json":return import("service-catalog-translations").then(function(e){return e.r});case"./translations/locales/en-au.json":return import("service-catalog-translations").then(function(e){return e.s});case"./translations/locales/en-ca.json":return import("service-catalog-translations").then(function(e){return e.t});case"./translations/locales/en-gb.json":return import("service-catalog-translations").then(function(e){return e.u});case"./translations/locales/en-my.json":return import("service-catalog-translations").then(function(e){return e.v});case"./translations/locales/en-ph.json":return import("service-catalog-translations").then(function(e){return e.w});case"./translations/locales/en-se.json":return import("service-catalog-translations").then(function(e){return e.x});case"./translations/locales/en-us.json":return import("service-catalog-translations").then(function(e){return e.y});case"./translations/locales/en-x-dev.json":return import("service-catalog-translations").then(function(e){return e.z});case"./translations/locales/en-x-keys.json":return import("service-catalog-translations").then(function(e){return e.A});case"./translations/locales/en-x-obsolete.json":return import("service-catalog-translations").then(function(e){return e.B});case"./translations/locales/en-x-pseudo.json":return import("service-catalog-translations").then(function(e){return e.C});case"./translations/locales/en-x-test.json":return import("service-catalog-translations").then(function(e){return e.D});case"./translations/locales/es-419.json":return import("service-catalog-translations").then(function(e){return e.E});case"./translations/locales/es-ar.json":return import("service-catalog-translations").then(function(e){return e.F});case"./translations/locales/es-cl.json":return import("service-catalog-translations").then(function(e){return e.G});case"./translations/locales/es-es.json":return import("service-catalog-translations").then(function(e){return e.H});case"./translations/locales/es-mx.json":return import("service-catalog-translations").then(function(e){return e.I});case"./translations/locales/es-pe.json":return import("service-catalog-translations").then(function(e){return e.J});case"./translations/locales/es.json":return import("service-catalog-translations").then(function(e){return e.K});case"./translations/locales/et.json":return import("service-catalog-translations").then(function(e){return e.L});case"./translations/locales/eu.json":return import("service-catalog-translations").then(function(e){return e.M});case"./translations/locales/fa-af.json":return import("service-catalog-translations").then(function(e){return e.N});case"./translations/locales/fa.json":return import("service-catalog-translations").then(function(e){return e.O});case"./translations/locales/fi.json":return import("service-catalog-translations").then(function(e){return e.P});case"./translations/locales/fil.json":return import("service-catalog-translations").then(function(e){return e.Q});case"./translations/locales/fo.json":return import("service-catalog-translations").then(function(e){return e.R});case"./translations/locales/fr-ca.json":return import("service-catalog-translations").then(function(e){return e.S});case"./translations/locales/fr-dz.json":return import("service-catalog-translations").then(function(e){return e.T});case"./translations/locales/fr-mu.json":return import("service-catalog-translations").then(function(e){return e.U});case"./translations/locales/fr.json":return import("service-catalog-translations").then(function(e){return e.V});case"./translations/locales/ga.json":return import("service-catalog-translations").then(function(e){return e.W});case"./translations/locales/gl.json":return import("service-catalog-translations").then(function(e){return e.X});case"./translations/locales/he.json":return import("service-catalog-translations").then(function(e){return e.Y});case"./translations/locales/hi.json":return import("service-catalog-translations").then(function(e){return e.Z});case"./translations/locales/hr.json":return import("service-catalog-translations").then(function(e){return e._});case"./translations/locales/hu.json":return import("service-catalog-translations").then(function(e){return e.$});case"./translations/locales/hy.json":return import("service-catalog-translations").then(function(e){return e.a0});case"./translations/locales/id.json":return import("service-catalog-translations").then(function(e){return e.a1});case"./translations/locales/is.json":return import("service-catalog-translations").then(function(e){return e.a2});case"./translations/locales/it-ch.json":return import("service-catalog-translations").then(function(e){return e.a3});case"./translations/locales/it.json":return import("service-catalog-translations").then(function(e){return e.a4});case"./translations/locales/ja.json":return import("service-catalog-translations").then(function(e){return e.a5});case"./translations/locales/ka.json":return import("service-catalog-translations").then(function(e){return e.a6});case"./translations/locales/kk.json":return import("service-catalog-translations").then(function(e){return e.a7});case"./translations/locales/kl-dk.json":return import("service-catalog-translations").then(function(e){return e.a8});case"./translations/locales/km.json":return import("service-catalog-translations").then(function(e){return e.a9});case"./translations/locales/ko.json":return import("service-catalog-translations").then(function(e){return e.aa});case"./translations/locales/ku.json":return import("service-catalog-translations").then(function(e){return e.ab});case"./translations/locales/ky.json":return import("service-catalog-translations").then(function(e){return e.ac});case"./translations/locales/lt.json":return import("service-catalog-translations").then(function(e){return e.ad});case"./translations/locales/lv.json":return import("service-catalog-translations").then(function(e){return e.ae});case"./translations/locales/mk.json":return import("service-catalog-translations").then(function(e){return e.af});case"./translations/locales/mn.json":return import("service-catalog-translations").then(function(e){return e.ag});case"./translations/locales/ms.json":return import("service-catalog-translations").then(function(e){return e.ah});case"./translations/locales/mt.json":return import("service-catalog-translations").then(function(e){return e.ai});case"./translations/locales/my.json":return import("service-catalog-translations").then(function(e){return e.aj});case"./translations/locales/ne.json":return import("service-catalog-translations").then(function(e){return e.ak});case"./translations/locales/nl-be.json":return import("service-catalog-translations").then(function(e){return e.al});case"./translations/locales/nl.json":return import("service-catalog-translations").then(function(e){return e.am});case"./translations/locales/no.json":return import("service-catalog-translations").then(function(e){return e.an});case"./translations/locales/oc-es.json":return import("service-catalog-translations").then(function(e){return e.ao});case"./translations/locales/oc.json":return import("service-catalog-translations").then(function(e){return e.ap});case"./translations/locales/pl.json":return import("service-catalog-translations").then(function(e){return e.aq});case"./translations/locales/pt-br.json":return import("service-catalog-translations").then(function(e){return e.ar});case"./translations/locales/pt.json":return import("service-catalog-translations").then(function(e){return e.as});case"./translations/locales/ro-md.json":return import("service-catalog-translations").then(function(e){return e.at});case"./translations/locales/ro.json":return import("service-catalog-translations").then(function(e){return e.au});case"./translations/locales/ru.json":return import("service-catalog-translations").then(function(e){return e.av});case"./translations/locales/si.json":return import("service-catalog-translations").then(function(e){return e.aw});case"./translations/locales/sk.json":return import("service-catalog-translations").then(function(e){return e.ax});case"./translations/locales/sl.json":return import("service-catalog-translations").then(function(e){return e.ay});case"./translations/locales/sq.json":return import("service-catalog-translations").then(function(e){return e.az});case"./translations/locales/sr-me.json":return import("service-catalog-translations").then(function(e){return e.aA});case"./translations/locales/sr.json":return import("service-catalog-translations").then(function(e){return e.aB});case"./translations/locales/sv.json":return import("service-catalog-translations").then(function(e){return e.aC});case"./translations/locales/sw-ke.json":return import("service-catalog-translations").then(function(e){return e.aD});case"./translations/locales/ta.json":return import("service-catalog-translations").then(function(e){return e.aE});case"./translations/locales/th.json":return import("service-catalog-translations").then(function(e){return e.aF});case"./translations/locales/tr.json":return import("service-catalog-translations").then(function(e){return e.aG});case"./translations/locales/uk.json":return import("service-catalog-translations").then(function(e){return e.aH});case"./translations/locales/ur-pk.json":return import("service-catalog-translations").then(function(e){return e.aI});case"./translations/locales/ur.json":return import("service-catalog-translations").then(function(e){return e.aJ});case"./translations/locales/uz.json":return import("service-catalog-translations").then(function(e){return e.aK});case"./translations/locales/vi.json":return import("service-catalog-translations").then(function(e){return e.aL});case"./translations/locales/zh-cn.json":return import("service-catalog-translations").then(function(e){return e.aM});case"./translations/locales/zh-tw.json":return import("service-catalog-translations").then(function(e){return e.aN});default:return new Promise(function(t,n){("function"==typeof queueMicrotask?queueMicrotask:setTimeout)(n.bind(null,new Error("Unknown variable dynamic import: "+e)))})}}(`./translations/locales/${e}.json`)),he,O]),On({publishedOnly:!("undefined"!=typeof window&&new URLSearchParams(window.location.search).get(je)===be)})]);l.render(i.jsx(P,{theme:o,children:i.jsx(U,{helpCenterPath:r,fallback:i.jsx("div",{className:"service-catalog-list",children:i.jsx(ae,{helpCenterPath:r})}),children:i.jsx(An,{helpCenterPath:r,categoryTree:c})})}))}export{At as renderServiceCatalogItem,Hn as renderServiceCatalogPage};
