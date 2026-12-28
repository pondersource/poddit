/**
 * Atomic shows apps in a frame where the browser does not submit forms.
 * Recent versions of Atomic work around that. For the others, this checks the
 * form and tells the app about it. Pressing Enter clicks the button as well.
 */
export function submitInSandbox(root: HTMLElement) {
  root.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(
      'button[type="submit"]',
    );
    if (!button?.form || button.disabled) {
      return;
    }
    event.preventDefault();
    if (button.form.reportValidity()) {
      button.form.dispatchEvent(
        new SubmitEvent("submit", { bubbles: true, cancelable: true }),
      );
    }
  });
}
