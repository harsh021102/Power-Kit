# Navbar Modern

A white, shadowed top navigation bar whose menu items come from a collection — add a screen to `colNavItems` and the navbar updates everywhere.

## Usage

- Add the `ClearCollect` snippet from the YAML header comment to **App.OnStart**.
- Paste the YAML onto every screen (or into a reusable component/container).
- Screen references in the collection must match your real screen names.

## Examples

### Highlight color

The active underline is `recActiveBar.Fill`. Change once:

```
recActiveBar.Fill = RGBA(0, 180, 216, 1)
```

### Badge on a menu item

Add a `Count` column to `colNavItems`, then drop a small label in the gallery template with:

```
Text = If(ThisItem.Count > 0, ThisItem.Count, "")
```

## Notes

- The gallery is horizontal with `TemplateSize = 140`; widen it for longer labels.
- Navigation uses `ScreenTransition.Fade` — swap for `None` if you want instant switches.
