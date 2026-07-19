# Login Form

A centered sign-in card with labeled inputs, inline email validation, a guarded submit button and a "forgot password" link. The card self-centers on any screen size.

## Usage

- Paste onto a blank screen — the container centers itself via its X/Y formulas.
- Replace the `OnSelect` of `btnSignIn` with your real submit logic (Patch, Power Automate flow, or custom connector call).

## Examples

### Store the signed-in state

```
OnSelect = Set(gblUser, {Email: txtEmail.Text});
           Navigate('Home Screen', ScreenTransition.Fade)
```

### Add a "remember me" toggle

Insert a **Toggle** under `txtPassword` and persist with:

```
SaveData(colSession, "session")
```

## Notes

- Validation is progressive: the error label only appears once the email field is non-blank.
- The submit button stays disabled until both fields validate — no dead clicks.
