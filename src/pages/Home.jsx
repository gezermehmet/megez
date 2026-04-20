import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import './Home.css';
// React'in useMemo kancasını, Link bileşenini, gerekli ikonları ve anasayfaya ait stili içe aktarıyoruz.

const Home = () => {
  const MOCK_VIDEOS = useMemo(() => [
    { id: 1, title: 'Pembe Renginin Kanlı Tarihi', thumnail: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80', tag: 'Gerçekler' },
    { id: 2, title: '10.000 Adım Efsanesi', thumnail: 'https://images.unsplash.com/photo-1552825902-39f826dc6a0c?auto=format&fit=crop&q=80', tag: 'Mitler' },
    { id: 3, title: 'Kahvaltının İcadı', thumnail: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80', tag: 'İcatlar' }
  ], []);
  // Anasayfadaki videoları tutan geçici/statik veri yapımız. 
  // Gereksiz yeniden oluşturmaları (re-rendering) önlemek için useMemo kullanılarak önbelleğe alınmıştır.

  return (
    <div className="home-page" role="main">
      {/* Hero Section */}
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true"></div>
        <div className="container hero-content">
          <div className="hero-badge" aria-label="Kategori Rozeti">En Yeni Gizem</div>
          <h1 id="hero-title" className="hero-title">Bermuda Şeytan Üçgeninin Gerçek Sırrı</h1>
          <p className="hero-desc">
            Yüzlerce gemi ve uçağın kaybolduğu bölge aslında sadece bir medya abartısı mıydı? 
            Arşive iniyoruz...
          </p>
          <div className="hero-actions">
            <Link to="/video/bermuda" className="btn-primary hover-lift" aria-label="Bermuda gizemini incele">
              <Play fill="currentColor" size={20} aria-hidden="true" />
              Şimdi İncele
            </Link>
          </div>
        </div>
      </section>
      {/* Hero (Vitrinin) Kısımları: Sitenin üst kısmındaki devasa giriş alanı. Ana konuyu ön plana çıkarır. */}

      {/* Featured Grid Section */}
      <section className="container records-section" aria-labelledby="records-title">
        <header className="section-header">
          <h2 id="records-title" className="section-title">Gizli Kayıtlar</h2>
          <div className="glow-divider" style={{ margin: '15px 0 30px' }} aria-hidden="true"></div>
        </header>

        <div className="video-grid" role="list">
          {MOCK_VIDEOS.map(video => (
            <article key={video.id} role="listitem">
              <Link to={`/video/${video.id}`} className="video-card glass-panel hover-lift" aria-labelledby={`video-title-${video.id}`}>
                <div className="card-img-wrapper" aria-hidden="true">
                  <div className="card-overlay"><Play size={40} className="text-gold" /></div>
                  <img src={video.thumnail} alt={video.title} className="card-img" />
                  <span className="card-tag">{video.tag}</span>
                </div>
                <div className="card-body">
                  <h3 id={`video-title-${video.id}`} className="card-title">{video.title}</h3>
                </div>
              </Link>
            </article>
          ))}
        </div>
        {/* İçerik listeleme alanı (Grid). Videoları döngü (map) ile gezip ekrana şık kartlar şeklinde basar. */}
      </section>
    </div>
  );
};
// Home (Anasayfa) bileşeni, ziyaretçinin siteye girdiğinde ilk gördüğü ön yüz tasarımıdır.

export default Home;
// Anasayfa bileşenimizi Router (App.jsx) içerisinde kullanmak üzere dışarı aktarıyoruz.
