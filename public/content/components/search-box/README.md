# Search Box

A rounded search field with icon, debounced input (`DelayOutput`), a conditional clear button and a live result-count label.

## Usage

- Paste, then point your gallery at the input:

```
Items = Filter(colProducts, txtSearch.Text in Title)
```

- Update `lblResultCount`'s formula to match the same filter so the count stays honest.

## Examples

### Search multiple columns

```
Filter(colProducts,
  txtSearch.Text in Title || txtSearch.Text in Category)
```

### Delegable search for large sources

Use `StartsWith` against indexed columns for SharePoint/Dataverse delegation:

```
Filter(Products, StartsWith(Title, txtSearch.Text))
```

## Notes

- `DelayOutput = true` waits for a typing pause before re-filtering — essential for large galleries.
- The transparent input sits inside the styled container, so the whole control looks like one field.
