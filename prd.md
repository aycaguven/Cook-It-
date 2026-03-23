# Project: "Cook It" — Production-Ready Recipe App
## Role: Senior Full Stack Developer (API & Deployment Focus)

### 1. Project Overview
Kullanıcıların ellerindeki malzemelere göre yemek bulmalarını sağlayan, Spoonacular API entegrasyonuna sahip, canlıya alınmaya hazır modern bir web uygulaması.

### 2. Tech Stack
- **Frontend:** HTML5, Tailwind CSS (via CDN)
- **Logic:** Vanilla JavaScript (ES6+, Async/Await)
- **API:** Spoonacular "FindByIngredients" Endpoint
- **Deployment Target:** Netlify / Vercel / GitHub Pages

### 3. Core Features & Logic (Cursor Instructions)
- **Search Logic:** - Kullanıcıdan alınan malzemeleri temizle (trim) ve URL-encoded hale getir.
    - `https://api.spoonacular.com/recipes/findByIngredients` adresine `apiKey`, `ingredients`, `number=10` ve `ranking=1` parametreleriyle istek at.
- **Result Categorization:**
    - **"Tam Eşleşenler":** `missedIngredientCount === 0` olan tarifleri en üstte yeşil bir badge ile göster.
    - **"Eksik Malzemeliler":** `missedIngredientCount > 0` olanları "1 Malzeme Eksik" gibi uyarılarla listele.
- **Detail View:** Her tarif kartına tıklandığında, tarifi yapan asıl web sitesine gitmesi için bir buton/link ekle.

### 4. Professional Implementation Details (For High Grade)
Cursor, lütfen şu "Senior" seviye özellikleri koda ekle:
1. **Loading State:** API'den yanıt beklerken ekranda şık bir "Tarifler hazırlanıyor..." spinner'ı göster.
2. **Error Handling (Graceful):** - Eğer API limiti dolduysa (HTTP 402) veya internet yoksa, kullanıcıya "Şu an tarif defterimize ulaşılamıyor" mesajı ver.
    - **Fallback Data:** API hata verirse, kodun içindeki 3-4 adet yedek tarifi (Örn: Menemen, Omlet) göster ki uygulama boş kalmasın.
3. **Responsive Design:** Kart yapısı mobilde 1 sütun, masaüstünde 3 sütun olacak şekilde Tailwind ile ayarla.
4. **Security:** API anahtarını kodun en başında `const API_KEY = "BURAYA_KEY_GELECEK";` şeklinde tanımla (Ben sonra dolduracağım).

### 5. UI/UX Requirements
- **Theme:** Mutfak/Yemek konseptine uygun, iştah açıcı renkler (Sarı, Turuncu, Yeşil tonları).
- **Cards:** Her kartta tarifin resmi (`image`), başlığı (`title`) ve eksik malzemelerin listesi bulunmalı.
- **Empty State:** Kullanıcı hiçbir şey yazmadan arama yaparsa "Lütfen en az bir malzeme girin" uyarısı ver.

### 6. Development Steps for Cursor
1. Modern bir HTML/Tailwind arayüzü oluştur (Header, Input, Results Area).
2. API anahtarını kullanarak `fetchRecipes` fonksiyonunu yaz.
3. API'den gelen veriyi `map()` fonksiyonuyla dinamik HTML kartlarına dönüştür.
4. Fallback ve Hata yönetimi mantığını entegre et.

### 7. Security & Environment Variables (Crucial)
- **Do NOT hardcode the API Key:** Create a `config.js` or use `.env` logic. 
- **Instructions for Cursor:** 1. Create a separate `config.js` file that exports the API Key. 
    2. Add `config.js` to a `.gitignore` template instruction so I don't accidentally push it to GitHub.
    3. In `app.js`, import the key from this config.
    4. Provide a README instruction on how to set up Environment Variables for Vercel/Netlify deployment to keep the key secure.
    