import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(scriptDirectory, '../..');
const outputPath = process.argv[2];

if (!outputPath) {
  throw new Error('Provide a JSON output path for the exported frontend fixtures.');
}

const modules = [
  'clientSeedData',
  'companySeedData',
  'companyWorkspaceSeedData',
  'employeeSeedData',
  'investorSeedData',
  'jobSeekerSeedData',
];

const server = await createServer({
  root: webRoot,
  configFile: false,
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true, entries: [] },
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const fixtures = [];
  for (const moduleName of modules) {
    const module = await server.ssrLoadModule(`/src/app/services/mocks/${moduleName}.ts`);
    const data = Object.fromEntries(
      Object.entries(module).filter(([, value]) => typeof value !== 'function'),
    );
    fixtures.push({ source: moduleName, data });
  }
  await writeFile(outputPath, `${JSON.stringify(fixtures, null, 2)}\n`, 'utf8');
  console.log(`Exported ${fixtures.length} frontend mock-data modules.`);
} finally {
  await server.close();
}
