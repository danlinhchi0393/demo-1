import { test, expect } from '../../src/fixtures';

test("TC-HWL-001 Hiển thị ô Username khi mở trang đăng nhập với phiên trống", { tag: ['@P3', '@regression'] }, async ({ page }) => {
  await page.goto('/test-login');
  await expect(page.getByLabel('Username', { exact: true })).toBeVisible();
});
