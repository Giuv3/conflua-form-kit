# Conflua Form Kit

A small, dependency-free JavaScript toolkit for contact forms. Designed for small businesses and web developers, and usable without the Conflua SaaS or any external service.

**Status:** early alpha (0.1.0). Feedback and contributions are welcome. No adoption or production-readiness claims are made.

## Features

- Required fields, basic email format checks and message length limits
- Optional checkbox consent validation
- A configurable honeypot for basic bot filtering
- Native HTML form validation and a removable submit handler
- No dependencies, network requests, analytics or data storage by the library

## Quick start

Clone the repository and copy `src/index.js` into your own website. Serve the page and module over HTTP(S).

```html
<form id="contact">
  <label>Name <input name="name" required></label>
  <label>Email <input name="email" type="email" required></label>
  <label>Message <textarea name="message" required maxlength="5000"></textarea></label>
  <div hidden><label>Leave blank <input name="website" tabindex="-1" autocomplete="off"></label></div>
  <label><input type="checkbox" name="consent" required> I agree to the stated processing of my inquiry.</label>
  <button>Submit</button>
</form>
<p id="status" role="status"></p>
<script type="module">
  import { attachForm } from "./src/index.js";
  attachForm(document.querySelector("#contact"), {
    onValid(data) {
      // Integrate your own trusted backend here. This example does not send data.
      document.querySelector("#status").textContent = "Form validated locally.";
    },
    onInvalid() {
      document.querySelector("#status").textContent = "Please check your input.";
    }
  });
</script>
```

## Demo and tests

Use Node.js 20+ for the tests (no installation required):
```sh
npm test
```

From the repository root, serve the demo locally, for example with Python 3:
```sh
python -m http.server 8000 --bind 127.0.0.1
```
Open http://localhost:8000/demo/ in your browser. The demo only validates data locally; it does not transmit or persist it.

## API

- `validateFields(fields, options)` returns `{ valid, spam, errors }`. Input is an object containing string values and a boolean consent value. Errors are field-specific codes.
- `attachForm(form, options)` intercepts the submit event, validates data and calls `onValid(data, form)` or `onInvalid(result)`. It returns a function that removes the listener. Native browser validation may prevent the submit event from firing; native feedback is retained.
- Options: `required` (array of text field names; defaults to name, email, message), `consent` (checkbox name or false), `honeypot` (field name or false), `maxMessageLength` (default 5000).
- `attachForm` also requires `onValid` and accepts optional `onInvalid`. It is intended for simple forms with unique field names, not file uploads or repeated fields.

## Security and privacy

Client-side validation and honeypots can be bypassed. Always validate and limit input on the server, enforce rate limits, and handle output safely. This toolkit does not provide a backend, spam prevention guarantee, email delivery, legal compliance or a complete consent record. Configure your own privacy notice and lawful basis where applicable; checkbox validation alone is not sufficient. Never put API keys in frontend code.

## Contributing

Open an issue with a reproducible example, or submit a pull request with tests. Do not include real personal data or secrets in issues or examples. See CONTRIBUTING.md.

## License

MIT. See LICENSE.
