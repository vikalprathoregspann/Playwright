import { test, expect } from '@playwright/test';
 
test.only('Complete signup form', async ({ page }) => {
await page.goto('https://freelance-learn-automation.vercel.app/signup');
await page.waitForTimeout(5000);
 
  await page.getByPlaceholder('Name').fill('Vikalp');
  await page.waitForTimeout(5000);



  await page.getByPlaceholder('Email').fill('vikalprathore710@gmail.com');
  await page.waitForTimeout(2000);

  await page.getByPlaceholder('Password').fill('123456');
  await page.waitForTimeout(2000);

 
  // await page.locator('#interest').selectOption(['Javascript', 'Interview']);
  // await page.waitForTimeout(5000);

   // Open the "Interest" dropdown
  // await page.locator('#interest').click();
  // await page.waitForTimeout(1000);
 
  // Click the checkboxes inside the dropdown
  await page.getByText('Javascript', { exact: true }).click();
  await page.getByText('Interview', { exact: true }).click();
  await page.waitForTimeout(5000);
 
  // Close the dropdown (click outside)
await page.keyboard.press('Escape');
  await page.waitForTimeout(1000);

 
  await page.getByLabel('Male').check();
  await page.waitForTimeout(2000);

 
  await page.locator('#state').selectOption({ label: 'Madhya Pradesh' });
  await page.waitForTimeout(2000);

 
  await page.locator('#hobbies').selectOption({ label: 'Playing' });
  await page.waitForTimeout(2000);

 
  await page.getByRole('button', { name: 'Sign up' }).click();
  await page.waitForTimeout(2000);

 
  await expect(page).toHaveURL(/.*signup/);
});