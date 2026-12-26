const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Задание 5. Динамическая загрузка', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('ждёт появления Hello World!', async function () {
    await driver.get('https://the-internet.herokuapp.com/dynamic_loading/1');

    const startBtn = await driver.wait(
      until.elementLocated(By.css('#start button')),
      10000
    );
    await startBtn.click();

    // Ждём, пока внутри #finish h4 появится текст Hello World!
    await driver.wait(async () => {
      const el = await driver.findElement(By.css('#finish h4'));
      const text = await el.getText();
      return text.trim() === 'Hello World!';
    }, 10000);

    const element = await driver.findElement(By.css('#finish h4'));
    const text = await element.getText();
    assert.strictEqual(text.trim(), 'Hello World!');
  });
});
