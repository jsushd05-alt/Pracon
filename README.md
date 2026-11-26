# Pracon — Odia Unicode Converter

A rebranded rebuild of the Odia legacy-font-to-Unicode converter, based on
the structure of gyan111.github.io. Changes from the original:

- New name/branding ("LipiSetu"), colors, and a custom favicon
  (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`).
- All Odia-language page text removed — the page itself is English-only.
- No login / sign-up (the original didn't have one either; this stays that way).
- The Odia typing keyboard ("IME") is kept, trimmed down to just the Odia
  input methods (Phonetic, Transliteration, InScript, InScript2, Lekhani,
  OdiScript) instead of the full 100+ language library, since that's all
  this site needs. It's the open-source `jquery.ime` project (MIT/GPL),
  bundled under `jquery.ime/`.

## Important: the conversion itself needs your own backend

The actual character-mapping logic that turns Akruti/Sreelipi/GIST/Apranta/
Sambad text into Unicode is **not** in the original site's front-end code —
it's done by a private server the original author (Jnanaranjan Sahu) runs.
That mapping table isn't published anywhere in the source, so it can't be
reverse-engineered from this repo, and it wouldn't be right to just point
this rebranded site at his private service.

`script.js` is fully wired up and ready to go — it just needs a URL:

```js
var CONFIG = {
  conversionApiUrl: 'https://your-api.example.com/convert'
};
```

Your endpoint should accept a POST with `input_text` and `type` (one of
`akruti`, `sreelipi`, `gist`, `apranta`, `sambad`) and return the converted
Unicode string as plain text. Until that's set, the buttons will show a
friendly "backend not configured" message instead of failing silently.

If you don't have conversion logic of your own yet, a few options:
- Write your own mapping table per font (these are documented character-set
  remappings used by old Odia typewriter-style fonts).
- Use an existing open-source Odia legacy-to-Unicode converter library if
  you can find one with a compatible license.

## Running it

Just open `index.html` in a browser, or host the folder on any static
host (GitHub Pages, Netlify, etc.) — no build step needed.
