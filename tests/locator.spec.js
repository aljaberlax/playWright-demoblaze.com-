const { test, expect } = require("@playwright/test");
// import { test, expect } from "@playwright/test";

test("locators", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");
  await page.locator("").click("");
});
