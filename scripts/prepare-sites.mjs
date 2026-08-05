import { access, cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const angularOutput = fileURLToPath(new URL('../dist/portfolio-app/browser/', import.meta.url));
const clientOutput = fileURLToPath(new URL('../dist/client/', import.meta.url));
const serverOutput = fileURLToPath(new URL('../dist/server/', import.meta.url));

await access(angularOutput);
await rm(clientOutput, { recursive: true, force: true });
await mkdir(clientOutput, { recursive: true });
await cp(angularOutput, clientOutput, { recursive: true });
await mkdir(serverOutput, { recursive: true });

const worker = `export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);

    if (response.status !== 404) {
      return response;
    }

    const fallbackUrl = new URL('/index.html', request.url);
    return env.ASSETS.fetch(new Request(fallbackUrl, request));
  }
};
`;

await writeFile(new URL('../dist/server/index.js', import.meta.url), worker, 'utf8');

console.log(`Sites bundle prepared from ${projectRoot}`);
