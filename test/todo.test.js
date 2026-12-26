const { Builder, By } = require('selenium-webdriver');
const assert = require('assert');
const path = require('path');

describe('Задание 1. Sample To-Do App', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('проходит полный сценарий из тест-кейса', async function () {
    const filePath = 'file://' + path.resolve(__dirname, '..', 'sample-to-do-app.html');
    await driver.get(filePath);

    // 1. Заголовок
    const header = await driver.findElement(By.css('h1')).getText();
    assert.strictEqual(header, 'Sample To-Do App');

    // 2. Текст о количестве задач
    let statusText = await driver.findElement(By.css('header p')).getText();
    assert.ok(statusText.includes('You have 5 of 5 tasks remaining.'));

    // 3-4. Первый элемент не зачеркнут, ставим галочку
    const firstCheckbox = await driver.findElement(By.css('li:first-child input[type="checkbox"]'));
    await firstCheckbox.click();

    const firstSpan = await driver.findElement(By.css('li:first-child span'));
    const classAttr = await firstSpan.getAttribute('class');
    assert.ok(classAttr.includes('line-through'));

    // 5. Отмечаем все остальные элементы
    const checkboxes = await driver.findElements(By.css('li input[type="checkbox"]'));
    for (let i = 1; i < checkboxes.length; i++) {
      await checkboxes[i].click();
    }

    statusText = await driver.findElement(By.css('header p')).getText();
    assert.ok(statusText.includes('All tasks completed! Great work!'));

    // 6. Добавляем новый элемент
    await driver.findElement(By.id('sampletodotext')).sendKeys('New task');
    await driver.findElement(By.id('addbutton')).click();

    statusText = await driver.findElement(By.css('header p')).getText();
    assert.ok(statusText.includes('You have 1 of 6 tasks remaining.'));

    // 7. Нажимаем на новый элемент
    const lastCheckbox = await driver.findElement(By.css('li:last-child input[type="checkbox"]'));
    await lastCheckbox.click();

    statusText = await driver.findElement(By.css('header p')).getText();
    assert.ok(statusText.includes('All tasks completed! Great work!'));
  });
});
