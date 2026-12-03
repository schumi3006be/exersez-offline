// Shared test setup. Tests open app/exersez.html directly from disk with a stubbed
// window.claude (no AI, no database), then drive the app's own functions.
const path = require('path');
let pw;
try { pw = require('playwright'); } catch (e) { pw = require(process.env.PLAYWRIGHT_PATH); }
exports.chromium = {
  launch: () => pw.chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
};
exports.APP = 'file://' + path.resolve(__dirname, '../app/exersez.html');
exports.OUT = path.resolve(__dirname, 'out');
require('fs').mkdirSync(exports.OUT, { recursive: true });
