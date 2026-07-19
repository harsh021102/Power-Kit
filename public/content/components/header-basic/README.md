# Header Basic

A clean, dark app header with logo, app title, the signed-in user's name and a sign-out button. Designed as the first component you paste on every new screen.

## Usage

- Paste the YAML at the top of your screen — it anchors to X=0, Y=0 automatically.
- Upload a 40×40 logo image named **PowerKitLogo** via Media, or change the `Image` property of `imgLogo` to your own media name.
- The sign-out button calls `Exit(true)` which signs the user out; replace with `Navigate(...)` if you prefer.

## Examples

### Change the brand color

Set the container fill to your brand color:

```
conHeader.Fill = RGBA(0, 119, 182, 1)
```

### Show the user's photo instead of their name

Replace `lblUserName` with an **Image** control and set:

```
Image = User().Image
```

## Notes

- All child positions are relative to the container, so you can move `conHeader` anywhere.
- Works in both desktop and phone layouts — width tracks `Parent.Width`.
