
import { test, expect } from '@playwright/test';
import { ToolshopPage } from '../../src/pages/toolshop/ToolshopPage';

test.describe('Toolshop - A4 Sorting', () => {
  let toolshop: ToolshopPage;

  test.beforeEach(async ({ page }) => {
    toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await expect(toolshop.productNames.first()).toBeVisible({
      timeout: 30000,
    });
  });

  test('Verify all sorting options are available', async () => {
    const options = await toolshop.sortDropdown
      .locator('option')
      .allTextContents();

    console.log('Available Sorting Options:', options);

    expect(options).toContain('Name (A - Z)');
    expect(options).toContain('Name (Z - A)');
    expect(options).toContain('Price (High - Low)');
    expect(options).toContain('Price (Low - High)');
    expect(options).toContain('CO\u2082 Rating (A - E)');
    expect(options).toContain('CO\u2082 Rating (E - A)');
  });

  test('Verify sorting by product name A to Z', async () => {
    await toolshop.selectSortOption('Name (A - Z)');

    await expect.poll(async () => {
      const names = (await toolshop.getProductNames())
        .map(name => name.trim());

      if (names.length === 0) return false;

      const expected = [...names].sort((a, b) =>
        a.localeCompare(b)
      );

      return JSON.stringify(names) === JSON.stringify(expected);
    }, {
      message: 'Products should be sorted from A to Z',
      timeout: 15000,
    }).toBe(true);

    console.log('A-Z Products:', await toolshop.getProductNames());
  });

  test('Verify sorting by product name Z to A', async () => {
    await toolshop.selectSortOption('Name (Z - A)');

    await expect.poll(async () => {
      const names = (await toolshop.getProductNames())
        .map(name => name.trim());

      if (names.length === 0) return false;

      const expected = [...names].sort((a, b) =>
        b.localeCompare(a)
      );

      return JSON.stringify(names) === JSON.stringify(expected);
    }, {
      message: 'Products should be sorted from Z to A',
      timeout: 15000,
    }).toBe(true);

    console.log('Z-A Products:', await toolshop.getProductNames());
  });

  test('Verify sorting by price High to Low', async () => {
    await toolshop.selectSortOption('Price (High - Low)');

    await expect.poll(async () => {
      const priceTexts = await toolshop.getProductPrices();

      const prices = priceTexts
        .map(price => Number(price.replace(/[^\d.]/g, '')))
        .filter(price => Number.isFinite(price));

      if (prices.length === 0) return false;

      const expected = [...prices].sort((a, b) => b - a);

      return JSON.stringify(prices) === JSON.stringify(expected);
    }, {
      message: 'Products should be sorted by price High to Low',
      timeout: 15000,
    }).toBe(true);

    console.log('High to Low Prices:', await toolshop.getProductPrices());
  });

  test('Verify sorting by price Low to High', async () => {
    await toolshop.selectSortOption('Price (Low - High)');

    await expect.poll(async () => {
      const priceTexts = await toolshop.getProductPrices();

      const prices = priceTexts
        .map(price => Number(price.replace(/[^\d.]/g, '')))
        .filter(price => Number.isFinite(price));

      if (prices.length === 0) return false;

      const expected = [...prices].sort((a, b) => a - b);

      return JSON.stringify(prices) === JSON.stringify(expected);
    }, {
      message: 'Products should be sorted by price Low to High',
      timeout: 15000,
    }).toBe(true);

    console.log('Low to High Prices:', await toolshop.getProductPrices());
  });

  test('Verify sorting by CO2 Rating A to E', async () => {
    await toolshop.selectSortOption('CO\u2082 Rating (A - E)');

    await expect.poll(async () => {
      const products = await toolshop.getProductNamesAndCo2Ratings();
      const ratings = products.map(product => product.rating);

      if (ratings.length === 0) return false;

      if (!ratings.every(rating =>
        ['A', 'B', 'C', 'D', 'E'].includes(rating)
      )) {
        return false;
      }

      const expected = [...ratings].sort((a, b) =>
        a.localeCompare(b)
      );

      return JSON.stringify(ratings) === JSON.stringify(expected);
    }, {
      message: 'Products should be sorted by CO2 rating A to E',
      timeout: 15000,
    }).toBe(true);

    console.log(
      'CO2 A to E Products:',
      JSON.stringify(
        await toolshop.getProductNamesAndCo2Ratings(),
        null,
        2
      )
    );
  });

  test('Verify sorting by CO2 Rating E to A', async () => {
    await toolshop.selectSortOption('CO\u2082 Rating (E - A)');

    await expect.poll(async () => {
      const products = await toolshop.getProductNamesAndCo2Ratings();
      const ratings = products.map(product => product.rating);

      if (ratings.length === 0) return false;

      if (!ratings.every(rating =>
        ['A', 'B', 'C', 'D', 'E'].includes(rating)
      )) {
        return false;
      }

      const expected = [...ratings].sort((a, b) =>
        b.localeCompare(a)
      );

      return JSON.stringify(ratings) === JSON.stringify(expected);
    }, {
      message: 'Products should be sorted by CO2 rating E to A',
      timeout: 15000,
    }).toBe(true);

    console.log(
      'CO2 E to A Products:',
      JSON.stringify(
        await toolshop.getProductNamesAndCo2Ratings(),
        null,
        2
      )
    );
  });
});
