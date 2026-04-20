import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock } from 'lucide-react';
import './Detail.css';
// useParams: URL'deki dinamik parametreyi (ID gibi) almak için kullanılır.
// Gerekli react-router, lucide-react ikonları ve CSS dosyasını içe aktarıyoruz.

const Detail = () => {
  const { id } = useParams();
  // URL'den video id'sini alıyoruz (örnek: /video/1 ise id = 1 olur).

  const data = useMemo(() => {
    const MOCK_DATA = {
      1: {
        title: 'Pembe Renginin Kanlı Tarihi',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', 
        readTime: '4 dk',
        content: [
          { type: 'text', value: 'Pembe rengi günümüzde genellikle nezaket ve feminenlik ile ilişkilendirilse de, tarihsel kökenleri çok daha karmaşık ve hatta kimi zaman kanlıdır.' },
          { type: 'fact', value: 'Bunu biliyor muydunuz? 19. yüzyılın sonlarına kadar pembe rengin askerlere ve genç erkeklere ait güçlü bir renk olduğu kabul ediliyordu. Kırmızı rengin "küçüğü" sayıldığı için daha kararlı ve sert bir imaj çiziyordu.' },
          { type: 'text', value: 'Moda ve endüstriyel devrim algıları zamanla değiştirdi. Ancak tarihteki bazı katliamlarda boya pigmentleri oluşturmak için kullanılan doğal özler rengin adını da kirletti...' },
        ]
      }
    };
    return MOCK_DATA[1];
  }, []);
  // Veriyi useMemo kullanarak suni/statik bir hook içerisinde tuttuk.
  // Gerçek uygulamada bu bir backend servisinden veri çeken useEffect veya React Query mantığı olacaktır.
  
  if (!data) return <div role="alert">Gizem Bulunamadı...</div>;
  // Eğer istenen id'ye ait veri yoksa hata ekranı gösteriyoruz. Hata ekranına erişilebilirlik (role="alert") eklenmiştir.

  return (
    <article className="detail-page container" itemScope itemType="http://schema.org/Article">
      <nav className="back-nav" aria-label="Geri Dön">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} aria-hidden="true" /> Arşive Dön
        </Link>
      </nav>
      {/* Kullanıcının geri dönmesini sağlayan basit ve okunabilir gezinme bölümü. */}

      <div className="detail-layout">
        {/* Left Side: Video Player */}
        <aside className="video-sidebar" aria-label="Video Oynatıcı Paneli">
          <div className="glass-panel video-container">
             <div className="iframe-wrapper">
                <iframe 
                  src={data.videoUrl} 
                  title={`${data.title} Videolu Anlatımı`}
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  loading="lazy"
                ></iframe>
             </div>
             {/* İframe "loading='lazy'" özelliği ile iframe'in sayfa yüklenmesini geciktirmesi engellendi (Performans artışı). */}
             <div className="video-info">
               <h3>Sırrı İzle (1 Dk)</h3>
               <p className="text-muted">Bu kısa videoda temel olayı anlattık. Ancak perde arkasındaki gerçekler yandaki dosyada gizli.</p>
             </div>
          </div>
        </aside>

        {/* Right Side: Deep Dive Content */}
        <main className="article-main glass-panel">
          <header className="article-header">
            <h1 className="article-title" itemProp="headline">{data.title}</h1>
            <div className="article-meta text-gold" aria-label="Makale Bilgileri">
              <span><Clock size={16} aria-hidden="true" /> Okuma Süresi: <time>{data.readTime}</time></span>
              <span><BookOpen size={16} aria-hidden="true" /> T.C. Gizli Arşiv No: #00{id}</span>
            </div>
            <div className="glow-divider" aria-hidden="true"></div>
          </header>
          {/* Makalenin ana başlığı ve yan metadata (okuma süresi vb.) bilgilerinin gösterildiği bölüm. */}

          <div className="article-content" itemProp="articleBody">
            {data.content.map((block, idx) => {
              if (block.type === 'text') {
                return <p key={idx} className="article-text">{block.value}</p>;
              } else if (block.type === 'fact') {
                return (
                  <aside key={idx} className="fact-box hover-lift" aria-label="Ekstra Bilgi">
                    <span className="fact-icon" aria-hidden="true">✦</span>
                    <p>{block.value}</p>
                  </aside>
                );
              }
              return null;
            })}
          </div>
          {/* İçerik bloğunun haritalanması işlemi: Metinse <p>, ilginç bilgiyse süslü bir <aside> kutusu render ediliyor. */}
          
          <footer className="article-footer">
            <div className="glow-divider" aria-hidden="true"></div>
            <h3>Kaynaklar ve Alıntılar</h3>
            <ul className="source-list text-muted">
              <li>1. Britannica: The History of Colors, 2011.</li>
              <li>2. Smithsonian Magazine, "When Did Girls Start Wearing Pink?", 2012.</li>
            </ul>
          </footer>
        </main>
      </div>
    </article>
  );
};
// Detail (Detay) bileşeni; kullanıcının anasayfada seçtiği dosyanın video ve uzun okuma varyantlarını bir arada görebildiği ekrandır.

export default Detail;
// Detay bileşenini yönlendirmelerde kullanılması için dışa aktarıyoruz.
