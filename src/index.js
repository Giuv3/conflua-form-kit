/** Validate contact fields without sending or storing data. */
export function validateFields(fields, options = {}) {
  const {required = ["name", "email", "message"], consent = "consent", honeypot = "website", maxMessageLength = 5000} = options;
  const errors = {};
  const read = key => typeof fields[key] === "string" ? fields[key].trim() : "";
  for (const key of required) {
    if (!read(key)) Object.defineProperty(errors, key, {value:"required", enumerable:true, configurable:true, writable:true});
  }
  if (read("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(read("email"))) errors.email = "invalid_email";
  if (read("message").length > maxMessageLength) errors.message = "too_long";
  if (consent && fields[consent] !== true) Object.defineProperty(errors, consent, {value:"consent_required", enumerable:true, configurable:true, writable:true});
  const spam = Boolean(honeypot && read(honeypot));
  return {valid: !spam && Object.keys(errors).length === 0, spam, errors};
}

/** Attach a submit handler; returns a cleanup function. */
export function attachForm(form, options = {}) {
  const {onValid, onInvalid = () => {}, consent = "consent", honeypot = "website"} = options;
  if (!form || typeof form.addEventListener !== "function" || typeof onValid !== "function") throw new TypeError("A form and onValid callback are required");
  const handler = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (consent) {
      const field = form.elements.namedItem(consent);
      data[consent] = field?.type === "checkbox" && field.checked === true;
    }
    const result = validateFields(data, options);
    if (!form.checkValidity() || !result.valid) {
      onInvalid(result);
      return;
    }
    if (honeypot) delete data[honeypot];
    onValid(data, form);
  };
  form.addEventListener("submit", handler);
  return () => form.removeEventListener("submit", handler);
}
