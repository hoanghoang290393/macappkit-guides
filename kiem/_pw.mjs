import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
export const { chromium, webkit } = require("/Users/hoangtrinh/Desktop/APP/CHROME/Rowpilot/node_modules/playwright");
export const BASE = (process.env.URL || "https://guides.macappkit.com/").replace(/\/?$/, "/");
