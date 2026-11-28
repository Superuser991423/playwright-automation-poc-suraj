import { test, expect } from '@playwright/test';

// Product API response structure
interface Product {
  id: string;
  name: string;
  price: number;
  in_stock: boolean;
}

// Paginated API response structure
interface ProductsResponse {
  current_page: number;
  data: Product[];
  per_page: number;
  last_page: number;
  total: number;
}

test.describe('Toolshop - A9 Products API Validation', () => {
  const getApiUrl = (): string => {
    const apiUrl = process.env.TOOLSHOP_API_URL;

    if (!apiUrl) {
      throw new Error(
        'TOOLSHOP_API_URL is missing from .env'
      );
    }

    return apiUrl.replace(/\/$/, '');
  };

  // Test Case 1: Status and response structure
  test(
    '@api A9_TC01 - GET products status and structure',
    async ({ request }) => {
      // Step 1: Send GET request
      const response = await request.get(
        `${getApiUrl()}/products`,
        {
          params: {
            page: 1,
          },
        }
      );

      // Step 2: Verify HTTP status
      expect(response.status()).toBe(200);

      // Step 3: Read JSON response
      const body = (await response.json()) as ProductsResponse;

      // Step 4: Verify pagination fields
      expect(body).toHaveProperty('current_page');
      expect(body).toHaveProperty('data');
      expect(body).toHaveProperty('per_page');
      expect(body).toHaveProperty('last_page');
      expect(body).toHaveProperty('total');

      // Step 5: Verify pagination values
      expect(body.current_page).toBe(1);
      expect(body.per_page).toBeGreaterThan(0);
      expect(body.last_page).toBeGreaterThan(0);
      expect(body.total).toBeGreaterThan(0);

      // Step 6: Verify products array
      expect(Array.isArray(body.data)).toBe(true);
      expect(body.data.length).toBeGreaterThan(0);
      expect(body.data.length).toBeLessThanOrEqual(
        body.per_page
      );

      // Step 7: Verify each product structure
      for (const product of body.data) {
        expect(typeof product.id).toBe('string');
        expect(product.id.length).toBeGreaterThan(0);

        expect(typeof product.name).toBe('string');
        expect(product.name.length).toBeGreaterThan(0);

        expect(typeof product.price).toBe('number');
        expect(product.price).toBeGreaterThan(0);

        expect(typeof product.in_stock).toBe('boolean');
      }

      console.log('API Status:', response.status());
      console.log('Current Page:', body.current_page);
      console.log('Products on Page:', body.data.length);
      console.log('Total Products:', body.total);

      console.log(
        'A9_TC01 PASSED: Status and response structure valid'
      );
    }
  );

  // Test Case 2: Pagination validation
  test(
    '@api A9_TC02 - Verify products API pagination',
    async ({ request }) => {
      const apiUrl = getApiUrl();

      // Step 1: Request first page
      const firstResponse = await request.get(
        `${apiUrl}/products`,
        {
          params: {
            page: 1,
          },
        }
      );

      expect(firstResponse.status()).toBe(200);

      const firstPage =
        (await firstResponse.json()) as ProductsResponse;

      expect(firstPage.current_page).toBe(1);
      expect(firstPage.per_page).toBeGreaterThan(0);

      // Step 2: Validate total page count
      const expectedLastPage = Math.ceil(
        firstPage.total / firstPage.per_page
      );

      expect(firstPage.last_page).toBe(expectedLastPage);

      // Step 3: Collect products from all pages
      const allProductIds = new Set<string>();

      for (
        let pageNumber = 1;
        pageNumber <= firstPage.last_page;
        pageNumber++
      ) {
        const response = await request.get(
          `${apiUrl}/products`,
          {
            params: {
              page: pageNumber,
            },
          }
        );

        expect(response.status()).toBe(200);

        const body =
          (await response.json()) as ProductsResponse;

        // Verify correct page returned
        expect(body.current_page).toBe(pageNumber);

        // Verify page size
        expect(body.data.length).toBeLessThanOrEqual(
          body.per_page
        );

        // Verify consistent pagination metadata
        expect(body.total).toBe(firstPage.total);
        expect(body.per_page).toBe(firstPage.per_page);
        expect(body.last_page).toBe(firstPage.last_page);

        // Verify no duplicate product IDs
        for (const product of body.data) {
          expect(
            allProductIds.has(product.id),
            `Duplicate product ID found: ${product.id}`
          ).toBe(false);

          allProductIds.add(product.id);
        }

        console.log(
          `Page ${pageNumber}: ${body.data.length} products`
        );
      }

      // Step 4: Verify all products were retrieved
      expect(allProductIds.size).toBe(firstPage.total);

      console.log(
        'Total unique products:',
        allProductIds.size
      );

      console.log(
        'A9_TC02 PASSED: Pagination validated'
      );
    }
  );

  // Test Case 3: Page beyond available range
  test(
    '@api A9_TC03 - Verify out-of-range pagination',
    async ({ request }) => {
      const apiUrl = getApiUrl();

      // Step 1: Request first page to determine last page
      const firstResponse = await request.get(
        `${apiUrl}/products`,
        {
          params: {
            page: 1,
          },
        }
      );

      expect(firstResponse.status()).toBe(200);

      const firstPage =
        (await firstResponse.json()) as ProductsResponse;

      // Step 2: Request a page beyond the last page
      const outOfRangePage = firstPage.last_page + 1;

      const response = await request.get(
        `${apiUrl}/products`,
        {
          params: {
            page: outOfRangePage,
          },
        }
      );

      // Step 3: Verify API response
      expect(response.status()).toBe(200);

      const body =
        (await response.json()) as ProductsResponse;

      // Step 4: Verify empty products array
      expect(body.data).toEqual([]);

      console.log('Requested Page:', outOfRangePage);
      console.log('Products Returned:', body.data.length);

      console.log(
        'A9_TC03 PASSED: Out-of-range page returned empty list'
      );
    }
  );
});
