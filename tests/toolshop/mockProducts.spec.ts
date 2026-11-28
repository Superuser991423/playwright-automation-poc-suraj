import { test, expect } from '@playwright/test';
import { MockProductsPage } from '../../src/pages/toolshop/MockProductsPage';

test.describe('Toolshop - A10 Mock Products API', () => {

  test(
    '@ui @mock A10 Return empty products list and verify empty state',
    async ({ page }) => {
      const mockProductsPage = new MockProductsPage(page);

      // Step 1: Mock products API
      await mockProductsPage.mockEmptyProducts();

      // Step 2: Navigate to homepage
      await mockProductsPage.navigate();

      // Step 3: Verify API interception
      await mockProductsPage.verifyApiWasMocked();

      // Step 4: Verify no products displayed
      await mockProductsPage.verifyEmptyProducts();

      // Step 5: Verify empty-state message
      await mockProductsPage.verifyEmptyStateMessage();

      // Step 6: Verify no navigation to error page
      await expect(page).not.toHaveURL(/error/i);

      console.log(
        'A10 Mock Products API Validation: PASSED'
      );
    }
  );

});