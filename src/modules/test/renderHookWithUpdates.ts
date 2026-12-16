import { renderHook, waitFor } from "@testing-library/react";

/**
 * `renderHook` from `@testing-library/react` with a `waitForNextUpdate`
 * helper, which `@testing-library/react-hooks` used to provide. It resolves
 * once the hook has rendered again after the call.
 */
export function renderHookWithUpdates<Result, Props>(
  callback: (props: Props) => Result,
  options?: { initialProps?: Props }
) {
  let renderCount = 0;

  const rendered = renderHook((props: Props) => {
    renderCount++;
    return callback(props);
  }, options);

  const waitForNextUpdate = async () => {
    const countBefore = renderCount;
    await waitFor(() => {
      expect(renderCount).toBeGreaterThan(countBefore);
    });
  };

  return { ...rendered, waitForNextUpdate };
}
