import { strict as assert } from 'node:assert';
import { createServer } from 'node:http';
import { glob, readFile, readdir } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const entries = await readdir(
  new URL('../src/content/products/', import.meta.url)
);
const products = entries
  .filter(name => name.endsWith('.md'))
  .map(name => `/products/${name.slice(0, -3)}/`);
assert.ok(products.length > 0, 'The catalogue should contain product routes');

const navigation = new Map([
  ['/', 'Ballina'],
  ['/products/', 'Produktet'],
  ['/about/', 'Rreth nesh'],
  ['/contact/', 'Kontakti'],
]);
const routes = [...navigation.keys(), ...products];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
};

function resolvePath(urlPath) {
  let pathname = decodeURIComponent(urlPath.split('?')[0]);
  if (pathname.includes('\0') || /(?:^|[/\\])\.\.(?:[/\\]|$)/.test(pathname)) {
    throw Object.assign(new Error('Invalid path'), { code: 'EINVAL' });
  }
  if (pathname.endsWith('/')) pathname += 'index.html';
  else if (!extname(pathname)) pathname += '/index.html';
  if (pathname === '/404/index.html') pathname = '/404.html';

  const filePath = resolve(DIST, pathname.replace(/^[/\\]+/, ''));
  const rel = relative(DIST, filePath);
  if (rel.startsWith('..') || isAbsolute(rel)) {
    throw Object.assign(new Error('Path escapes dist'), { code: 'EACCES' });
  }
  return filePath;
}

const server = createServer(async (req, res) => {
  try {
    const file = resolvePath(req.url || '/');
    const data = await readFile(file);
    res.writeHead(200, {
      'Content-Type': MIME[extname(file)] || 'application/octet-stream',
    });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': MIME['.html'] });
    res.end(await readFile(resolve(DIST, '404.html')).catch(() => 'Not found'));
  }
});

await new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', resolve);
});

const base = `http://127.0.0.1:${server.address().port}`;
const request = async (path, status = 200) => {
  const response = await fetch(base + path);
  assert.equal(response.status, status, path);
  return response;
};

const xmlLocations = text =>
  Array.from(text.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);

try {
  const canonicals = [];
  for (const path of routes) {
    const html = await (await request(path)).text();
    assert.match(html, /<html lang="sq"/, path);
    assert.ok(!html.includes('hreflang='), path);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical, path);
    assert.equal(new URL(canonical).pathname, path);
    canonicals.push(canonical);

    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0];
    assert.ok(header?.includes('id="primary-navigation"'), path);
    assert.ok(
      header.includes('aria-controls="primary-navigation"') &&
        header.includes('aria-expanded="false"'),
      path
    );
    assert.ok(
      header.includes('data-theme-choice="light"') &&
        header.includes('data-theme-choice="dark"'),
      path
    );
    const links = Array.from(header.matchAll(/<a\b([^>]+)>([^<]+)<\/a>/g));
    const labels = links.filter(([, attributes]) =>
      attributes.includes('data-astro-prefetch')
    );
    assert.deepEqual(
      labels.map(([, , label]) => label.trim()),
      [...navigation.values()],
      path
    );
    for (const [target, label] of navigation) {
      const link = labels.find(([, , text]) => text.trim() === label)?.[1];
      assert.ok(link?.includes(`href="${target}"`), path);
      assert.equal(link.includes('aria-current="page"'), path === target, path);
    }

    if (path === '/') {
      const sections = [
        'kategorite',
        'rreth-nesh',
        'produktet',
        'industrite',
        'pikat-e-forta',
        'kontakti',
      ];
      let previous = html.indexOf('<h1');
      assert.ok(previous >= 0, 'Homepage hero heading');
      for (const id of sections) {
        const section = html.indexOf('id="' + id + '"');
        assert.ok(section > previous, 'Homepage section order: ' + id);
        previous = section;
      }
      assert.ok(
        html.indexOf('<footer', previous) > previous,
        'Shared footer follows the contact CTA'
      );
      assert.ok(
        html.includes('href="#produktet"'),
        'Hero links to featured products'
      );
      const featured = html.slice(
        html.indexOf('id="produktet"'),
        html.indexOf('id="industrite"')
      );
      const links = Array.from(
        featured.matchAll(/href="([^"]+)"/g),
        match => match[1]
      ).filter(link => link.startsWith('/products/') && link !== '/products/');
      assert.equal(new Set(links).size, Math.min(products.length, 4));
      assert.ok(
        links.every(link => products.includes(link)),
        'Featured products use catalogue links'
      );
      const images = Array.from(
        html.matchAll(/src="([^"]+)"/g),
        match => match[1]
      ).filter(
        src =>
          src.endsWith('.avif') &&
          /hygiene-supplies|hospitality-interior/.test(src)
      );
      assert.equal(images.length, 2, 'Homepage editorial images');
      for (const image of images) await request(image);
    }

    if (path === '/products/') {
      for (const product of products)
        assert.ok(html.includes(`href="${product}"`), product);
    }
    if (products.includes(path)) {
      assert.ok(
        html.includes('"@type":"Product"') &&
          html.includes('id="product-detail-body"'),
        path
      );
      const image = html.match(/src="([^" ]+\.avif)"/)?.[1];
      assert.ok(image, path);
      await request(image);
    }
    if (path === '/contact/') {
      assert.ok(
        html.includes('data-demo-form') && html.includes('data-demo-status'),
        path
      );
      assert.match(html, /Mesazhet nuk dërgohen/);
    }
    console.log(`OK ${path}`);
  }

  for (const path of [
    '/fr/',
    '/services/',
    '/welcome-to-docs/',
    '/blog/',
    '/insights/insight-1/',
  ]) {
    const fallback = await (await request(path, 404)).text();
    assert.match(fallback, /Faqja nuk u gjet/);
    assert.match(fallback, /name="robots" content="noindex"/);
  }

  const sitemap = await (await request('/sitemap-index.xml')).text();
  const entries = [];
  const origins = new Set(canonicals.map(url => new URL(url).origin));
  assert.equal(origins.size, 1);
  const origin = [...origins][0];
  for (const file of xmlLocations(sitemap)) {
    assert.equal(new URL(file).origin, origin);
    entries.push(
      ...xmlLocations(await (await request(new URL(file).pathname)).text())
    );
  }
  assert.deepEqual(
    entries.sort(),
    canonicals.sort(),
    'Sitemap should list every public HTML route once'
  );
  const robots = await (await request('/robots.txt')).text();
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap-index.xml`));
  assert.equal(
    (await (await request('/manifest.json')).json()).name,
    'Ana Group'
  );
  await request('/favicon.ico');

  const files = await Array.fromAsync(glob('**/*.html', { cwd: DIST }));
  assert.equal(
    files.length,
    routes.length + 1,
    'Expected public pages and one 404 page'
  );
  console.log(
    `OK sitemap, assets, removed routes, and all ${files.length} HTML pages`
  );
} finally {
  server.close();
}
