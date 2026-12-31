// Tạo website tĩnh vào thư mục docs/ từ src/index.html.
// Mỗi phần và mỗi dự án có một đường dẫn riêng, đủ 2 ngôn ngữ, mỗi trang có tiêu đề, mô tả và ảnh chia sẻ riêng.
// Chạy: node build.js   (không cần cài thêm gói nào)
const fs = require('fs');
const path = require('path');

const CAU_HINH = JSON.parse(fs.readFileSync(path.join(__dirname, 'site.config.json'), 'utf8'));
const SITE = (CAU_HINH.site_url || '').replace(/\/$/, '');      // ví dụ https://dungadsstrategy.vercel.app
const CHO_INDEX = !!CAU_HINH.cho_google_index;                 // false = thêm noindex
const BASE_404 = (CAU_HINH.base_path || '/').replace(/\/?$/, '/'); // GitHub Pages dạng tên-repo thì đặt "/ten-repo/"
const RA = path.join(__dirname, 'docs');
const TEN = 'Dũng Digital';

/* ---------- Tiêu đề và mô tả của từng trang (sửa ở đây) ---------- */
// Slug lấy từ src/index.html (SLUG_MUC, SLUG_DA) để chỉ phải sửa một chỗ
const MAU = fs.readFileSync(path.join(__dirname, 'src/index.html'), 'utf8');
const layHang = ten => { const m = MAU.match(new RegExp('const ' + ten + ' = (\\{.*\\});')); if (!m) throw new Error('Không tìm thấy ' + ten + ' trong src/index.html'); return Function('return ' + m[1])(); };
const MUC = Object.assign({'': {vi: '', en: ''}}, layHang('SLUG_MUC'));
const DU_AN = layHang('SLUG_DA');

const META = {
  vi: {
    '': ['Đào Mạnh Dũng · Digital & Performance Marketing tại TP.HCM', 'Dũng giúp doanh nghiệp dịch vụ biết kênh quảng cáo nào mang về khách, bằng cách đối chiếu số quảng cáo với lượt đăng ký, lịch hẹn, đơn đặt phòng.'],
    toi: ['Giới thiệu · Dũng Digital', 'Đào Mạnh Dũng làm Digital & Performance Marketing: quảng cáo Meta, Google, SEO, GEO, tracking và dữ liệu. Hiện làm tại Silverland Hospitality và nhận dự án freelance.'],
    'dich-vu': ['Gói dịch vụ · Dũng Digital', 'Phí Meta Ads, Google Ads từ 2,5 triệu mỗi kênh một tháng. SEO và GEO, chăm sóc fanpage và website báo giá theo phạm vi. Phân tích dữ liệu, dashboard, website bán hàng và nội dung thương hiệu theo dự án.'],
    'du-an': ['Dự án · Dũng Digital', 'Silverland Hotels, KBIT, KLA Center, CORA, Human: việc đã làm và kết quả đo được.'],
    'cach-lam': ['Cách làm việc · Dũng Digital', '4 bước trong 30 ngày đầu: tìm chỗ đang mất khách, biết khách đến từ đâu, thử và giữ cái ra khách, báo cáo rồi mới tính tăng tiền.'],
    'lien-he': ['Liên hệ · Dũng Digital', 'Gửi thương hiệu và kênh đang chạy, Dũng trả lời trong 24 giờ kèm nhận xét miễn phí.'],
    human: ['Human · K-Beauty Expo 2026 · Dũng Digital', '284.170 người tiếp cận trong 3 ngày hội chợ, với 4,9 triệu đồng chi phí quảng cáo.'],
    kbit: ['KBIT · K-Beauty MEETS 2026 · Dũng Digital', 'Đợt 1, cùng 25,56 triệu đồng: Meta ghi nhận 128 lượt đăng ký, danh sách đối chiếu có 471. Tổng 1.274 lượt đăng ký từ quảng cáo qua 4 đợt.'],
    kla: ['KLA Center · Phòng khám thẩm mỹ · Dũng Digital', 'Tháng 9/2026, Pico + Meso thu 25,92 triệu đồng từ 10,54 triệu đồng quảng cáo, còn triệt lông thu 2,16 triệu đồng từ 8,38 triệu đồng.'],
    cora: ['CORA · Phòng khám thẩm mỹ · Dũng Digital', '51 tin nhắn, gần như không có khách đến khám. Thông điệp được đổi thế nào, và kế hoạch 30 ngày đề xuất cho cắt mí.'],
    silverland: ['Silverland Hotels · Dũng Digital', 'Phát hiện Google Ads tính một lượt đặt phòng hai lần, đối chiếu theo từng mã đặt phòng. Doanh thu web 3 khách sạn tháng 1 đến 10/2026 tăng 35,1% so với cùng kỳ.']
  },
  en: {
    '': ['Đào Mạnh Dũng · Digital & Performance Marketing in HCMC', 'Dũng helps service businesses see which ads lead to bookings and sales, by matching ad numbers against real sign-ups, appointments and bookings.'],
    toi: ['About · Dũng Digital', 'Đào Mạnh Dũng works in digital and performance marketing: Meta and Google Ads, SEO, GEO, tracking and data. Currently at Silverland Hospitality, with freelance projects on the side.'],
    'dich-vu': ['Service plans · Dũng Digital', 'Meta Ads and Google Ads fees from VND 2.5M per channel a month. SEO and GEO, and page and site care, quoted by scope. Data analysis and dashboards, sales websites and brand content as projects.'],
    'du-an': ['Projects · Dũng Digital', 'Silverland Hotels, KBIT, KLA Center, CORA, Human: the work and the measured results.'],
    'cach-lam': ['Process · Dũng Digital', '4 steps in the first 30 days: find where you lose customers, know where customers come from, test and keep what brings customers, report, then decide on budget.'],
    'lien-he': ['Contact · Dũng Digital', 'Send your brand and the channels you run. Dũng replies within 24 hours with free first feedback.'],
    human: ['Human · K-Beauty Expo 2026 · Dũng Digital', '284,170 people reached over a 3-day trade show, on VND 4.9 million in ad spend.'],
    kbit: ['KBIT · K-Beauty MEETS 2026 · Dũng Digital', 'Flight 1, same VND 25.56M: Meta recorded 128 sign-ups, the matched list had 471. 1,274 sign-ups from ads across 4 flights.'],
    kla: ['KLA Center · Aesthetic clinic · Dũng Digital', 'Sep 2026: Pico + Meso brought in VND 25.92M from VND 10.54M in ads, while hair removal brought in VND 2.16M from VND 8.38M.'],
    cora: ['CORA · Aesthetic clinic · Dũng Digital', '51 messages, almost no clinic visits. How the message changed, and the proposed 30-day plan for eyelid surgery.'],
    silverland: ['Silverland Hotels · Dũng Digital', 'Found Google Ads counting each booking twice and matched results by booking number. Web booking revenue at the 3 hotels up 35.1% in Jan to Oct 2026.']
  }
};

/* ---------- danh sách trang ---------- */
const TRANG = [];
for (const lang of ['vi', 'en']) {
  for (const muc of Object.keys(MUC)) TRANG.push({lang, key: muc, route: muc, duong: (lang === 'en' ? 'en/' : '') + (MUC[muc][lang] ? MUC[muc][lang] + '/' : '')});
  for (const id of Object.keys(DU_AN)) TRANG.push({lang, key: id, route: 'p:' + id, duong: (lang === 'en' ? 'en/' : '') + MUC['du-an'][lang] + '/' + DU_AN[id] + '/'});
}
const ban_kia = t => TRANG.find(x => x.lang !== t.lang && x.route === t.route);
const tuyet_doi = duong => SITE ? `${SITE}/${duong}` : null;
const thoat = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function metaCho(t, root) {
  const [tieuDe, moTa] = META[t.lang][t.key];
  const og = fs.existsSync(path.join(__dirname, 'assets/og', `${t.lang}-${t.key}.png`)) ? `${t.lang}-${t.key}.png` : `${t.lang}-home.png`;
  const anh = SITE ? `${SITE}/assets/og/${og}` : `${root}assets/og/${og}`;
  const kia = ban_kia(t);
  const dong = [
    `<title>${thoat(tieuDe)}</title>`,
    `<meta name="description" content="${thoat(moTa)}">`,
    CHO_INDEX ? '' : '<meta name="robots" content="noindex">',
    SITE ? `<link rel="canonical" href="${tuyet_doi(t.duong)}">` : '',
    SITE ? `<link rel="alternate" hreflang="${t.lang}" href="${tuyet_doi(t.duong)}">` : '',
    SITE ? `<link rel="alternate" hreflang="${kia.lang}" href="${tuyet_doi(kia.duong)}">` : '',
    SITE ? `<link rel="alternate" hreflang="x-default" href="${tuyet_doi(t.lang === 'vi' ? t.duong : kia.duong)}">` : '',
    `<meta property="og:type" content="${t.route.startsWith('p:') ? 'article' : 'website'}">`,
    `<meta property="og:site_name" content="${TEN}">`,
    `<meta property="og:locale" content="${t.lang === 'vi' ? 'vi_VN' : 'en_US'}">`,
    `<meta property="og:title" content="${thoat(tieuDe)}">`,
    `<meta property="og:description" content="${thoat(moTa)}">`,
    SITE ? `<meta property="og:url" content="${tuyet_doi(t.duong)}">` : '',
    `<meta property="og:image" content="${anh}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">`,
    `<link rel="icon" href="${root}assets/favicon-32.png" sizes="32x32" type="image/png">`,
    `<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">`,
    SITE ? `<script type="application/ld+json">${JSON.stringify({'@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Dũng Digital', url: SITE + '/', image: `${SITE}/assets/og/${t.lang}-home.png`, email: 'dungdm.mkt@outlook.com', telephone: '+84961618862', areaServed: t.lang === 'vi' ? 'TP.HCM, Việt Nam' : 'Ho Chi Minh City, Vietnam', founder: {'@type': 'Person', name: 'Đào Mạnh Dũng', jobTitle: 'Digital & Performance Marketer', knowsAbout: ['Performance marketing', 'Meta Ads', 'Google Ads', 'SEO', 'GEO', 'Marketing analytics'], sameAs: ['https://www.linkedin.com/in/manhdungdigital/', 'https://www.facebook.com/michael.jung03']}, sameAs: ['https://www.linkedin.com/in/manhdungdigital/'], knowsLanguage: ['vi', 'en']})}</script>` : ''
  ].filter(Boolean);
  return dong.join('\n');
}

function dung(mau, t, root) {
  let h = mau.replace(/<!-- META:START -->[\s\S]*?<!-- META:END -->/, metaCho(t, root));
  h = h.replace('<html lang="vi">', `<html lang="${t.lang}" data-lang="${t.lang}" data-root="${root}" data-route="${t.route}">`);
  h = h.split('{{ROOT}}').join(root);
  // mỗi trang con có 1 thẻ h1 hiển thị: đổi tiêu đề mục của trang đó từ h2 sang h1
  const H1 = {toi: 'h-toi', 'dich-vu': 'h-dv', 'du-an': 'h-da', 'cach-lam': 'h-cl', 'lien-he': 'h-lh'};
  const idH1 = t.route.startsWith('p:') ? 'h-da' : H1[t.route];
  if (idH1) h = h.replace(new RegExp(`<h2 id="${idH1}"([^>]*)>([\\s\\S]*?)</h2>`), `<h1 id="${idH1}"$1>$2</h1>`);
  return h;
}

/* ---------- chạy ---------- */
const mau = MAU;
if (!mau.includes('<html lang="vi">') || !mau.includes('<!-- META:START -->')) throw new Error('src/index.html thiếu thẻ <html lang="vi"> hoặc khối META');
fs.rmSync(RA, {recursive: true, force: true});
fs.mkdirSync(RA, {recursive: true});
fs.cpSync(path.join(__dirname, 'assets'), path.join(RA, 'assets'), {recursive: true});

for (const t of TRANG) {
  const sau = t.duong.split('/').filter(Boolean).length;
  const root = sau ? '../'.repeat(sau) : './';
  const thuMuc = path.join(RA, t.duong);
  fs.mkdirSync(thuMuc, {recursive: true});
  fs.writeFileSync(path.join(thuMuc, 'index.html'), dung(mau, t, root));
}
// trang 404: trang riêng, gọn, song ngữ. Dùng đường dẫn gốc tuyệt đối vì có thể mở ở bất kỳ độ sâu nào
const TRANG_404 = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Không tìm thấy trang · Page not found · ${TEN}</title>
<meta name="theme-color" content="#0E1116">
<link rel="icon" href="${BASE_404}assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${BASE_404}assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${BASE_404}assets/apple-touch-icon.png">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:32px 20px;background:#ECEEEA;color:#0E1116;font:400 19px/1.6 Georgia,serif;text-align:center}
main{width:100%;max-width:480px}
.ma{margin:0;font:700 72px/1 system-ui,sans-serif;color:#2E4BFF}
h1,h2{margin:12px 0 4px;font:700 28px/1.25 system-ui,sans-serif}
h2{margin-top:0;font-size:22px}
p{margin:0 0 16px}
a{display:inline-block;padding:12px 22px;border:1.6px solid #0E1116;border-radius:999px;color:#0E1116;font:500 16px/1.2 system-ui,sans-serif;text-decoration:none}
a:hover,a:focus-visible{background:#0E1116;color:#ECEEEA}
hr{margin:24px 0;border:0;border-top:1px solid rgba(14,17,22,.16)}
</style>
</head>
<body>
<main>
<p class="ma">404</p>
<h1>Không tìm thấy trang</h1>
<p>Đường link này không có hoặc đã đổi.</p>
<p><a href="${BASE_404}">Về trang chủ</a></p>
<hr>
<div lang="en">
<h2>Page not found</h2>
<p>This link does not exist or has changed.</p>
<p><a href="${BASE_404}en/" hreflang="en">Go to the home page</a></p>
</div>
</main>
</body>
</html>
`;
fs.writeFileSync(path.join(RA, '404.html'), TRANG_404);
// trình duyệt tự hỏi /favicon.ico ở gốc website
fs.copyFileSync(path.join(__dirname, 'assets/favicon.ico'), path.join(RA, 'favicon.ico'));
fs.writeFileSync(path.join(RA, '.nojekyll'), '');

// robots.txt và sitemap.xml
fs.writeFileSync(path.join(RA, 'robots.txt'), CHO_INDEX && SITE ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n` : 'User-agent: *\nAllow: /\n');
if (SITE) {
  const url = TRANG.map(t => { const k = ban_kia(t); return `  <url><loc>${tuyet_doi(t.duong)}</loc><xhtml:link rel="alternate" hreflang="${t.lang}" href="${tuyet_doi(t.duong)}"/><xhtml:link rel="alternate" hreflang="${k.lang}" href="${tuyet_doi(k.duong)}"/></url>`; }).join('\n');
  fs.writeFileSync(path.join(RA, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${url}\n</urlset>\n`);
}

console.log(`Đã tạo ${TRANG.length} trang vào docs/`);
TRANG.forEach(t => console.log('  /' + t.duong));
if (!SITE) console.log('Lưu ý: site.config.json chưa có site_url, ảnh chia sẻ trên Facebook và Zalo cần link đầy đủ mới hiện.');
if (!CHO_INDEX) console.log('Lưu ý: đang chặn Google index (cho_google_index = false).');
