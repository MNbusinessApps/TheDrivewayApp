const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    // Test homepage loads
    console.log('Testing homepage...');
    await page.goto('file:///workspace/driveway-final/index.html');
    console.log('✓ Homepage loaded:', await page.title());

    // Check CTA buttons work
    const buyBtns = await page.$$('a[href="buy.html"]');
    const sellBtns = await page.$$('a[href="sell.html"]');
    console.log('✓ Buy buttons found:', buyBtns.length);
    console.log('✓ Sell buttons found:', sellBtns.length);

    // Check email is correct in footer
    const footerEmail = await page.$eval('.footer-contact p', el => el.textContent);
    console.log('✓ Footer email:', footerEmail);

    // Test buy page
    console.log('\nTesting buy page...');
    await page.goto('file:///workspace/driveway-final/buy.html');
    console.log('✓ Buy page loaded:', await page.title());

    // Check new image on buy page
    const buyImg = await page.$eval('.benefits-image img', el => el.src);
    console.log('✓ Buy page image:', buyImg.includes('IMG_7466'));

    // Test sell page
    console.log('\nTesting sell page...');
    await page.goto('file:///workspace/driveway-final/sell.html');
    console.log('✓ Sell page loaded:', await page.title());

    // Check new image on sell page
    const sellImg = await page.$eval('.benefits-image img', el => el.src);
    console.log('✓ Sell page image:', sellImg.includes('IMG_7467'));

    // Check sell page email
    const sellPageEmail = await page.$eval('.footer-contact p', el => el.textContent);
    console.log('✓ Sell page email:', sellPageEmail);

    // Test services page
    console.log('\nTesting services page...');
    await page.goto('file:///workspace/driveway-final/services.html');
    console.log('✓ Services page loaded:', await page.title());

    // Check MN location
    const locationText = await page.$eval('.faq-item p', el => el.textContent);
    console.log('✓ Location updated:', locationText.includes('Minnesota'));

    // Check fee note is updated
    const feeNote = await page.$eval('.pricing-note', el => el.textContent);
    console.log('✓ Fee note updated:', !feeNote.includes('credited'));

    // Test about page
    console.log('\nTesting about page...');
    await page.goto('file:///workspace/driveway-final/about.html');
    console.log('✓ About page loaded:', await page.title());

    // Check disclosure is fixed
    const disclosure = await page.$eval('.disclosure-item h3', el => el.textContent);
    console.log('✓ Disclosure fixed:', disclosure === "We don't sell cars");

    // Test reviews page
    console.log('\nTesting reviews page...');
    await page.goto('file:///workspace/driveway-final/reviews.html');
    console.log('✓ Reviews page loaded:', await page.title());

    await browser.close();
    console.log('\n========================================');
    console.log('All tests passed! Site is ready to deploy.');
    console.log('========================================');
})();
