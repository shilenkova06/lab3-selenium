const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Задание 3. Новая вкладка', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('открывает новую вкладку и переключается', async function () {
    await driver.get('https://the-internet.herokuapp.com/windows');

    const originalHandle = await driver.getWindowHandle();

    // Ждём ссылку и кликаем
    const link = await driver.wait(until.elementLocated(By.linkText('Click Here')), 10000);
    await link.click();

    // Ждём появления второй вкладки
    await driver.wait(async () => (await driver.getAllWindowHandles()).length === 2, 10000);

    const handles = await driver.getAllWindowHandles();
    for (const handle of handles) {
      if (handle !== originalHandle) {
        await driver.switchTo().window(handle);
        break;
      }
    }

    const title = await driver.getTitle();
    assert.strictEqual(title, 'New Window');

    await driver.close();
    await driver.switchTo().window(originalHandle);

    const originalTitle = await driver.getTitle();
    assert.ok(originalTitle.includes('The Internet'));
  });
});
