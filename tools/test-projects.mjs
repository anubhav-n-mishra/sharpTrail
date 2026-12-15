import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { toolSources } from '../src/fundamentals.js'

mkdirSync('tmp', { recursive: true })
const directory = mkdtempSync('tmp/teaching-tests-')
for (const [template, source] of Object.entries(toolSources)) {
  const cwd = directory + (template === 'mstest' ? '/Calculator.MSTest' : '/Calculator.Xunit')
  mkdirSync(cwd)
  const dotnet = (...args) => execFileSync('dotnet', args, { cwd, stdio: 'inherit' })
  dotnet('new', template, '--framework', 'net10.0', '--no-restore')
  writeFileSync(cwd + '/CalculatorTests.cs', source)
  dotnet('test', '--filter', 'FullyQualifiedName~CalculatorTests')
}
