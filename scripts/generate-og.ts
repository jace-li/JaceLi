import { readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { projects, site } from '../src/data/site'

const avatar = await sharp(await readFile('assets/brand/jace-li.png'))
  .resize(460, 460, { fit: 'contain' })
  .png({ compressionLevel: 9 })
  .toBuffer()
const image = `data:image/png;base64,${avatar.toString('base64')}`
const domain = new URL(site.url).hostname
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <title>${escapeXml(site.name)} · ${escapeXml(domain)}</title>
  <desc>Software, design, and a little curiosity. Personal website of Jace Li.</desc>
  <rect width="1200" height="630" fill="#faf9f6" />
  <text x="104" y="84" fill="#282b25" font-family="Arial, sans-serif" font-size="24" font-weight="600" letter-spacing="-0.6">${escapeXml(domain)}</text>
  <text x="1096" y="83" fill="#71756a" font-family="Arial, sans-serif" font-size="11" letter-spacing="2" text-anchor="end">WORK &amp; NOTES</text>
  <path d="M104 112H1096" stroke="#e4e3db" />
  <image x="697" y="100" width="460" height="460" href="${image}" />
  <text x="104" y="214" fill="#71756a" font-family="Arial, sans-serif" font-size="12" letter-spacing="2">A PERSONAL SPACE</text>
  <text x="99" y="316" fill="#282b25" font-family="Georgia, 'Times New Roman', serif" font-size="88" letter-spacing="-2">${escapeXml(site.name)}<tspan fill="#a74e32">.</tspan></text>
  <text x="105" y="375" fill="#62665d" font-family="Arial, sans-serif" font-size="23">${escapeXml(site.tagline)}</text>
  <path d="M104 446H630" stroke="#e4e3db" />
  <text x="104" y="484" fill="#71756a" font-family="Arial, sans-serif" font-size="11" letter-spacing="1.4">TEAM</text>
  <text x="104" y="520" fill="#282b25" font-family="Arial, sans-serif" font-size="19">${escapeXml(site.team.name)}</text>
  <text x="348" y="484" fill="#71756a" font-family="Arial, sans-serif" font-size="11" letter-spacing="1.4">BUILDING</text>
  <text x="348" y="520" fill="#282b25" font-family="Arial, sans-serif" font-size="19">${escapeXml(projects[0].name)}</text>
  <path d="M104 570H1096" stroke="#e4e3db" />
  <text x="104" y="600" fill="#71756a" font-family="Arial, sans-serif" font-size="12">Projects, notes, and things in between.</text>
  <text x="1096" y="600" fill="#71756a" font-family="Arial, sans-serif" font-size="12" text-anchor="end">${escapeXml(domain)}</text>
</svg>`

await writeFile('public/og.svg', svg)
await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile('public/og.png')
console.log('Generated public/og.svg and public/og.png (1200 × 630)')

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}
