import {cp, mkdir, writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'

const output = new URL('./dist/', import.meta.url)
await mkdir(output, {recursive:true})
for (const path of ['downloads','fonts','screens','img','index.html','style.css','emerald.css','gallery.css','gallery.js']) {
  await cp(new URL(path, import.meta.url), new URL(path, output), {recursive:true})
}

const file = 'Burhanu-Setup-1.10.0.exe'
const expected = 'b7df07192c741824c1146957d858062d5098c2c76cc8fa443744d59750934f1b'
const response = await fetch('https://github.com/techpicto/burhanu-app/releases/download/v1.10.0/' + file)
if (!response.ok) throw new Error('Installer download failed: ' + response.status)
const bytes = Buffer.from(await response.arrayBuffer())
if (createHash('sha256').update(bytes).digest('hex') !== expected) throw new Error('Unexpected installer checksum')
await writeFile(new URL('downloads/' + file, output), bytes)
console.log('Verified installer', bytes.length)
