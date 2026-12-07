# Property soundtracks (placeholders)

Every property file here is a **placeholder** (the homepage track is real): a computer voice (Windows "Hazel")
over a generated music bed. Replace each one with the real recording,
keeping the same file name, then delete that property's
`audioPlaceholder: true` line in assets/js/properties-data.js. Until then the
property page hides its Listen button.

| File | Spoken intro (script for the voice artist) |
| --- | --- |
| the-marquis.mp3 | Between Kileleshwa and Lavington Green… Marquis Residency. |
| capricorn.mp3 | In the heart of Kilimani, across from Yaya… Capricorn. |
| 1870-west.mp3 | In the heart of Nairobi's Westlands… 1870 West. |
| gemini.mp3 | In Nairobi's Brookside… Gemini Residency. |
| kai-apartments.mp3 | Where Diani meets the Indian Ocean… Kai Residency. |
| enaki.mp3 | Beside Nairobi's Village Market… Enaki. |
| sensei.mp3 | On the shores of Nyali, Mombasa… Sensei. |
| kai-residency-theme.mp3 | Real audio: the soundtrack of the Kai Residency walkthrough video (assets/video/kai-walkthrough.mp4), volume-levelled with short fades. Loops on the homepage. |

Each property file: about 2 s of music, the intro spoken softly (female
voice, Kenyan English accent), then 30–40 s of the property's theme music
fading out. MP3, 96–128 kbps, under 1 MB.

Keep the licence for every track and voice recording (AI-generated music
needs a paid plan that allows commercial use).

To change an intro line shown to visitors, edit `audioIntro` for that
property in `assets/js/properties-data.js`.
