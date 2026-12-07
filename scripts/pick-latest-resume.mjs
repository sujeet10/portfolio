// Runs in the deploy (GitHub Actions) before the build.
// Finds the most recently uploaded PDF in public/ (by its last git commit) and puts its name in
// public/content.json -> profile.resume, so every Resume button shows the newest CV whatever its file name.
// If "resume" is a full https:// link (e.g. Google Drive), it is left as it is.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const file = 'public/content.json'
const text = readFileSync(file, 'utf8')
const current = (text.match(/"resume"\s*:\s*"([^"]*)"/) || [])[1]

if (/^https?:\/\//i.test(current || '')) {
  console.log(`resume is a link, not changed: ${current}`)
  process.exit(0)
}

const uploadedAt = (name) => {
  try {
    const t = execFileSync('git', ['log', '-1', '--format=%ct', '--', `public/${name}`], { encoding: 'utf8' }).trim()
    if (t) return Number(t) * 1000
  } catch {}
  return statSync(`public/${name}`).mtimeMs // not in git yet (local file)
}

const pdfs = readdirSync('public').filter((n) => n.toLowerCase().endsWith('.pdf'))
if (!pdfs.length) {
  console.log('no PDF in public/, resume not changed')
  process.exit(0)
}

// newest first; on a tie keep the one already in content.json
pdfs.sort((a, b) => uploadedAt(b) - uploadedAt(a) || (b === current) - (a === current))
const latest = pdfs[0]
pdfs.forEach((n) => console.log(`  ${new Date(uploadedAt(n)).toISOString()}  ${n}`))

if (latest === current) {
  console.log(`resume already the newest: ${latest}`)
} else {
  writeFileSync(file, text.replace(/("resume"\s*:\s*")[^"]*(")/, `$1${latest}$2`))
  console.log(`resume: ${current} -> ${latest}`)
}
