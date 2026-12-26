const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Задание 4. Alert, Confirm, Prompt', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('Alert: принять', async function () {
    await driver.get('https://the-internet.herokuapp.com/javascript_alerts');

    const btn = await driver.wait(
      until.elementLocated(By.css('button[onclick="jsAlert()"]')),
      10000
    );
    await btn.click();

    const alert = await driver.wait(until.alertIsPresent(), 10000);
    await alert.accept();

    const result = await driver.wait(until.elementLocated(By.id('result')), 10000);
    const text = await result.getText();
    assert.ok(text.includes('You successfully clicked an alert'));
  });

  it('Confirm: принять', async function () {
    await driver.get('https://the-internet.herokuapp.com/javascript_alerts');

    const btn = await driver.wait(
      until.elementLocated(By.css('button[onclick="jsConfirm()"]')),
      10000
    );
    await btn.click();

    const alert = await driver.wait(until.alertIsPresent(), 10000);
    const alertText = await alert.getText();
    assert.strictEqual(alertText, 'I am a JS Confirm');
    await alert.accept();

    const result = await driver.wait(until.elementLocated(By.id('result')), 10000);
    const text = await result.getText();
    assert.ok(text.includes('You clicked: Ok'));
  });

  it('Prompt: ввести текст', async function () {
    await driver.get('https://the-internet.herokuapp.com/javascript_alerts');

    const btn = await driver.wait(
      until.elementLocated(By.css('button[onclick="jsPrompt()"]')),
      10000
    );
    await btn.click();

    const alert = await driver.wait(until.alertIsPresent(), 10000);
    await alert.sendKeys('Selenium');
    await alert.accept();

    const result = await driver.wait(until.elementLocated(By.id('result')), 10000);
    const text = await result.getText();
    assert.ok(text.includes('You entered: Selenium'));
  });
});
