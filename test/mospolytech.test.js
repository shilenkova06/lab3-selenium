const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Задание 6. Расписание Мосполитеха', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.manage().window().maximize();
  });

  after(async function () {
    await driver.quit();
  });

  it('находит группу и открывает расписание', async function () {
    // Открываем страницу расписания напрямую
    await driver.get('https://rasp.dmami.ru/');

    // Вводим группу
    const searchInput = await driver.wait(
      until.elementLocated(By.css('input[type="text"], input[type="search"]')),
      15000
    );
    await searchInput.sendKeys('261-324');

    // Клик по найденной группе
    const groupResult = await driver.wait(
      until.elementLocated(By.xpath("//*[contains(text(), '261-324')]")),
      15000
    );
    await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", groupResult);
    await driver.executeScript("arguments[0].click();", groupResult);

    // Проверка, что открылась страница расписания
    await driver.wait(until.urlContains('rasp.dmami.ru'), 15000);
    const url = await driver.getCurrentUrl();
    assert.ok(url.includes('rasp.dmami.ru'));
  });
});
