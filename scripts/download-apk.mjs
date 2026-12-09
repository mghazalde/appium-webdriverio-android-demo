// Downloads the pinned My Demo App APK from Sauce Labs' official release.
// The app is authored by Sauce Labs: https://github.com/saucelabs/my-demo-app-android
// The APK is never committed to this repository; CI and local setups fetch it here.
import { existsSync, mkdirSync, statSync } from 'node:fs'
import { createWriteStream } from 'node:fs'
import { dirname, join } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { Readable } from 'node:stream'
import { fileURLToPath } from 'node:url'

const APK_URL = 'https://github.com/saucelabs/my-demo-app-android/releases/download/2.3.0/mda-2.3.0-27.apk'
const MIN_BYTES = 15_000_000 // sanity check: the pinned APK is ~18 MB
const dest = join(dirname(fileURLToPath(import.meta.url)), '..', 'apps', 'mda-2.3.0-27.apk')

if (existsSync(dest) && statSync(dest).size > MIN_BYTES) {
  console.log(`APK already present: ${dest}`)
  process.exit(0)
}

mkdirSync(dirname(dest), { recursive: true })
console.log(`Downloading ${APK_URL}`)
const res = await fetch(APK_URL, { redirect: 'follow' })
if (!res.ok || !res.body) {
  throw new Error(`Download failed: HTTP ${res.status}`)
}
await pipeline(Readable.fromWeb(res.body), createWriteStream(dest))
const size = statSync(dest).size
if (size < MIN_BYTES) {
  throw new Error(`APK looks truncated: ${size} bytes`)
}
console.log(`Saved ${dest} (${size} bytes)`)
