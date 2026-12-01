import { Page, Locator, expect } from '@playwright/test';

export interface ProductSnapshot {
  name: string;
  price: string;
  imageSource: string;
}

export class ProblemUserPage {
  readonly page: Page;
  readonly products: Locator;

  constructor(page: Page) {
    this.page = page;
    this.products = page.getByTestId('inventory-item');
  }

  async verifyInventoryLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/, {
      timeout: 15000,
    });

    await expect(this.products).toHaveCount(6, {
      timeout: 15000,
    });

    console.log('Inventory loaded successfully');
  }

  async captureProductDetails(): Promise<ProductSnapshot[]> {
    await this.verifyInventoryLoaded();

    const products: ProductSnapshot[] = [];

    const count = await this.products.count();

    for (let i = 0; i < count; i++) {
      const product = this.products.nth(i);

      const name = (
        await product.getByTestId('inventory-item-name').innerText()
      ).trim();

      const price = (
        await product.getByTestId('inventory-item-price').innerText()
      ).trim();

      const imageSource =
        (await product.locator('img').getAttribute('src')) ?? '';

      products.push({
        name,
        price,
        imageSource,
      });
    }

    return products;
  }

  async captureEvidence(fileName: string): Promise<void> {
    await this.page.screenshot({
      path: fileName,
      fullPage: true,
    });

    console.log('Evidence captured:', fileName);
  }
}