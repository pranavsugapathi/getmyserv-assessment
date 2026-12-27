# BUG-001 — Leading whitespace prevents matching a provider

- **Area:** Provider name search
- **Severity:** Minor (functional usability)
- **Environment:** Local React frontend with the Express API running
- **Status:** Fixed — retest passed (confirmed by the author)

## Steps to reproduce (before the fix)

1. Open the service provider page.
2. Select All Categories.
3. Type a space followed by `quick` in the search field.

**Expected:** Quick Fix remains visible because accidental surrounding whitespace should be ignored.

**Observed before the fix:** No matching service providers were displayed.

## Root cause

The original case-insensitive comparison used the raw search input, including leading and trailing whitespace.

## Fix

Normalize the search input with `trim()` before converting it to lowercase:

```javascript
provider.name.toLowerCase().includes(search.trim().toLowerCase())
```

## Evidence

- [Before fix](../screenshots/bug-001-before-fix.png)
- [After fix](../screenshots/bug-001-after-fix.png)

## Retest

The author confirmed the final retest passed using leading whitespace, trailing whitespace and uppercase search input. Quick Fix is returned as expected.
