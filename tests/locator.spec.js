const { test, expect } = require("@playwright/test");
// import { test, expect } from "@playwright/test";

test("locators", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");
  //   await page.locator('id=login2').click();
  await page.click("id=login2");

  await page.fill("#loginusername", "jaber");

  await page.fill("input[id='loginpassword', 'jaber@123']");
});
