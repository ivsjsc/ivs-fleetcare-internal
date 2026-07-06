import { execSync } from 'node:child_process';
import { mkdir, rm, copyFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = process.cwd();
const publicDir = path.join(rootDir, 'public');
const adminOutDir = path.join(rootDir, 'apps', 'admin-web', 'out');
const driverOutDir = path.join(rootDir, 'apps', 'driver-pwa', 'out');

run('npm run build --workspace @fleetcare/admin-web');
run('npm run build --workspace @fleetcare/driver-pwa');

await rm(publicDir, { recursive: true, force: true });
await mkdir(path.join(publicDir, 'admin'), { recursive: true });
await mkdir(path.join(publicDir, 'driver'), { recursive: true });

await copyDir(adminOutDir, path.join(publicDir, 'admin'));
await copyDir(driverOutDir, path.join(publicDir, 'driver'));

await writeFile(
  path.join(publicDir, 'index.html'),
  `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=/admin/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>FleetCare</title>
  </head>
  <body>
    <a href="/admin/">Go to FleetCare Admin</a>
  </body>
</html>
`,
  'utf8',
);

async function copyDir(sourceDir, targetDir) {
  const entries = await readdirSafe(sourceDir);

  await mkdir(targetDir, { recursive: true });

  for (const entry of entries) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      await copyDir(sourcePath, targetPath);
      continue;
    }

    if (entry.isFile()) {
      await copyFile(sourcePath, targetPath);
    }
  }
}

async function readdirSafe(dir) {
  const { readdir } = await import('node:fs/promises');
  return readdir(dir, { withFileTypes: true });
}

function run(command) {
  execSync(command, { stdio: 'inherit', cwd: rootDir });
}
