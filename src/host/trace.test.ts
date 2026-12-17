import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { appendTraceLine } from './trace.ts'

describe('trace rotation', () => {
  it('rotates to .1 once appending exceeds the byte limit without exceeding two files', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-trace-test-'))
    const logFile = path.join(dir, 'trace.log')
    const backup = `${logFile}.1`

    // Each line with newline is 40 bytes; cap at 90 bytes => rotates after 2 lines.
    const line = 'x'.repeat(39)
    appendTraceLine(logFile, line, 90)
    appendTraceLine(logFile, line, 90)
    expect(fs.existsSync(backup)).toBe(false)
    expect(fs.statSync(logFile).size).toBe(80)

    appendTraceLine(logFile, 'y'.repeat(39), 90)
    expect(fs.existsSync(backup)).toBe(true)
    expect(fs.statSync(backup).size).toBe(80)
    expect(fs.readFileSync(logFile, 'utf8')).toBe(`${'y'.repeat(39)}\n`)

    // A second rotation overwrites .1 instead of creating .2/.3/...
    appendTraceLine(logFile, 'z'.repeat(39), 90)
    appendTraceLine(logFile, 'w'.repeat(39), 90)
    expect(fs.readdirSync(dir).sort()).toEqual(['trace.log', 'trace.log.1'])
    expect(fs.readFileSync(backup, 'utf8')).toBe(`${'y'.repeat(39)}\n${'z'.repeat(39)}\n`)
    expect(fs.readFileSync(logFile, 'utf8')).toBe(`${'w'.repeat(39)}\n`)
  })
})
