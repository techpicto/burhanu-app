import {cp, mkdir, writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'

const output = new URL('./dist/', import.meta.url)
await mkdir(output, {recursive:true})
for (const path of ['downloads','fonts','screens','img','index.html','style.css','emerald.css','gallery.css','gallery.js']) {
  await cp(new URL(path, import.meta.url), new URL(path, output), {recursive:true})
}

const file = 'Burhanu-Setup-1.10.2.exe'
const expected = 'b04958f78dafcd246ea8691f1c1cde3fff52995c6fdbf340fd7ced1b05d6c566'
const response = await fetch('https://github.com/techpicto/burhanu-app/releases/download/v1.10.2/' + file)
if (!response.ok) throw new Error('Installer download failed: ' + response.status)
const bytes = Buffer.from(await response.arrayBuffer())
if (createHash('sha256').update(bytes).digest('hex') !== expected) throw new Error('Unexpected installer checksum')
await writeFile(new URL('downloads/' + file, output), bytes)
console.log('Verified installer', bytes.length)
