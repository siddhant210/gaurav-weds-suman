# गौरव संग सुमन · Gaurav weds Suman

Wedding invitation website in Hindi and English, with a printable Hindi card (PDF).

- `index.html`: the website. Each text sits in a pair, `<span lang="hi">` and `<span lang="en">`.
- `assets/gaurav-weds-suman-nimantran.pdf`: the Hindi card, 5 pages.
- `pdf/invitation.html`: the source of the PDF. After a change, run `node tools/build-pdf.js` (needs Playwright).

## Links

- `?lang=en` opens the site in English.
- `?to=रमेश जी` prints the guest's name on the envelope, after श्रीमान्.

Fonts: Arya, Amita and Tiro Devanagari Hindi, all under the SIL Open Font License.
