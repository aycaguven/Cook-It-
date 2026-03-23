# Cook It — Görev listesi (PRD’den türetildi)

Bu dosya `prd.md` içeriğine göre oluşturulmuştur. Tamamlanan maddeleri işaretleyerek ilerleyebilirsiniz.

---

## 1. Proje kurulumu ve yapı

- [x] **1.1** Tek sayfa için temel dosya yapısı: `index.html`, `app.js`, `styles` (gerekirse minimal; PRD Tailwind CDN ile)
- [x] **1.2** Tailwind CSS’i CDN üzerinden projeye dahil et
- [x] **1.3** Header, malzeme girişi (input) ve sonuç alanı (results) iskeletini HTML’de oluştur

---

## 2. Güvenlik ve yapılandırma (PRD §7 — öncelikli)

- [x] **2.1** `config.js` oluştur; API anahtarını export et (ör. `export const API_KEY = ''` veya modül yapısına uygun biçim)
- [x] **2.2** `.gitignore` ekle; `config.js` (ve gerekiyorsa `.env`) Git’e gitmesin
- [x] **2.3** `app.js` içinde anahtarı `config.js` üzerinden kullan (import / script sırası uyumlu olsun)
- [x] **2.4** README’de Vercel ve Netlify için ortam değişkeni / güvenli anahtar kurulum talimatı yaz

---

## 3. API ve arama mantığı (PRD §3)

- [x] **3.1** `fetchRecipes` (veya eşdeğer) fonksiyonunu yaz: malzemeleri trim et, URL-encode et
- [x] **3.2** `https://api.spoonacular.com/recipes/findByIngredients` için istek: `apiKey`, `ingredients`, `number=10`, `ranking=1`
- [x] **3.3** Async/await ile isteği yönet

---

## 4. Sonuçların işlenmesi ve kartlar (PRD §3, §5)

- [x] **3.4** Gelen veriyi `map()` ile dinamik HTML kartlarına dönüştür
- [x] **3.5** **Tam eşleşenler:** `missedIngredientCount === 0` → üstte, yeşil badge
- [x] **3.6** **Eksik malzemeliler:** `missedIngredientCount > 0` → “1 malzeme eksik” vb. uyarı metni
- [x] **3.7** Her kartta: `image`, `title`, eksik malzemeler listesi
- [x] **3.8** Kart tıklanınca / ayrı butonla tarif kaynağı sitesine giden link (`sourceUrl` veya API’nin sağladığı URL alanı)

---

## 5. Durumlar: yükleme, hata, boş, yedek veri (PRD §4)

- [x] **4.1** API yanıtı beklenirken “Tarifler hazırlanıyor...” ve şık spinner
- [x] **4.2** HTTP 402 veya ağ hatalarında: “Şu an tarif defterimize ulaşılamıyor” (veya PRD’deki metin)
- [x] **4.3** API hata verdiğinde 3–4 sabit yedek tarif göster (ör. Menemen, Omlet); uygulama boş kalmasın
- [x] **4.4** Kullanıcı malzeme girmeden ararsa: “Lütfen en az bir malzeme girin”

---

## 6. UI/UX ve responsive (PRD §5, §4.3)

- [x] **5.1** Tema: mutfak/yemek — sarı, turuncu, yeşil tonları; iştah açıcı genel görünüm
- [x] **5.2** Grid: mobilde 1 sütun, masaüstünde 3 sütun (Tailwind)
- [x] **5.3** Kartlar ve tipografi tutarlı boşluk/hiyerarşi

---

## 7. Dağıtım ve dokümantasyon (PRD §2, §7)

- [x] **6.1** Netlify / Vercel / GitHub Pages uyumluluğunu doğrula (statik çıktı, base path gerekirse)
- [x] **6.2** README’de klonlama, `config.js` kopyalama, anahtar doldurma ve deploy özeti

---

## Notlar

- PRD §4.4’teki `const API_KEY = "BURAYA_KEY_GELECEK"` ifadesi §7 ile çelişiyor; **§7 uygulanmalı** (ayrı `config.js`, `.gitignore`, README).
- Workspace kuralları React/Next vurguluyor; PRD ise vanilla HTML/JS + Tailwind CDN — görevler PRD’ye göre.
