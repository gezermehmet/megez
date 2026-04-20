# 📐 Megez Blog Altyapısı - Mimari ve Kod Analizi (Faz 1)

**Hedef:** Megez Blog'un ilk kullanıcı arayüzü (UI) ve prototip uygulamasının mimari, kod, temiz kod prensipleri ve güvenlik bağlamında değerlendirilmesi.

---

### 1. 🔧 Teknoloji ve Mimari Kararlar

**Format:**
```
✅ Seçilen: Vite + React (SPA/CSR - İstemci Taraflı Render)
❌ Alternatifler: Next.js (SSR / Server-Side Render), WordPress (Geleneksel CMS)
🤔 Neden Vite+React: Başlangıç aşamasında amacımız "görsel premium bir his" veren, tıklamalar arası sayfa yenilenmeyen hızlı bir arayüz kurmaktı. Vite, standart Create React App'e göre derleme ve canlı önizleme sunucusunda saniyeler mertebesinde daha hızlıdır. Glassmorphism ve animasyonları en saf ve rahat şekilde kurabileceğimiz en stabil ortamlardan biridir.
⚠️ Next.js veya WordPress Seçseydik Ne Olurdu:
- WordPress: İstediğimiz o "arşiv odası" hissiyatını hazır temalarla yakalamak çok zor veya hantal plug-in yığınlarına sebep olurdu; teknik borcu baştan yaratmış olurduk.
- Next.js: Kesinlikle SEO için Next.js'e (Server Side Rendering) geçeceğiz. Ancak başlangıçta prototip arayüzü hızla kurmak için backend yükünden (SSR overhead) bağımsız sadece bir SPA (Single Page App) çok daha uygun maliyetli ve geliştirimi kolay geldi.
```

---

### 2. 🧠 Kod ve Mantık Analizi

**Format:**
```
📌 Bu Blok Ne Yapıyor: App.jsx içerisindeki `react-router-dom` yapısı, çoklu sayfalık bir web sitesi gibi davranan ancak perde arkasında tamamen tek bir HTML yükleyip içindeki bileşenleri (Home, Detail, Timeline) gösteren bir SPA (Single Page Application) deneyimi sunuyor.
⚡ Alternatif Yaklaşım: Her sayfayı ayrı HTML (veya a tag'i ile root refresh yapan) tasarlayabilirdik.
🤔 Neden Bu Alternatifi Seçmedim: Sayfa tamamen yenilendiğinde "karanlık gizemli arka plan" baştan yüklenecek, Navbar titremesi olacak ve görsel bütünlüğü kıracaktı. Mobil bir uygulama hissi verebilmek için react-router kullanıldı.
📊 Karmaşıklık: O(1) sayfa değişimi. Ağ beklemeden, sadece JavaScript DOM manipülasyonu ile anlık geçiş sağlar.
```

---

### 3. 🛡️ Clean Code ve Güvenlik Denetimi

**Format:**
```
✅ SRP İhlali (Bilinçli): Şu an `Detail.jsx` dosyası hem arayüzü çiziyor (render render return) hem de içindeki `MOCK_DATA` dizisi sayesinde veritabanı görevi görüyor. Gerçek bir senaryoda veri katmanı (Service) arayüz bileşeninden mutlaka ayrılmalıdır (Single Responsibility Principle ihlal edildi - bilerek).
⚠️ DRY İhlali (Önlenen): Fark edildiysen `.glass-panel` gibi ana tasarımsal CSS sınıfları sadece `index.css`'te tanımlandı. Bunu her bileşenin stil dosyasına yazmak ciddi bir DRY (Don't Repeat Yourself) ihlali yaratırdı. Tasarım sistemi merkezileştirilerek DRY korundu.
🐛 Potansiyel Bug: `Detail.jsx` içerisinde `const data = MOCK_DATA[1];` şeklinde sabit array okuma var! Kullanıcı uygulamada hangi videoya tıklarsa tıklasın şu an kod mantığından dolayı yalnız 1 numaralı içerik görünecek. Geliştirme aşamasında sinsi bug! Düzeltileceği zaman `const data = MOCK_DATA[id]` olarak useParams'dan gelen değere maplenmelidir.
🔒 Güvenlik Açığı: Sayfaya gömülü olan `<iframe src={data.videoUrl}>` şu an harici veri tabanına bağlı olmadığı için güvenli. Ancak ileride CMS/Veritabanından gelecek Raw HTML veya link eklenecek olursa, asla `dangerouslySetInnerHTML` ile doğrudan basılmamalıdır. (Cross-Site Scripting tehlikesi - XSS)
```

---

### 4. 🚀 Geliştirme Vizyonu

**Format:**
```
1. [Yüksek Öncelik] Dinamik Veri Yönetimi (Supabase / Markdown Tabanlı CMS)
   → Neden: Hardcoded (MOCK_DATA) olarak yazılan veriler yüzünden yeni blog atılamaması ve `BUG` potansiyeli yaratması.
   → Kazanım: Yönetim paneli ile dinamik, kod yazmadan eklenebilir içerik havuzu yaratımı.

2. [Orta Öncelik] Next.js Göçü (Migration) ile SSR Desteği
   → Neden: React bazlı SPA'lar (Single Page Apps) Arama Motoru optimizasyonunda (SEO) kötüdür. Megez kanalı için SEO kritiktir.
   → Kazanım: Blog sayfa başlıklarının hızlı index alması ve organik olarak Google aramalarında üste çıkması.

3. [Düşük Öncelik] E-posta Bülteni Aboneliği / Webhook Modülü
   → Neden: YouTube algoritması dışında mevcut izleyiciyle kanal iletişimi kurabilmek.
   → Kazanım: Geri dönen kullanıcı oranında (Retention Rate) sürekli artış.
```
