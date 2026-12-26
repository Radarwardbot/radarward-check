# radarward-check

[English](README.md) · **Türkçe**

[![CI](https://github.com/Radarwardbot/radarward-check/actions/workflows/ci.yml/badge.svg)](https://github.com/Radarwardbot/radarward-check/actions/workflows/ci.yml)
[![Lisans: MIT](https://img.shields.io/badge/lisans-MIT-blue.svg)](LICENSE)
[![Node.js 18+](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](package.json)

[Radarward](https://radarward.com)'ın ücretsiz, açık kaynaklı komut satırı aracı ve GitHub Action'ı. Bir siteyi bir kez kontrol eder: HTTPS ve SSL, güvenlik başlıkları, robots.txt, site haritası, llms.txt, yapay zekâ botlarının erişimi ve noindex. Üyelik, API anahtarı ve bağımlılık gerekmez.

```bash
npx github:Radarwardbot/radarward-check example.com --lang tr
```

npm 12 ve üzerinde `--allow-git=root` ekleyin ([Kullanım](#kullanım) bölümüne bakın).

## Örnek çıktı

26 Aralık 2026'da `example.com` için alınan gerçek çıktı:

```text
radarward-check  https://example.com/

Kontrol                    Durum    Ayrıntı
──────────────────────────────────────────────────────────────────────────────────────────────────
SSL sertifikası            ✔ TAMAM  Geçerli ve güvenilir. Bitiş tarihi 2027-02-22 (58 gün kaldı),
                                    veren kurum: SSL Corporation.
HTTPS yönlendirmesi        ✖ HATA   http:// adresi https:// adresine yönlendirmiyor (HTTP 200).
Strict-Transport-Security  ✖ HATA   Başlık yok. Tarayıcılar önce güvensiz adresi deneyebilir.
Content-Security-Policy    ▲ UYARI  Başlık yok.
X-Frame-Options            ▲ UYARI  Başlık da CSP frame-ancestors da yok. Başka siteler sayfayı
                                    çerçeve içinde gösterebilir.
X-Content-Type-Options     ▲ UYARI  Başlık yok.
Referrer-Policy            ▲ UYARI  Başlık yok.
Permissions-Policy         ▲ UYARI  Başlık yok.
Dizine eklenme (noindex)   ✔ TAMAM  noindex yok; arama motorları sayfayı dizine ekleyebilir.
robots.txt                 ▲ UYARI  Bulunamadı (HTTP 404). Botlar her şeye izin verildiğini
                                    varsayar.
Site haritası              ▲ UYARI  robots.txt içinde bildirilmemiş, /sitemap.xml adresinde de
                                    yok.
Yapay zekâ botları         ✔ TAMAM  Kontrol edilen 11 yapay zekâ botunun tamamına robots.txt izin
                                    veriyor.
llms.txt                   ● BİLGİ  Bulunamadı. Bu dosya isteğe bağlıdır.
Yanıt süresi               ✔ TAMAM  Sunucu 333 ms içinde yanıt verdi.
──────────────────────────────────────────────────────────────────────────────────────────────────
Puan: 65/100  (4 tamam, 7 uyarı, 2 hata, 1 bilgi)

Bunu 7/24 izleyin, bir şey bozulunca haber alın → https://radarward.com
```

## Kullanım

Node.js 18 veya üzeri ve Git gerekir. Önceden bir şey kurmanız gerekmez:

```bash
npx github:Radarwardbot/radarward-check example.com --lang tr
```

npm 12 ve üzeri, Git'ten gelen paketleri varsayılan olarak engeller ve `EALLOWGIT` hatasıyla durur. Yalnızca bu komut için izin verin:

```bash
npx --allow-git=root github:Radarwardbot/radarward-check example.com --lang tr
```

Diğer örnekler:

```bash
npx github:Radarwardbot/radarward-check https://example.com/sayfa --json
npx github:Radarwardbot/radarward-check example.com --lang en
npx github:Radarwardbot/radarward-check example.com --fail-on fail
```

Paket henüz npm'de değil. Orada yayımlanırsa kısa biçim olan `npx radarward-check example.com` da çalışır.

Repoyu klonlayarak da çalıştırabilirsiniz:

```bash
git clone https://github.com/Radarwardbot/radarward-check.git
node radarward-check/bin/radarward-check.js example.com --lang tr
```

### Seçenekler

| Seçenek | Anlamı | Varsayılan |
| --- | --- | --- |
| `--json` | Sonucu JSON olarak yazdırır | Tablo |
| `--lang <en\|tr>` | Çıktı dili | `en` |
| `--fail-on <fail\|warn>` | En az bir HATA varsa (`fail`) ya da en az bir UYARI veya HATA varsa (`warn`) 1 koduyla çıkar | Kapalı |
| `--timeout <ms>` | İstek başına süre sınırı | `10000` |
| `--no-color` | Renkleri kapatır. `NO_COLOR` değişkeni de çalışır | Terminalde renkli |
| `-h`, `--help` | Yardımı gösterir | |
| `-v`, `--version` | Sürümü gösterir | |

| Çıkış kodu | Anlamı |
| --- | --- |
| `0` | Kontrol çalıştı |
| `1` | `--fail-on` koşulu gerçekleşti |
| `2` | Hatalı kullanım ya da site kontrol edilemedi |

## Neleri kontrol eder?

| Kontrol | Puan | Sonuç |
| --- | --- | --- |
| SSL sertifikası | 20 | Süresi dolmuşsa, güvenilir değilse veya başka bir adrese aitse HATA; 30 günden az kaldıysa UYARI |
| HTTPS yönlendirmesi | 10 | `http://` adresi `https://` adresine gitmiyorsa HATA |
| Strict-Transport-Security | 6 | Yoksa veya kapalıysa HATA; 180 günden kısaysa UYARI |
| Content-Security-Policy | 6 | Yoksa veya yalnızca raporluyorsa UYARI. Kuralların kendisi puanlanmaz |
| X-Frame-Options | 5 | Yoksa veya geçersizse UYARI. CSP `frame-ancestors` eşdeğer sayılır |
| X-Content-Type-Options | 5 | `nosniff` değilse UYARI |
| Referrer-Policy | 3 | Yoksa, geçersizse veya `unsafe-url` ise UYARI |
| Permissions-Policy | 2 | Yoksa UYARI |
| Dizine eklenme | 15 | Robots meta etiketinde veya `X-Robots-Tag` başlığında `noindex` varsa ya da sayfa hata veriyorsa HATA |
| robots.txt | 8 | Googlebot veya Bingbot engelliyse HATA; dosya yoksa UYARI |
| Site haritası | 7 | Bulunamazsa ya da robots.txt içinde bildirilen harita okunamıyorsa UYARI |
| Yapay zekâ botları | 8 | Arama veya asistan botları engelliyse UYARI; yalnızca eğitim botları engelliyse BİLGİ |
| llms.txt | 3 | Dosya isteğe bağlı olduğu için yoksa BİLGİ; HTML sayfasıysa veya boşsa UYARI |
| Yanıt süresi | 2 | Sunucu 2 saniyeden geç yanıt verirse UYARI. Hiçbir zaman HATA olmaz |

Yapay zekâ botları: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, meta-externalagent, Bytespider ve CCBot. Kurallar [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309)'a göre eşleştirilir: botun kendi grubu `*` grubunun önüne geçer, en uzun kural kazanır, eşitlikte Allow kazanır.

Araç yalnızca yazdığınız siteye ve sitenin yönlendirdiği adreslere normal GET istekleri gönderir. Saldırı yapmaz, giriş yapmaz, hiçbir şeyi değiştirmez.

### Puan

TAMAM kontrolün bütün puanını, UYARI yarısını alır; HATA puan almaz. BİLGİ sonuçları hesaba katılmaz. Puan, alınan puanların oranıdır ve 0 ile 100 arasındadır.

Puan hızlı bir özettir, garanti değildir. `noindex` olan bir site aramada hiç görünmediği hâlde iyi puan alabilir; bu yüzden önce HATA satırlarını okuyun.

## JSON çıktısı

`--json` tek bir nesne yazdırır. `id` ve `status` değerleri her dilde aynıdır; kodunuzda bunları kullanın.

```json
{
  "url": "https://example.com/",
  "checkedAt": "2026-12-26T15:49:23.207Z",
  "score": 65,
  "summary": { "pass": 4, "warn": 7, "fail": 2, "info": 1 },
  "checks": [
    {
      "id": "https-redirect",
      "status": "fail",
      "title": "HTTPS yönlendirmesi",
      "detail": "http:// adresi https:// adresine yönlendirmiyor (HTTP 200)."
    }
  ],
  "cta": "Bunu 7/24 izleyin, bir şey bozulunca haber alın → https://radarward.com"
}
```

`checks` burada kısaltılmıştır. Bazı kontrollerde ayrıca `data` nesnesi bulunur; örneğin sertifikanın kalan günü veya her yapay zekâ botunun durumu. Site kontrol edilemediyse `score` `null`, `checks` boş olur ve `code` ile `message` içeren bir `error` nesnesi gelir.

## CI içinde kullanım

`--fail-on` kontrolü bir geçiş koşuluna çevirir. Örneğin yayına aldıktan sonra:

```bash
npx --yes github:Radarwardbot/radarward-check example.com --fail-on fail
```

`--fail-on warn` katıdır: yavaş bir yanıt da işi başarısız yapabilir.

## GitHub Action

```yaml
- uses: Radarwardbot/radarward-check@v1
  with:
    url: example.com
    lang: tr
    fail-on: fail
```

Sonuç iş özetinde görünür. Push'ta ve her hafta çalışan tam bir workflow [examples/radarward-check.yml](examples/radarward-check.yml) dosyasındadır.

| Girdi | Anlamı | Varsayılan |
| --- | --- | --- |
| `url` | Kontrol edilecek site (zorunlu) | |
| `lang` | `en` veya `tr` | `en` |
| `fail-on` | `none`, `fail` veya `warn` | `none` |
| `json` | `true` olursa günlüğe tablo yerine JSON yazılır | `false` |
| `timeout` | İstek başına milisaniye cinsinden süre sınırı | `10000` |

Çıktılar: `score`, `passes`, `warns` ve `fails`. Action, çalıştırıcıdaki Node.js'i kullanır; GitHub'ın barındırdığı çalıştırıcılarda hazır gelir.

## Geliştirme

```bash
git clone https://github.com/Radarwardbot/radarward-check.git
cd radarward-check
npm test
```

Kurulacak veya derlenecek bir şey yoktur. Testler yerel sunucularla çalışır ve geçici sertifika üretmek için `openssl` ister. Issue ve pull request'lerinizi bekleriz.

## Sık sorulan sorular

### radarward-check ile Radarward arasındaki fark nedir?

radarward-check, kendiniz çalıştırdığınız ücretsiz, açık kaynaklı, tek seferlik bir kontroldür. Tek bir sayfaya ve birkaç açık dosyaya bakar, iş bitince sonucu saklamaz.

[Radarward](https://radarward.com) ise ücretsiz denenebilen, ücretli bir 7/24 izleme hizmetidir. Şunları ekler:

- e-posta, Telegram ve webhook ile uyarılar
- geçmiş ve puan değişiklikleri
- çok sayıda sayfanın derin taraması
- yapay zekânın yazdığı çözümler ve WordPress düzeltmeleri
- raporlar
- yapay zekâ asistanları için MCP erişimi

Yalnızca arada bir bakmak istiyorsanız bu araç yeterlidir.

### Verilerimi Radarward'a gönderir mi?

Hayır. İstekler bilgisayarınızdan doğrudan kontrol ettiğiniz siteye gider.

### Sonuç neden tarayıcımda gördüğümden farklı?

Bazı siteler otomatik araçları engeller veya onlara farklı yanıt verir. Sayfa HTTP 401, 403 veya 429 döndürürse bu, dizine eklenme satırında yazar. Bir sertifikaya tarayıcınız güvenirken Node.js güvenmeyebilir; örneğin ara sertifika eksikse.

### Bütün yapay zekâ botlarına izin vermeli miyim?

Karar sizin. Eğitim botlarını engellemek yaygındır ve puanı düşürmez. OAI-SearchBot gibi arama botlarını engellemek sitenizi yapay zekâ yanıtlarının dışında bırakabilir; araç bu yüzden uyarır.

## İlgili repolar

- [radarward-skills](https://github.com/Radarwardbot/radarward-skills): Claude Code, Cursor ve Codex için ücretsiz site kontrolü skill'i
- [radarward-mcp](https://github.com/Radarwardbot/radarward-mcp): Yapay zekâ asistanları için MCP bağlantısı
- [radarward-examples](https://github.com/Radarwardbot/radarward-examples): Ücretsiz kontrol API'si için örnekler
- [awesome-website-monitoring](https://github.com/Radarwardbot/awesome-website-monitoring): Teknik SEO ve izleme araçlarının seçilmiş listesi

[Web sitesi](https://radarward.com) · [X: @radarwardbot](https://x.com/radarwardbot) · [Instagram: @radarward](https://www.instagram.com/radarward) · [info@radarward.com](mailto:info@radarward.com)

## Lisans

[MIT](LICENSE)
