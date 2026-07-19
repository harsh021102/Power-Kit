# Primary Button

The standard call-to-action button: brand fill, lighter hover, deep pressed state, soft disabled state, and a visible keyboard focus ring.

## Usage

- Paste anywhere; replace `OnSelect` with your action.
- Duplicate and restyle for secondary actions: swap `Fill` for white and add a 1px border.

## Examples

### Submit pattern with disabled state

```
DisplayMode = If(
  IsBlank(txtEmail.Text) || IsBlank(txtPassword.Text),
  DisplayMode.Disabled,
  DisplayMode.Edit
)
```

### Full-width on phones

```
Width = Min(Parent.Width - 48, 360)
```

## Notes

- `FocusedBorderThickness = 3` keeps the button accessible for keyboard users — please don't remove it.
- All five state colors come from the PowerKit palette; adjust together to keep contrast ratios.
