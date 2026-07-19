# Data Table

A polished, gallery-based table: tinted sticky header, zebra-striped rows, colored status column and single-row selection stored in `gblSelectedRow`.

## Usage

- Add the demo collection from the YAML header to **App.OnStart**, or point `galRows.Items` at your own source.
- Every cell's `OnSelect` selects the row, so clicks work anywhere in the row.
- Read the selection anywhere in the app via `gblSelectedRow`.

## Examples

### Bind to Dataverse

```
galRows.Items = SortByColumns(Orders, "createdon", SortOrder.Descending)
```

### Open a detail screen on select

```
recRowBg.OnSelect = Set(gblSelectedRow, ThisItem);
                    Navigate('Order Detail Screen', ScreenTransition.Cover)
```

## Notes

- `RowIndex` powers the zebra striping; if your source lacks it, use `With({i: ...})` or a numbered collection.
- Column X/Width pairs are mirrored between header and rows — keep them in sync when adding columns.
