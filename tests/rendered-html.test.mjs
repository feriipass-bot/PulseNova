import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import test from "node:test"

function filesIn(directory) {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `${entry.parentPath}/${entry.name}`)
}

test("production build includes the PulseNova client", () => {
  const clientDirectory = "dist/client/_next/static"
  assert.ok(existsSync(clientDirectory), "client build directory is missing")
  const clientBundle = filesIn(clientDirectory)
    .filter((file) => file.endsWith(".js"))
    .map((file) => readFileSync(file, "utf8"))
    .join("\n")

  assert.match(clientBundle, /PulseNova/)
  assert.match(clientBundle, /WHOOP/)
  assert.match(clientBundle, /اتصال امن WHOOP/)
})

test("production build includes the WHOOP database migration", () => {
  const migration = readFileSync("dist/.openai/drizzle/0000_dear_johnny_blaze.sql", "utf8")
  assert.match(migration, /whoop_connections/)
  assert.match(migration, /encrypted_access_token/)
  assert.match(migration, /whoop_oauth_states/)
})
