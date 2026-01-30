const { test, expect } = require('@playwright/test');

test('Registration Form Automation Test', async ({ page }) => {

  await page.goto('http://127.0.0.1:5500/index.html');


  await page.fill('#firstName', 'Nikhil');
  await page.fill('#email', 'nikhil@gmail.com');
  await page.fill('#phone', '9876543210');
  await page.fill('#password', 'Test@123');
  await page.fill('#confirmPassword', 'Test@123');
  await page.check('#terms');

  await page.waitForTimeout(2000);

  await page.reload();

  await page.fill('#firstName', 'Nikhil');
  await page.fill('#lastName', 'Prakash');
  await page.fill('#email', 'nikhil@gmail.com');
  await page.fill('#phone', '9876543210');
  await page.check('input[name="gender"][value="Male"]');
  await page.selectOption('#country', 'India');
  await page.selectOption('#state', 'Bihar');
  await page.selectOption('#city', 'Patna');
  await page.fill('#password', 'Test@123');
  await page.fill('#confirmPassword', 'Test@123');
  await page.check('#terms');

  await page.click('#submitBtn');

  await expect(page.locator('#successMsg'))
    .toContainText('Registration Successful');
});
