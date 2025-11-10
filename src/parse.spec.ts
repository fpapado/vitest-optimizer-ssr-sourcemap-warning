// @vitest-environment node
import * as cheerio from "cheerio";
import { it, expect } from "vitest";

it("passes", () => {
  const content = `
        <html>
            <head></head>
            <body>
                <h1>Hi</h1>
            </body>
        </html>
    `;

  const $ = cheerio.load(content);
  expect($("h1")).toBeDefined();
});
