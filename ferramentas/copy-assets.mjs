/* Copia para public/assets/vendor/ (ignorada pelo Git) os arquivos usados das dependências npm. */
import { cp, mkdir, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const modules = resolve(root, 'node_modules')
const vendor = resolve(root, 'public/assets/vendor')

const files = [
  ['bootstrap/dist/css/bootstrap.min.css', 'bootstrap/bootstrap.min.css'],
  [
    'bootstrap/dist/js/bootstrap.bundle.min.js',
    'bootstrap/bootstrap.bundle.min.js'
  ],
  ['bootstrap/LICENSE', 'licenses/bootstrap-MIT.txt']
]

await rm(vendor, { recursive: true, force: true })

for (const [source, target] of files) {
  const output = resolve(vendor, target)
  await mkdir(dirname(output), { recursive: true })
  await cp(resolve(modules, source), output, { recursive: true })
}

console.info('Dependências copiadas para public/assets/vendor/.')
