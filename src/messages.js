const en = {
  cta: 'Monitor this 24/7 and get alerts when something breaks → https://radarward.com',
  columns: { check: 'Check', status: 'Status', detail: 'Detail' },
  statuses: { pass: 'PASS', warn: 'WARN', fail: 'FAIL', info: 'INFO' },
  score: 'Score',
  counts: (c) => `${c.pass} passed, ${c.warn} warning${c.warn === 1 ? '' : 's'}, ${c.fail} failed, ${c.info} info`,
  titles: {
    ssl: 'SSL certificate',
    'https-redirect': 'HTTP to HTTPS redirect',
    hsts: 'Strict-Transport-Security',
    csp: 'Content-Security-Policy',
    'x-frame-options': 'X-Frame-Options',
    'x-content-type-options': 'X-Content-Type-Options',
    'referrer-policy': 'Referrer-Policy',
    'permissions-policy': 'Permissions-Policy',
    indexing: 'Indexing (noindex)',
    robots: 'robots.txt',
    sitemap: 'Sitemap',
    'ai-crawlers': 'AI crawler access',
    'llms-txt': 'llms.txt',
    'response-time': 'Response time',
  },
  details: {
    'ssl.ok': (p) => `Valid and trusted, expires on ${p.date} (${p.days} days left)${p.issuer ? `, issued by ${p.issuer}` : ''}.`,
    'ssl.soon': (p) => `Expires soon: ${p.date} (${p.days} days left). Make sure it is renewed.`,
    'ssl.expired': (p) => `The certificate of ${p.host} expired on ${p.date}. Browsers show a security warning.`,
    'ssl.notYet': (p) => `The certificate of ${p.host} is not valid yet.`,
    'ssl.name': (p) => `The certificate does not cover ${p.host}. Browsers show a security warning.`,
    'ssl.untrusted': (p) => `The certificate of ${p.host} is not trusted (${p.code}).`,
    'ssl.none': (p) => `The site does not work over HTTPS${p.code ? ` (${p.code})` : ''}.`,
    'ssl.error': (p) => `The certificate of ${p.host} could not be read (${p.code}).`,
    'redirect.ok': (p) => `Redirects to ${p.url} (HTTP ${p.status}).`,
    'redirect.none': (p) => `http:// does not redirect to https:// (HTTP ${p.status}).`,
    'redirect.downgrade': (p) => `HTTPS redirects back to an insecure address: ${p.url}`,
    'redirect.closed': (p) => `No answer over plain HTTP (${p.code}), so there is nothing to redirect.`,
    'redirect.port': () => 'Not checked for an address with a custom port.',
    'header.missing': () => 'The header is missing.',
    'header.present': () => 'The header is set.',
    'header.value': (p) => `Set to ${p.value}.`,
    'header.invalid': (p) => `The value is not valid: ${p.value}`,
    'hsts.ok': (p) => `Set for ${p.days} days.`,
    'hsts.short': (p) => `Set for only ${p.days} days; at least 180 days is recommended.`,
    'hsts.off': () => 'The header has no usable max-age, so it has no effect.',
    'hsts.missing': () => 'The header is missing. Browsers may still try the insecure address first.',
    'hsts.noHttps': () => 'Has no effect because the page is not served over HTTPS.',
    'csp.ok': () => 'A policy is set (its rules are not graded).',
    'csp.meta': () => 'A policy is set with a meta tag (its rules are not graded).',
    'csp.reportOnly': () => 'The policy is report-only, so it blocks nothing.',
    'xfo.csp': () => 'Covered by CSP frame-ancestors.',
    'xfo.missing': () => 'Missing, and there is no CSP frame-ancestors. Other sites can embed the page in a frame.',
    'referrer.unsafe': () => 'unsafe-url sends the full address to other sites.',
    'index.ok': () => 'No noindex found; search engines may index the page.',
    'index.noindex': (p) => `noindex found in ${p.sources}. Search engines will not list this page.`,
    'index.other': (p) => `noindex found only for: ${p.agents}.`,
    'index.denied': (p) => `The page answered HTTP ${p.status}. It may be blocking automated tools, so other results may not match what visitors see.`,
    'index.httpError': (p) => `The page answered HTTP ${p.status}. Pages with errors are not indexed.`,
    'robots.ok': () => 'Found; search engines may crawl the page.',
    'robots.missing': (p) => `Not found (HTTP ${p.status}). Crawlers assume everything is allowed.`,
    'robots.html': () => 'The address returns an HTML page instead of a robots.txt file.',
    'robots.error': (p) => `Could not be read${p.status ? ` (HTTP ${p.status})` : ''}. Search engines may pause crawling.`,
    'robots.all': (p) => `Blocks all crawlers, including Googlebot, from ${p.path}`,
    'robots.engines': (p) => `Blocks ${p.bots} from ${p.path}`,
    'robots.others': (p) => `Googlebot and Bingbot are allowed; other crawlers are blocked from ${p.path}`,
    'sitemap.ok': (p) => `Declared in robots.txt and readable: ${p.url}${p.count > 1 ? ` (${p.count} in total)` : ''}`,
    'sitemap.undeclared': (p) => `Found at ${p.path}. Adding it to robots.txt helps crawlers find it.`,
    'sitemap.broken': (p) => `Declared in robots.txt but is not a readable sitemap${p.status ? ` (HTTP ${p.status})` : ''}: ${p.url}`,
    'sitemap.external': (p) => `Declared on another host, not fetched: ${p.url}`,
    'sitemap.missing': () => 'Not declared in robots.txt and not found at /sitemap.xml.',
    'ai.ok': (p) => `All ${p.total} checked AI crawlers are allowed by robots.txt.`,
    'ai.all': (p) => `All ${p.total} checked AI crawlers are blocked by robots.txt.`,
    'ai.some': (p) => `${p.allowed} of ${p.total} allowed. Blocked: ${p.bots}`,
    'ai.training': (p) => `${p.allowed} of ${p.total} allowed. Only training crawlers are blocked, often on purpose: ${p.bots}`,
    'ai.unknown': () => 'Unknown because robots.txt could not be read.',
    'llms.ok': () => 'Found.',
    'llms.missing': () => 'Not found. The file is optional.',
    'llms.html': () => '/llms.txt returns an HTML page instead of a text file.',
    'llms.empty': () => '/llms.txt is empty.',
    'time.ok': (p) => `The server answered in ${p.ms} ms.`,
    'time.slow': (p) => `The server answered in ${p.ms} ms; under 2000 ms is expected.`,
  },
  errors: {
    invalid_domain: (p) => `"${p.input}" is not a valid domain or http(s) address.`,
    dns_not_found: (p) => `The domain ${p.host} was not found. Check the spelling.`,
    timeout: (p) => `${p.host} did not answer within ${p.ms} ms.`,
    too_many_redirects: (p) => `${p.host} redirects too many times.`,
    unreachable: (p) => `${p.host} could not be reached (${p.code}).`,
    internal: (p) => `Unexpected error: ${p.message}`,
  },
  error: 'Error',
  usage: {
    unknown: (o) => `Unknown option: ${o}`,
    value: (o, allowed) => `${o} expects ${allowed}.`,
    one: () => 'Give exactly one website address.',
    hint: 'Run radarward-check --help for usage.',
  },
  positive: 'a number of milliseconds between 1 and 600000',
  help: `radarward-check: one-time check of a website's HTTPS, security headers,
robots.txt, sitemap, llms.txt, AI crawler access and indexing.

Usage:
  radarward-check <domain or URL> [options]

Options:
  --json              Print the result as JSON
  --lang <en|tr>      Output language (default: en)
  --fail-on <level>   Exit with 1 on at least one FAIL (fail),
                      or on at least one WARN or FAIL (warn)
  --timeout <ms>      Time limit per request (default: 10000)
  --no-color          Turn colors off (NO_COLOR works too)
  -h, --help          Show this help
  -v, --version       Show the version

Exit codes:
  0  The check ran
  1  --fail-on condition was met
  2  Wrong usage, or the site could not be checked

Example:
  radarward-check example.com --fail-on fail
`,
};

const tr = {
  cta: 'Bunu 7/24 izleyin, bir şey bozulunca haber alın → https://radarward.com',
  columns: { check: 'Kontrol', status: 'Durum', detail: 'Ayrıntı' },
  statuses: { pass: 'TAMAM', warn: 'UYARI', fail: 'HATA', info: 'BİLGİ' },
  score: 'Puan',
  counts: (c) => `${c.pass} tamam, ${c.warn} uyarı, ${c.fail} hata, ${c.info} bilgi`,
  titles: {
    ...en.titles,
    ssl: 'SSL sertifikası',
    'https-redirect': 'HTTPS yönlendirmesi',
    indexing: 'Dizine eklenme (noindex)',
    sitemap: 'Site haritası',
    'ai-crawlers': 'Yapay zekâ botları',
    'response-time': 'Yanıt süresi',
  },
  details: {
    'ssl.ok': (p) => `Geçerli ve güvenilir. Bitiş tarihi ${p.date} (${p.days} gün kaldı)${p.issuer ? `, veren kurum: ${p.issuer}` : ''}.`,
    'ssl.soon': (p) => `Süresi yakında doluyor: ${p.date} (${p.days} gün kaldı). Yenilendiğinden emin olun.`,
    'ssl.expired': (p) => `${p.host} sertifikasının süresi ${p.date} tarihinde doldu. Tarayıcılar güvenlik uyarısı gösterir.`,
    'ssl.notYet': (p) => `${p.host} sertifikası henüz geçerli değil.`,
    'ssl.name': (p) => `Sertifika ${p.host} adresini kapsamıyor. Tarayıcılar güvenlik uyarısı gösterir.`,
    'ssl.untrusted': (p) => `${p.host} sertifikası güvenilir değil (${p.code}).`,
    'ssl.none': (p) => `Site HTTPS ile açılmıyor${p.code ? ` (${p.code})` : ''}.`,
    'ssl.error': (p) => `${p.host} sertifikası okunamadı (${p.code}).`,
    'redirect.ok': (p) => `${p.url} adresine yönlendiriyor (HTTP ${p.status}).`,
    'redirect.none': (p) => `http:// adresi https:// adresine yönlendirmiyor (HTTP ${p.status}).`,
    'redirect.downgrade': (p) => `HTTPS adresi güvensiz bir adrese geri yönlendiriyor: ${p.url}`,
    'redirect.closed': (p) => `Düz HTTP yanıt vermiyor (${p.code}); yönlendirilecek bir şey yok.`,
    'redirect.port': () => 'Özel port içeren adreslerde kontrol edilmez.',
    'header.missing': () => 'Başlık yok.',
    'header.present': () => 'Başlık ayarlı.',
    'header.value': (p) => `Ayarlı: ${p.value}`,
    'header.invalid': (p) => `Değer geçerli değil: ${p.value}`,
    'hsts.ok': (p) => `${p.days} gün için ayarlı.`,
    'hsts.short': (p) => `Yalnızca ${p.days} gün için ayarlı; en az 180 gün önerilir.`,
    'hsts.off': () => 'Başlıkta geçerli bir max-age yok, bu yüzden etkisiz.',
    'hsts.missing': () => 'Başlık yok. Tarayıcılar önce güvensiz adresi deneyebilir.',
    'hsts.noHttps': () => 'Sayfa HTTPS ile sunulmadığı için etkisi olmaz.',
    'csp.ok': () => 'Bir politika ayarlı (kuralları puanlanmaz).',
    'csp.meta': () => 'Meta etiketiyle bir politika ayarlı (kuralları puanlanmaz).',
    'csp.reportOnly': () => 'Politika yalnızca raporluyor, hiçbir şeyi engellemiyor.',
    'xfo.csp': () => 'CSP frame-ancestors bu korumayı sağlıyor.',
    'xfo.missing': () => 'Başlık da CSP frame-ancestors da yok. Başka siteler sayfayı çerçeve içinde gösterebilir.',
    'referrer.unsafe': () => 'unsafe-url, tam adresi başka sitelere gönderir.',
    'index.ok': () => 'noindex yok; arama motorları sayfayı dizine ekleyebilir.',
    'index.noindex': (p) => `noindex bulundu: ${p.sources}. Arama motorları bu sayfayı listelemez.`,
    'index.other': (p) => `noindex yalnızca şu botlar için var: ${p.agents}.`,
    'index.denied': (p) => `Sayfa HTTP ${p.status} döndürdü. Otomatik araçları engelliyor olabilir; diğer sonuçlar ziyaretçilerin gördüğünden farklı olabilir.`,
    'index.httpError': (p) => `Sayfa HTTP ${p.status} döndürdü. Hata veren sayfalar dizine eklenmez.`,
    'robots.ok': () => 'Var; arama motorları sayfayı tarayabilir.',
    'robots.missing': (p) => `Bulunamadı (HTTP ${p.status}). Botlar her şeye izin verildiğini varsayar.`,
    'robots.html': () => 'Adres, robots.txt dosyası yerine bir HTML sayfası döndürüyor.',
    'robots.error': (p) => `Okunamadı${p.status ? ` (HTTP ${p.status})` : ''}. Arama motorları taramayı durdurabilir.`,
    'robots.all': (p) => `Googlebot dahil bütün botlar şu adreste engelli: ${p.path}`,
    'robots.engines': (p) => `${p.bots} şu adreste engelli: ${p.path}`,
    'robots.others': (p) => `Googlebot ve Bingbot izinli; diğer botlar şu adreste engelli: ${p.path}`,
    'sitemap.ok': (p) => `robots.txt içinde bildirilmiş ve okunabiliyor: ${p.url}${p.count > 1 ? ` (toplam ${p.count})` : ''}`,
    'sitemap.undeclared': (p) => `${p.path} adresinde bulundu. robots.txt dosyasına eklemek botların bulmasını kolaylaştırır.`,
    'sitemap.broken': (p) => `robots.txt içinde bildirilmiş ama okunabilir bir site haritası değil${p.status ? ` (HTTP ${p.status})` : ''}: ${p.url}`,
    'sitemap.external': (p) => `Başka bir sunucuda bildirilmiş, indirilmedi: ${p.url}`,
    'sitemap.missing': () => 'robots.txt içinde bildirilmemiş, /sitemap.xml adresinde de yok.',
    'ai.ok': (p) => `Kontrol edilen ${p.total} yapay zekâ botunun tamamına robots.txt izin veriyor.`,
    'ai.all': (p) => `Kontrol edilen ${p.total} yapay zekâ botunun tamamını robots.txt engelliyor.`,
    'ai.some': (p) => `${p.total} bottan ${p.allowed} tanesi izinli. Engelli: ${p.bots}`,
    'ai.training': (p) => `${p.total} bottan ${p.allowed} tanesi izinli. Yalnızca eğitim botları engelli, bu çoğu zaman bilinçli bir tercihtir: ${p.bots}`,
    'ai.unknown': () => 'robots.txt okunamadığı için bilinmiyor.',
    'llms.ok': () => 'Var.',
    'llms.missing': () => 'Bulunamadı. Bu dosya isteğe bağlıdır.',
    'llms.html': () => '/llms.txt, metin dosyası yerine bir HTML sayfası döndürüyor.',
    'llms.empty': () => '/llms.txt boş.',
    'time.ok': (p) => `Sunucu ${p.ms} ms içinde yanıt verdi.`,
    'time.slow': (p) => `Sunucu ${p.ms} ms içinde yanıt verdi; 2000 ms altı beklenir.`,
  },
  errors: {
    invalid_domain: (p) => `"${p.input}" geçerli bir alan adı ya da http(s) adresi değil.`,
    dns_not_found: (p) => `${p.host} alan adı bulunamadı. Yazımını kontrol edin.`,
    timeout: (p) => `${p.host} ${p.ms} ms içinde yanıt vermedi.`,
    too_many_redirects: (p) => `${p.host} çok fazla yönlendirme yapıyor.`,
    unreachable: (p) => `${p.host} adresine ulaşılamadı (${p.code}).`,
    internal: (p) => `Beklenmeyen hata: ${p.message}`,
  },
  error: 'Hata',
  usage: {
    unknown: (o) => `Bilinmeyen seçenek: ${o}`,
    value: (o, allowed) => `${o} için beklenen değer: ${allowed}.`,
    one: () => 'Tek bir site adresi verin.',
    hint: 'Kullanım için: radarward-check --help --lang tr',
  },
  positive: '1 ile 600000 arasında milisaniye',
  help: `radarward-check: bir sitenin HTTPS, güvenlik başlıkları, robots.txt, site haritası,
llms.txt, yapay zekâ botu erişimi ve dizine eklenme durumunu bir kez kontrol eder.

Kullanım:
  radarward-check <alan adı veya URL> [seçenekler]

Seçenekler:
  --json              Sonucu JSON olarak yazdırır
  --lang <en|tr>      Çıktı dili (varsayılan: en)
  --fail-on <düzey>   En az bir HATA varsa (fail) ya da en az bir
                      UYARI veya HATA varsa (warn) 1 koduyla çıkar
  --timeout <ms>      İstek başına süre sınırı (varsayılan: 10000)
  --no-color          Renkleri kapatır (NO_COLOR da çalışır)
  -h, --help          Bu yardımı gösterir
  -v, --version       Sürümü gösterir

Çıkış kodları:
  0  Kontrol çalıştı
  1  --fail-on koşulu gerçekleşti
  2  Hatalı kullanım ya da site kontrol edilemedi

Örnek:
  radarward-check example.com --lang tr --fail-on fail
`,
};

export const LANGUAGES = { en, tr };
export const translate = (lang) => LANGUAGES[lang] ?? en;
