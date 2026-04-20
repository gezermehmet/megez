import React, { useEffect, useRef, useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Timeline.css';
// React temel fonksiyonları (hook'lar), yönlendirme için Link ve ikon kütüphanesini içeri alıyoruz.

const Timeline = () => {
  const lineRef = useRef(null);
  // Animasyonların çalışması ve IntersectionObserver'ın DOM'daki kapsayıcıyı takip edebilmesi için referans tutucu oluşturuyoruz.

  const TIMELINE_EVENTS = useMemo(() => [
    { year: '1500 M.Ö.', title: 'İlk Parfümün İcadı', description: 'Mezopotamya\'da Tapputi tarafından...' },
    { year: '1890', title: 'Pembe Rengin Erkek Rengi Sayılması', description: 'Kırmızı rengin varyasyonu olarak pembe, güçlü ve kararlı çocuk rengi sayıldı.' },
    { year: '1945', title: 'Bermuda Şeytan Üçgeni', description: 'Flight 19 kayboldu ve modern efsane resmen doğdu.' },
    { year: '1965', title: '10.000 Adım Efsanesi', description: 'Japonya\'da "Manpo-Kei" (10.000 Adım Ölçer) pazarlama stratejisi olarak satıldı.' }
  ], []);
  // Kronolojik veriler bir dizide saklanıyor. 
  // Olası bileşen render döngülerinde değişkenin tekrar atanmaması ve performans optimizasyonu adına useMemo hook'undan faydalanıldı.

  useEffect(() => {
    // Simple intersection observer to animate items on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.1 });

    const items = document.querySelectorAll('.timeline-item');
    items.forEach(item => observer.observe(item));

    return () => items.forEach(item => observer.unobserve(item));
  }, []);
  // Bileşen her monte edildiğinde (mount), sayfada ne kadarı görünürse (.timeline-item elements) animasyonu tetikleyecek 'in-view' klasını ekleyen bir izleyici ayarlıyoruz.
  // Bağımlılık (dependency) array'i boş bırakıldı [], yani sadece ilk yüklemede tetiklenecek. Component yok edilirken IntersectionObserver temizlenecek.

  return (
    <main className="timeline-page container" aria-label="Tarihi Olayların Zaman Çizelgesi">
      <nav className="back-nav" style={{ marginBottom: '30px' }} aria-label="Çizelge Navigasyonu">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} aria-hidden="true" /> Arşive Dön
        </Link>
      </nav>
      {/* Çizelgeden anasayfaya dönüş navigasyon bağlantısı. */}

      <header className="timeline-header">
        <h1 className="timeline-title text-gold" id="timeline-heading">Gizli Zaman Çizelgesi</h1>
        <p className="timeline-desc text-muted">Tarihi doğru okumak için parçaları birleştirmek gerekir. Aşağıdaki düğümler keşfettiğimiz gerçekleri gösterir.</p>
        <div className="glow-divider" aria-hidden="true"></div>
      </header>
      {/* Sayfanın üst bölümünü temsil eden başlık ve özet paragrafı bölmesi. */}

      <section className="timeline-container" ref={lineRef} aria-labelledby="timeline-heading">
        <div className="visually-hidden">Tarihi olayları sıralı bir şekilde gösteren kronolojik çizelge:</div>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {TIMELINE_EVENTS.map((event, index) => (
            <li key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-dot" aria-hidden="true"></div>
              <article className="timeline-content glass-panel hover-lift">
                <time className="timeline-year text-gold" dateTime={event.year}>{event.year}</time>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>
      {/* Zaman çizelgesini liste eden bölümü <section> ve erişilebilirlik (ARIA) gereği sıralı bir liste olan <ol> (ordered list) etiketi içine aldık.
          Ayrıca sağ ve sol olarak kartları dağıtmaya yönelik modüler denetim yapıldı (index % 2).
       */}
    </main>
  );
};
// Timeline (Zaman Çizelgesi) sayfası: Araştırmaların, bulguların ve kronolojik olay dizilerinin listelendiği bölümdür.

export default Timeline;
// Timeline modülü projedeki diğer sayfalarda (örneğin route yapısında) çağrılabilmesi için dışa aktarıldı.
