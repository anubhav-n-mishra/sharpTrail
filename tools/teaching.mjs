import assert from 'node:assert/strict'
import { preview } from 'vite'
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
import { teachingTopics, quizFor } from '../src/fundamentals.js'
import guides from '../src/labGuides.json' with { type: 'json' }

assert.equal(guides.length, 90)
assert(guides.every((g) => g.trace.length > 20 && g.solution.length > 20))
const server = await preview({ preview: { port: 4331, host: 'localhost' } })
const browser = await chromium.launch({ channel: process.env.TRAIL_BROWSER || 'chrome' })
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
page.setDefaultTimeout(12000)
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
const go = (hash) => page.goto(server.resolvedUrls.local[0] + '#' + hash)
const press = (name) => page.getByRole('button', { name, exact: true }).first().click()
const source = page.locator('.cm-content')
const read = () => source.innerText()
const capture = (name) => page.screenshot({ path: 'tmp/teach-' + name + '.png' })
const fits = async () =>
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url())
try {
  await go('learn')
  const track = page.locator('.trackLink')
  await track.focus()
  await page.keyboard.press('Enter')
  await page.locator('.topicGroup').first().waitFor()
  assert.equal(await page.locator('.topicRow').count(), 43)
  await page.evaluate(() => document.fonts.ready)
  await capture('roadmap')
  await page.getByLabel('Search fundamentals').fill('jagged')
  assert.equal(await page.locator('.topicRow').count(), 1)
  await page.getByLabel('Search fundamentals').fill('')
  await page.getByLabel('Completed Visual Studio and the project system').check()
  await page.getByLabel('Topic status').selectOption('complete')
  assert.equal(await page.locator('.topicRow').count(), 1)
  await press('Revision sheet')
  await page.locator('.topicRow code').waitFor()
  await go('fundamentals/dispatch')
  await source.waitFor()
  await capture('dispatch')
  const result = page.locator('.sim output')
  assert.equal(await result.innerText(), 'Bark')
  await page.getByRole('combobox', { name: 'Object', exact: true }).selectOption('Cat')
  assert.equal(await result.innerText(), 'Meow')
  await page.getByRole('combobox', { name: 'Member', exact: true }).selectOption('new')
  assert.equal(await result.innerText(), 'Animal')
  await page.getByLabel('Declared type').selectOption('derived')
  assert.equal(await result.innerText(), 'Meow')
  await source.click()
  await page.keyboard.press('Control+a')
  await page.keyboard.insertText('Console.WriteLine("preserved");')
  await press('Variation')
  await source.locator('.cm-line').filter({ hasText: 'Animal' }).first().waitFor()
  assert(!(await read()).includes('preserved'))
  await press('Example')
  assert((await read()).includes('preserved'))
  await page.reload()
  await source.waitFor()
  assert((await read()).includes('preserved'))
  page.once('dialog', (d) => d.accept())
  await page.getByTitle('Reset current file').click()
  await press('Run')
  await page.locator('.console pre').filter({ hasText: 'Bark' }).waitFor({ timeout: 45000 })
  const quiz = quizFor(teachingTopics.find((t) => t.id === 'dispatch'))
  const wrong = quiz.options.findIndex((o) => o !== quiz.correct)
  await page.locator('.choice').nth(wrong).click()
  await page.locator('.wrong').waitFor()
  await press('Retry')
  assert.equal(await page.locator('.wrong').count(), 0)
  await page.locator('.choice').nth(quiz.options.indexOf(quiz.correct)).click()
  await page.locator('.good').waitFor()
  await press('Complete & continue')
  await page.waitForURL('**/#fundamentals/abstract')
  await go('fundamentals/debugger')
  await press('Dark mode')
  await press('Next step')
  await press('Next step')
  await press('Next step')
  assert.match(await result.innerText(), /sum = 30/)
  await page.locator('.sim [aria-current=step]').filter({ hasText: 'return sum' }).waitFor()
  await source.waitFor()
  await page.evaluate(() => window.scrollTo(0, 0))
  await capture('debugger')
  await page.locator('.sim').getByRole('button', { name: 'Previous' }).click()
  assert(!(await result.innerText()).includes('sum'))
  await press('Reset')
  assert.match(await result.innerText(), /No values/)
  await page.setViewportSize({ width: 360, height: 800 })
  for (const route of [
    'fundamentals',
    'fundamentals/visual-studio',
    'fundamentals/arrays',
    'fundamentals/types',
    'fundamentals/sonarqube',
    'fundamentals/bank-accounts',
    'lesson/0',
  ]) {
    await go(route)
    if (route === 'fundamentals') await page.locator('.topicGroup').first().waitFor()
    else await source.waitFor()
    await fits()
    if (route === 'fundamentals/arrays') await capture('phone')
  }
  await page.setViewportSize({ width: 1380, height: 900 })
  await source.click()
  await page.keyboard.press('Control+a')
  await page.keyboard.insertText('Console.WriteLine("legacy edit");')
  await press('Variation')
  assert((await read()).includes('Ada'))
  await press('Original')
  assert((await read()).includes('legacy edit'))
  await go('fundamentals/boxing')
  await press('Intentional error')
  await press('Run')
  await page
    .locator('.console')
    .getByText(/InvalidCastException/)
    .waitFor({ timeout: 45000 })
  await go('fundamentals/bank-accounts')
  await press('Solution + tests')
  await press('Run')
  await page.locator('.console pre').filter({ hasText: '6 checks passed' }).waitFor({ timeout: 45000 })
  await capture('bank')
  await go('progress')
  const download = page.waitForEvent('download')
  await press('Back up')
  const path = await (await download).path()
  const saved = JSON.parse(readFileSync(path, 'utf8'))
  assert(saved.fundamentals.done.includes('dispatch'))
  assert.equal(saved.fundamentals.answers.dispatch, quiz.correct)
  await go('fundamentals')
  await page.getByLabel('Completed Runtime polymorphism').uncheck()
  await go('progress')
  page.once('dialog', (d) => d.accept())
  await Promise.all([page.waitForEvent('load'), page.locator('input[type=file]').setInputFiles(path)])
  await go('fundamentals')
  assert(await page.getByLabel('Completed Runtime polymorphism').isChecked())
  // Backups made before the track existed must restore without a migration.
  delete saved.fundamentals
  saved.notes[0] = 'Older lesson note'
  saved.saved = [0]
  saved.done = [0]
  await go('progress')
  page.once('dialog', (d) => d.accept())
  await Promise.all([
    page.waitForEvent('load'),
    page.locator('input[type=file]').setInputFiles({
      name: 'previous.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(saved)),
    }),
  ])
  await go('lesson/0')
  await source.waitFor()
  assert((await read()).includes('legacy edit'))
  assert.equal(await page.getByLabel('My notes').inputValue(), 'Older lesson note')
  await page.getByTitle('Remove bookmark').waitFor()
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await go('progress')
  await press('Save compiler')
  await page.getByText('Ready offline', { exact: true }).waitFor({ timeout: 45000 })
  await page.context().setOffline(true)
  await go('fundamentals/field-properties')
  await page.reload()
  await source.waitFor()
  assert((await read()).includes('field'))
  await press('Run')
  await page.locator('.console pre').filter({ hasText: '22' }).waitFor({ timeout: 45000 })
  assert.deepEqual(errors, [])
  console.log(
    'Teaching navigation, sims, quizzes, workspace isolation, themes, mobile, backup and offline content passed',
  )
} catch (error) {
  console.log((await page.locator('body').innerText()).slice(-550), errors)
  await capture('failure')
  throw error
} finally {
  await browser.close()
  await server.close()
}
