// Writes <dist>/work/<id>/index.html for every work. A "#/work/<id>" address never reaches the
// server, so chats and social sites would show the same preview for every work without these pages.
const fs = require('fs');
const path = require('path');

const dist = process.argv[2] || 'dist';
const SITE = 'https://thekogit.github.io/historia-felis/';
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const data = html.match(/<script id="data-artworks" type="application\/json">([\s\S]*?)<\/script>/);
if (!data) throw new Error('index.html carries no artworks data');
const works = JSON.parse(data[1]);
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

for (const w of works) {
  if (!/^[\w-]+$/.test(w.id)) throw new Error('Unsafe id for a folder name: ' + w.id);
  const title = esc(w.title_eng || w.title);
  const text = esc(`${w.artist}, ${w.date_display}. ${w.description || ''}`.replace(/\s+/g, ' ').slice(0, 200).replace(/\s\S*$/, '…'));
  // Pictures that are only linked from their museum (hotlink) are never offered as our own preview.
  const local = /^assets\/img\//.test(w.thumb_url || '') && fs.existsSync(path.join(dist, w.thumb_url));
  const image = SITE + (local ? w.thumb_url : 'assets/share.jpg');
  const url = `${SITE}work/${w.id}/`;
  const dir = path.join(dist, 'work', w.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Historia Felis</title>
<meta name="description" content="${text}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Historia Felis">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${text}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('../../#/work/${w.id}');</script>
</head>
<body><p><a href="../../#/work/${w.id}">${title}</a></p></body>
</html>
`);
}
console.log(`${works.length} share pages written`);
