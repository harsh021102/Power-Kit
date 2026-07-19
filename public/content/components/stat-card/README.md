# Stat Card

A compact KPI tile: muted label on top, large bold value, and a delta line that colors itself green or red based on the trend.

## Usage

- Paste onto your dashboard screen and set `locDelta` in **Screen.OnVisible**.
- Bind `lblStatValue.Text` to your data source aggregate.
- Duplicate the container for each KPI; space them 20px apart.

## Examples

### Bind to a SharePoint list

```
lblStatValue.Text = Text(Sum(Filter(Sales, Month = gblMonth), Amount), "$#,##0")
```

### Compute the delta

```
UpdateContext({
  locDelta: Round(100 * (gblThisMonth - gblLastMonth) / gblLastMonth, 1)
})
```

## Notes

- Four cards fit a 1366px screen at 260px width with standard gutters.
- Keep values short — the 30pt type truncates past ~9 characters.
