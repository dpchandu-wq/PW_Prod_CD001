  import { test, expect } from '@playwright/test';

  // Hooks - Runs before each test
// Open the practice page before every test

test.beforeEach(async ({ page}) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice');    // 1. Open the page
});

// test.afterEach(async ({ page}) => {
//     await page.close();
// });

  test('1.Verify "Add to cart" for Product 2', async({page}) => {
   
     // 2. Locate "Product 2"
    const productTwo = page.getByRole('listitem').filter({hasText: 'Product 2'})
                                                 .getByRole('button', { name: 'Add to cart'});

    await productTwo.click();      // 3. Find "Add to cart" button
    //"Add to cart" button should bevisible
    expect(productTwo).toBeVisible();

  });



  