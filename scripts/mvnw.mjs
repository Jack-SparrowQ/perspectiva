// Runs the API's Maven wrapper, whose file name differs between Windows and Unix.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const isWindows = process.platform === "win32";
const command = isWindows ? ".\\mvnw.cmd" : "sh";
const args = isWindows ? process.argv.slice(2) : ["mvnw", ...process.argv.slice(2)];
const { status, error } = spawnSync(command, args, {
  cwd: fileURLToPath(new URL("../apps/api", import.meta.url)),
  stdio: "inherit",
  shell: isWindows,
});

if (error) console.error(error.message);
process.exit(status ?? 1);
