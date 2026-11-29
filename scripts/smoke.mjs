import { strict as assert } from 'node:assert';
import { createServer } from 'node:http';
import { glob, readFile, readdir } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const catalogueDirectory = new URL('../src/content/products/', import.meta.url);
const entries = (await readdir(catalogueDirectory)).filter(name =>
  name.endsWith('.md')
);
const catalogueImages = new Map(
  await Promise.all(
    entries.map(async name => {
      const entry = await readFile(new URL(name, catalogueDirectory), 'utf8');
      const image = entry.match(
        /^image: .*?images[/]products[/]([a-z0-9-]+)[.]webp/m
      )?.[1];
      assert.ok(image, 'Product image filename: ' + name);
      return ['/products/' + name.slice(0, -3) + '/', image];
    })
  )
);
const products = [...catalogueImages.keys()];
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
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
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

const expectedContactLinks = [
  { href: 'tel:+38344106080', text: '+383 44 106 080' },
  { href: 'tel:+38344984839', text: '+383 44 984 839' },
  { href: 'mailto:Anagroupks71@gmail.com', text: 'Anagroupks71@gmail.com' },
  {
    href: 'https://www.instagram.com/ana_group_ks/',
    text: '@ana_group_ks',
    external: true,
  },
  {
    href: 'https://www.facebook.com/p/Ana-Group-61574732858068/',
    text: 'Ana Group',
    external: true,
  },
];

function assertContactDetails(region, label) {
  assert.ok(region, label);
  for (const title of [
    'Telefoni',
    'Telefoni alternativ',
    'Email',
    'Instagram',
    'Facebook',
    'Lokacioni',
  ]) {
    assert.ok(region.includes('>' + title + '</span>'), label + ': ' + title);
  }
  const links = [...region.matchAll(/<a\b([^>]+)>([\s\S]*?)<\/a>/g)];
  for (const { href, text, external } of expectedContactLinks) {
    const link = links.find(([, attributes]) =>
      attributes.includes('href="' + href + '"')
    );
    assert.ok(link, label + ': ' + href);
    assert.equal(link[2].trim(), text, label + ': ' + href);
    if (external) {
      assert.match(link[1], /\btarget="_blank"/, label + ': ' + href);
      assert.match(
        link[1],
        /\brel="[^"]*\bnoopener\b[^"]*"/,
        label + ': ' + href
      );
    }
  }
  assert.match(region, /Ferizaj, 70000, Kosovë/, label);
}

try {
  const origin = new URL(
    process.env.SITE_URL?.trim() || 'https://ana-group.ksweb.workers.dev'
  ).origin;
  assert.deepEqual(
    await readFile(resolve(DIST, 'LICENSE')),
    await readFile(new URL('../LICENSE', import.meta.url)),
    'The standalone build includes the original license'
  );
  const canonicals = [];
  for (const path of routes) {
    const html = await (await request(path)).text();
    assert.match(html, /<head>\s*<meta charset="utf-8"\s*\/?\s*>/i, path);
    assert.match(html, /<html lang="sq"/, path);
    assert.ok(!html.includes('hreflang='), path);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical, path);
    assert.equal(canonical, new URL(path, origin).href);
    canonicals.push(canonical);
    for (const property of ['og:url', 'twitter:url']) {
      assert.ok(
        html.includes(`property="${property}" content="${canonical}"`),
        path + ': ' + property
      );
    }
    const social = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(social, path + ': Open Graph image');
    assert.equal(new URL(social).origin, origin);
    assert.ok(html.includes(`name="twitter:image" content="${social}"`), path);

    const jsonLdText = html.match(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/
    )?.[1];
    assert.ok(jsonLdText, path + ': structured data');
    const jsonLd = JSON.parse(jsonLdText);
    assert.equal(jsonLd['@id'], canonical);
    assert.equal(jsonLd.url, canonical);
    if (products.includes(path)) assert.equal(jsonLd.image, social);
    else assert.equal(jsonLd.isPartOf.url, origin + '/');
    assert.doesNotMatch(html, /<form\b/i, path + ': contact forms removed');
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assertContactDetails(footer, path + ' footer');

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
      assert.match(
        html,
        /<title>Ana Group \| Produkte higjienike dhe pajisje pastrimi<\/title>/
      );
      const sections = [
        'kategorite',
        'rreth-nesh',
        'produktet',
        'faculeta',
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
          /dispenser-installation|professional-washroom|custom-wet-wipes/.test(
            src
          )
      );
      assert.equal(images.length, 3, 'Homepage editorial images');
      for (const image of images) await request(image);
      const hero = html.match(
        /src="([^"]*product-composition[^"]*\.webp)"/
      )?.[1];
      assert.ok(hero, 'Ana Group hero image');
      const heroTag = html.match(
        /<img\b[^>]*src="[^"]*product-composition[^"]*"[^>]*>/
      )?.[0];
      assert.ok(heroTag, 'Ana Group hero image markup');
      assert.doesNotMatch(
        heroTag,
        /\bmask-/,
        'Hero uses the original transparency'
      );
      assert.match(html, /Kosovë, Shqipëri dhe Maqedoni të Veriut/);
      assert.match(html, /Dispenser automatik për higjienën e duarve/);
      await request(hero);
      assert.ok(
        html.includes('"@type":"Organization"'),
        'Organization structured data'
      );
      const contactSection = html.match(
        /<section\b[^>]*id="kontakti"[^>]*>[\s\S]*?<\/section>/
      )?.[0];
      assertContactDetails(contactSection, 'Homepage contact section');
      const organization = jsonLd.about;
      assert.equal(organization.url, canonical);
      const logo = new URL(organization.logo);
      assert.equal(logo.origin, origin);
      await request(logo.pathname);
      assert.deepEqual(
        organization.sameAs,
        expectedContactLinks
          .filter(link => link.external)
          .map(link => link.href)
      );
    }

    assert.doesNotMatch(html, /ScrewFast|Pamje ilustruese/i, path);
    assert.doesNotMatch(
      html,
      /Dispenser për letër duarsh|Dispenser automatik për shkumë/,
      path
    );
    if (path === '/about/') {
      assert.match(html, /Kosovë, Shqipëri dhe Maqedoni e Veriut/);
      assert.match(html, /Ferizaj, Kosovë/);
      assert.match(html, /Maqedoni të Veriut/);
    }
    if (path === '/products/') {
      assert.ok(html.includes('id="catalogue-category"'), 'Catalogue filter');
      assert.match(
        html,
        /<div id="catalogue-filter" class="[^"]+">/,
        'Catalogue filter space is present in the initial HTML'
      );
      assert.equal(
        Array.from(html.matchAll(/data-product-category=/g)).length,
        products.length
      );
      assert.match(html, /Dispenser për faculeta/);
      assert.match(html, /Dispenser automatik për higjienën e duarve/);
      for (const product of products)
        assert.ok(html.includes(`href="${product}"`), product);
    }
    if (products.includes(path)) {
      assert.doesNotMatch(html, />\s*Përdorimi\s*<\//, path);
      if (path === '/products/dispenser-per-leter-duarsh/')
        assert.match(html, /Dispenser për faculeta [|] Ana Group/);
      if (path === '/products/dispenser-automatik-per-shkume/')
        assert.match(
          html,
          /Dispenser automatik për higjienën e duarve [|] Ana Group/
        );
      assert.ok(
        html.includes('"@type":"Product"') &&
          html.includes('id="product-detail-body"'),
        path
      );
      assert.match(
        html,
        /href="mailto:Anagroupks71@gmail[.]com[?]subject=/,
        path
      );
      assert.ok(html.includes('href="/products/?kategori='), path);
      const imageTag = Array.from(
        html.matchAll(/<img[^>]+>/g),
        match => match[0]
      ).find(tag => tag.includes('object-contain'));
      const image = imageTag?.match(/src="([^"]+)"/)?.[1];
      assert.ok(image, path);
      assert.ok(
        image.endsWith('.webp') && image.includes(catalogueImages.get(path)),
        path
      );
      await request(image);
      assert.ok(
        social?.includes(catalogueImages.get(path)),
        'Product Open Graph image: ' + path
      );
      assert.match(html, /content="image\/jpeg" property="og:image:type"/);
      const preview = await request(new URL(social).pathname);
      assert.equal(preview.headers.get('content-type'), 'image/jpeg');
    }
    if (path === '/contact/') {
      const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
      assertContactDetails(main, 'Contact page');
    }
    console.log(`OK ${path}`);
  }

  for (const path of [
    '/fr/',
    '/services/',
    '/welcome-to-docs/',
    '/blog/',
    '/insights/insight-1/',
    '/products/item-a765/',
    '/products/item-b203/',
    '/products/item-f303/',
    '/products/item-t845/',
  ]) {
    const fallback = await (await request(path, 404)).text();
    assert.match(fallback, /Faqja nuk u gjet/);
    assert.match(fallback, /name="robots" content="noindex"/);
  }

  const sitemap = await (await request('/sitemap-index.xml')).text();
  const entries = [];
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

  const verificationFile = 'google647c8d2ba086f4a0.html';
  const verification = await request('/' + verificationFile);
  assert.deepEqual(
    Buffer.from(await verification.arrayBuffer()),
    await readFile(new URL('../public/' + verificationFile, import.meta.url)),
    'The Google verification file is served byte for byte'
  );
  const files = (
    await Array.fromAsync(glob('**/*.html', { cwd: DIST }))
  ).filter(file => file !== verificationFile);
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
