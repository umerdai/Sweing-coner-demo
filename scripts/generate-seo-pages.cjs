const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const indexPath = path.join(dist, 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error('Build output not found. Run `npm run build` first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');

const pages = [
  {
    path: 'origin',
    title: 'Origin - The Sewing Corner | Heritage Tailoring in UAE',
    description: 'Discover the origins of The Sewing Corner — a family-run tailoring atelier delivering bespoke fits and traditional craftsmanship across UAE.',
    image: '/images/seo/origin.jpg'
  },
  {
    path: 'tailornearme',
    title: 'Tailor Near Me - The Sewing Corner | Find Your Local Tailor',
    description: 'Locate The Sewing Corner branches near you in Dubai, Abu Dhabi and the UAE. Professional alterations, custom tailoring and consultations by experienced tailors.',
    image: '/images/seo/near-me.jpg'
  },
  {
    path: 'tailorshopnearme',
    title: 'Tailor Shop Near Me - The Sewing Corner | Convenient Tailor Shops',
    description: 'Visit our tailor shops across the UAE for quick alterations, fittings and bespoke orders. High-quality work with fast turnaround.',
    image: '/images/seo/shop-near-me.jpg'
  },
  {
    path: 'branchcontacts',
    title: 'Branch Contacts - The Sewing Corner | Contact Our Branches',
    description: 'Contact numbers, addresses and opening hours for all The Sewing Corner branches in the UAE. Call to book an appointment today.',
    image: '/images/seo/contacts.jpg'
  },
  {
    path: 'clothingalterations',
    title: 'Clothing Alterations - The Sewing Corner | Expert Alteration Services',
    description: 'Professional clothing alterations including hemming, resizing, restyling and repairs. Fast, precise and tailored to your needs.',
    image: '/images/seo/alterations.jpg'
  },
  {
    path: 'tailoringservices',
    title: 'Tailoring Services - The Sewing Corner | Bespoke & Custom Tailoring',
    description: 'Explore our tailoring services: bespoke suits, bridal wear, alterations and soft furnishings. Crafted by experienced tailors in the UAE.',
    image: '/images/seo/tailoring-services.jpg'
  }
];

pages.forEach(p => {
  const outDir = path.join(dist, p.path);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  let html = baseHtml;
  html = html.replace(/<title>.*<\/title>/i, `<title>${p.title}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/?>/i, `<meta name=\"description\" content=\"${p.description}\" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/i, `<meta property=\"og:title\" content=\"${p.title}\" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/i, `<meta property=\"og:description\" content=\"${p.description}\" />`);
  html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/i, `<meta property=\"og:image\" content=\"${p.image}\" />`);

  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  console.log('Wrote:', path.join(p.path, 'index.html'));
});

console.log('Prerender complete.');
