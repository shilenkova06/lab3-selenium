const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Задание 7. Demoblaze — добавление в корзину', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('добавляет MacBook air в корзину', async function () {
    await driver.get('https://www.demoblaze.com/');

    const laptopsLink = await driver.wait(
      until.elementLocated(By.linkText('Laptops')),
      15000
    );
    await laptopsLink.click();

    const nextBtn = await driver.wait(
      until.elementLocated(By.xpath("//button[contains(text(), 'Next')]")),
      15000
    );
    await nextBtn.click();

    const macBook = await driver.wait(
      until.elementLocated(By.xpath("//*[contains(text(), 'MacBook air')]")),
      15000
    );
    await macBook.click();

    const price = await driver.wait(
      until.elementLocated(By.css('h3.price-container')),
      15000
    );
    const priceText = await price.getText();
    assert.ok(priceText.includes('$700'));

    const addBtn = await driver.wait(
      until.elementLocated(By.linkText('Add to cart')),
      15000
    );
    await addBtn.click();

    const alert = await driver.wait(until.alertIsPresent(), 15000);
    const alertText = await alert.getText();
    assert.strictEqual(alertText, 'Product added');
    await alert.accept();
  });
});
