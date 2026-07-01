const { test, expect } = require("@playwright/test");
// import { test, expect } from "@playwright/test";

test("locators", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");
  //   await page.locator('id=login2').click();
  await page.waitForTimeout(1000);
  await page.click("id=login2");
  await page.waitForTimeout(1000);
  await page.fill("#loginusername", "jaber");
  await page.waitForTimeout(1000);
  await page.fill("input[id='loginpassword']", "jaber@123");
  await page.waitForTimeout(1000);
  await page.click("//button[normalize-space()='Log in']");

  const logoutlink = await page.locator(
    "(//a[normalize-space()='Log out'])[1]",
  );

  await expect(logoutlink).toBeVisible();

  await page.close();
});
