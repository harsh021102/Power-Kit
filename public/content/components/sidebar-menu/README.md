# Sidebar Menu

A dark, collapsible navigation rail. Expanded it shows icons and labels (240px); collapsed it becomes an icon-only rail (72px).

## Usage

- Add `colMenu` to **App.OnStart** (see the YAML header comment).
- Initialize `locSidebarOpen` in **Screen.OnVisible**.
- Paste the YAML; position your main content at `X = conSidebar.Width` so it reflows when the rail collapses.

## Examples

### Start collapsed on phones

```
UpdateContext({locSidebarOpen: !(App.Width < 640)})
```

### Add a divider between groups

Add a `Group` column to `colMenu` and insert a 1px rectangle in the template visible when `ThisItem.Group <> "main"`.

## Notes

- The selection pill uses `App.ActiveScreen` — no manual state tracking.
- Set `ScreenTransition.None` keeps rail position stable across navigation.
