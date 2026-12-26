const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Задание 2. Авторизация', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('успешный вход с корректными данными', async function () {
    await driver.get('https://the-internet.herokuapp.com/login');

    // Ждём появления поля логина
    const username = await driver.wait(until.elementLocated(By.id('username')), 10000);
    await username.sendKeys('tomsmith');

    const password = await driver.wait(until.elementLocated(By.id('password')), 10000);
    await password.sendKeys('SuperSecretPassword!');

    const submit = await driver.wait(until.elementLocated(By.css('button[type="submit"]')), 10000);
    await submit.click();

    // Ждём появления сообщения #flash
    const flash = await driver.wait(until.elementLocated(By.id('flash')), 10000);
    const text = await flash.getText();
    assert.ok(text.includes('You logged into a secure area!'));
  });

  it('ошибка при неверных данных', async function () {
    await driver.get('https://the-internet.herokuapp.com/login');

    const username = await driver.wait(until.elementLocated(By.id('username')), 10000);
    await username.sendKeys('wronguser');

    const password = await driver.wait(until.elementLocated(By.id('password')), 10000);
    await password.sendKeys('wrongpass');

    const submit = await driver.wait(until.elementLocated(By.css('button[type="submit"]')), 10000);
    await submit.click();

    const flash = await driver.wait(until.elementLocated(By.id('flash')), 10000);
    const text = await flash.getText();
    assert.ok(text.includes('Your username is invalid!'));
  });
});
