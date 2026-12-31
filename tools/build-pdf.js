// Builds the Hindi card: node tools/build-pdf.js   (needs Playwright with Chromium)
const { chromium } = require('playwright'), path = require('path'), { pathToFileURL } = require('url');
(async () => {
  const root = path.join(__dirname, '..'), browser = await chromium.launch(), page = await browser.newPage();
  await page.goto(pathToFileURL(path.join(root, 'pdf/invitation.html')).href);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(root, 'assets/gaurav-weds-suman-nimantran.pdf'), preferCSSPageSize: true, printBackground: true });
  await browser.close();
})();
