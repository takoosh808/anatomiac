import { test, expect } from '@playwright/test'

test('the app loads and the counter works', async ({ page }) => {
  // 1. open the app:
  await page.goto('./')
  // 2. click the button:
  await page.getByRole('button', { name: 'count' }).click()
  // 3. check the result:
  await expect(page.getByText('Count is 1')).toBeVisible()
})