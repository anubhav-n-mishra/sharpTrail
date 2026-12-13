import {copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'

const read = path => readFileSync(path, 'utf8')

// Gather notices from this restore only. Several Microsoft packages ship
// identical notices, so keep each text once with all its package names.
export function writeDotnetNotices() {
  const {libraries, project} = JSON.parse(read('compiler/obj/project.assets.json'))
  const packages = Object.values(libraries).map(lib => lib.path)
  for (const framework of Object.values(project.frameworks)) {
    for (const dep of framework.downloadDependencies || []) {
      const version = dep.version.match(/[\d.]+/)[0]
      packages.push(dep.name.toLowerCase() + '/' + version)
    }
  }
  const texts = new Map()
  for (const pkg of packages.sort()) {
    const dir = join('tmp/packages', pkg)
    for (const file of readdirSync(dir)) {
      if (!/^(license|third-?party-?notices)\.(txt|rtf)$/i.test(file)) continue
      const body = read(join(dir, file))
      if (/\.rtf$/i.test(file)) {
        copyFileSync(join(dir, file), 'public/runtime/' + pkg.split('/')[0] + '.rtf')
      } else {
        if (!texts.has(body)) texts.set(body, [])
        texts.get(body).push(pkg)
      }
    }
  }
  const notices = [...texts].map(([text, names]) => names.join('\n') + '\n\n' + text)
  writeFileSync('public/runtime/notices.txt', notices.join('\n\n'))
}

export function writeBrowserNotices(inputs) {
  const packages = new Set()
  for (const path of inputs) {
    const match = path.match(/^node_modules\/(?:@[^/]+\/)?[^/]+/)
    if (match) packages.add(match[0])
  }
  const notices = [...packages].sort().map(dir => {
    const {name, version} = JSON.parse(read(dir + '/package.json'))
    const license = readdirSync(dir).find(file => /^license(\.txt|\.md)?$/i.test(file))
    if (!license) throw Error('Review bundled license for ' + name)
    return name + ' ' + version + '\n\n' + read(join(dir, license))
  })
  mkdirSync('dist/licenses', {recursive:true})
  for (const file of ['LICENSE','NOTICE','BRANDING.md','THIRD_PARTY_NOTICES.md']) {
    copyFileSync(file, 'dist/licenses/' + file)
  }
  writeFileSync('dist/licenses/browser.txt', notices.join('\n\n'))
}
