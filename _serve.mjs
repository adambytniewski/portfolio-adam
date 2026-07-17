// Launcher serwera produkcyjnego (ścieżka projektu ma spacje → cmd/npx się krztusi)
// Użycie: node _serve.mjs  → next start -p 3059
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const root = dirname(fileURLToPath(import.meta.url))
process.chdir(root)
process.argv = [process.argv[0], 'next', 'start', '-p', '3059']

await import('next/dist/bin/next')
