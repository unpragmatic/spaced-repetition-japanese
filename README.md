# Kotoba Fieldbook

The study desk opens to a two-sided index card. Turn it over to see the reading, meaning, word formation and dictionary radicals together. Grade only the skill named on the card. Use `#word=電車` to open that word’s study queue directly.

A mobile-first, static Japanese study library. Open `index.html` from the published site. The everyday collection has 100 headwords in ten practical topics. The JLPT N5 practice selection reuses 40 of them; it is editorial, not an official or exhaustive exam list.

 Meaning is always included. Word origin/formation and dictionary radicals are independent, per-word opt-ins. Kana-only spellings have no kanji radicals. Word pages link to dictionary references; an indexing radical is neither a complete decomposition nor evidence of word origin. Listening and drawing are outside the MVP.

`vocabulary.js` holds word records and ordered list memberships. `radicals.json` uses the first [Unicode 17 Unihan kRSUnicode](https://www.unicode.org/reports/tr38/#kRSUnicode) radical number and its Kangxi name. Indexing conventions and visible shapes can vary. `core.js` is independent of the UI and storage:

```js
import {nextPrompt,recordAttempt} from './core.js';
const prefs = {'電車': {etymology:true, radicals:false}};
const cards = {}; // per learner; JSON-serializable
const prompt = nextPrompt(cards,prefs,{list:'everyday'});
const updated = recordAttempt(cards,prompt.id,'Good');
```

Due FSRS-6 skills come first. New words with familiar kanji break ahead of tied entries in list order. Opting out pauses a skill without deleting its review history. Lists share skill IDs. Character practice and compatible progress from the original fieldbook are retained. The demo saves to browser storage; it does not sync across devices.

Node 22.12+ (or current LTS): `npm ci`, `npm test`, `npm run build`. The build produces `fieldbook.html` for publication as `index.html`.
