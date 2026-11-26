
import { test, expect } from '@playwright/test';
import { ToolshopPage } from '../../src/pages/toolshop/ToolshopPage';

test.use({
  storageState: 'playwright/.auth/toolshop.json',
});

interface ProductResponse {
  data: {
    name: string;
    brand: {
      id: string;
      name: string;
    };
    category: {
      id: string;
      name: string;
    };
  }[];
}

test.describe('Toolshop - A3 Search and Filter', () => {

  // Test 1: Verify product search functionality
  test('@ui @regression Verify product search results', async ({ page }) => {
    const toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await toolshop.searchProduct('Pliers');

    await expect(toolshop.productCards.first()).toBeVisible();

    const productNames = await toolshop.getProductNames();

    // Verify search returns products
    expect(productNames.length).toBeGreaterThan(0);

    // Verify at least one product matches the search keyword
    const hasMatchingProduct = productNames.some(productName =>
      productName.toLowerCase().includes('plier')
    );

    expect(hasMatchingProduct).toBeTruthy();

    console.log('Search Results:', productNames);
    console.log('Search Result Count:', productNames.length);
  });


  // Test 2: Verify brand filter functionality
  test('@ui @api @regression Verify brand filter results', async ({ page }) => {
    const toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await expect(toolshop.brandOptions.first()).toBeVisible();

    const selectedBrand = toolshop.brandOptions.first();

    const selectedBrandId = await selectedBrand.getAttribute('value');

    if (!selectedBrandId) {
      throw new Error('Selected brand ID is missing');
    }

    // Wait for API response matching selected brand
    const responsePromise = page.waitForResponse(response => {
      if (
        !response.url().endsWith('/products') ||
        response.status() !== 200
      ) {
        return false;
      }

      const payload = response.request().postData();

      if (!payload) {
        return false;
      }

      try {
        const requestData = JSON.parse(payload);

        return requestData.by_brand === selectedBrandId;
      } catch {
        return false;
      }
    });

    await toolshop.selectFirstBrand();

    await expect(selectedBrand).toBeChecked();

    const response = await responsePromise;

    const responseBody = await response.json() as ProductResponse;

    // Verify API returned products
    expect(responseBody.data.length).toBeGreaterThan(0);

    // Verify all products belong to selected brand
    for (const product of responseBody.data) {
      expect(product.brand.id).toBe(selectedBrandId);
    }

    await expect(toolshop.productCards.first()).toBeVisible();

    // Compare API products with UI products
    const apiProductNames = responseBody.data.map(
      product => product.name.trim()
    );

    const uiProductNames = (await toolshop.getProductNames()).map(
      name => name.trim()
    );

    expect(uiProductNames).toEqual(apiProductNames);

    console.log('Selected Brand ID:', selectedBrandId);
    console.log('Filtered Product Count:', responseBody.data.length);
    console.log('Brand Filter Validation: PASSED');
  });


  // Test 3: Verify category filter functionality
  test('@ui @api @regression Verify category filter results', async ({ page }) => {
    const toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await expect(toolshop.categoryOptions.first()).toBeVisible();

    const selectedCategory = toolshop.categoryOptions.first();

    const selectedCategoryId = await selectedCategory.getAttribute('value');

    if (!selectedCategoryId) {
      throw new Error('Selected category ID is missing');
    }

    // Wait for API response containing category filter
    const responsePromise = page.waitForResponse(response => {
      if (
        !response.url().endsWith('/products') ||
        response.status() !== 200
      ) {
        return false;
      }

      const payload = response.request().postData();

      if (!payload) {
        return false;
      }

      try {
        const requestData = JSON.parse(payload);

        return Boolean(requestData.by_category);
      } catch {
        return false;
      }
    });

    await toolshop.selectFirstCategory();

    await expect(selectedCategory).toBeChecked();

    const response = await responsePromise;

    const requestData = JSON.parse(
      response.request().postData()!
    );

    const allowedCategoryIds: string[] =
      requestData.by_category.split(',');

    const responseBody = await response.json() as ProductResponse;

    // Verify API returned products
    expect(responseBody.data.length).toBeGreaterThan(0);

    // Verify products belong to selected category or child categories
    for (const product of responseBody.data) {
      expect(allowedCategoryIds).toContain(product.category.id);
    }

    await expect(toolshop.productCards.first()).toBeVisible();

    // Compare API products with UI products
    const apiProductNames = responseBody.data.map(
      product => product.name.trim()
    );

    const uiProductNames = (await toolshop.getProductNames()).map(
      name => name.trim()
    );

    expect(uiProductNames).toEqual(apiProductNames);

    console.log('Selected Category ID:', selectedCategoryId);
    console.log('Allowed Category IDs:', allowedCategoryIds);
    console.log('Filtered Product Count:', responseBody.data.length);
    console.log('Category Filter Validation: PASSED');
  });

});
