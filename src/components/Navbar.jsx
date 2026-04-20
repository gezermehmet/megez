import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import './Navbar.css';
// Gerekli React hook'ları, yönlendirme (routing) için Link bileşeni, ikonlar ve Navbar stillerini içe aktarıyoruz.

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Mobil menünün açık veya kapalı olma durumunu (state) kontrol etmek için useState kullanıyoruz.
  
  const location = useLocation();
  // Geçerli sayfanın URL yolunu (path) almak için react-router-dom'dan useLocation hook'unu kullanıyoruz.

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);
  // Kullanıcı farklı bir sayfaya geçtiğinde (sayfa yolu değiştiğinde) mobil menüyü otomatik olarak kapatıyoruz.

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  // Hamburger ikonuna tıklandığında menünün açılıp kapanmasını tetikleyen geçiş fonksiyonumuz.

  return (
    <nav className="navbar glass-panel" aria-label="Main Navigation">
      <div className="container nav-content">
        <Link to="/" className="brand" aria-label="Megez Homepage">
          <span className="brand-icon" aria-hidden="true">✧</span>
          <span className="brand-text">MEGEZ</span>
        </Link>
        {/* Sol taraftaki logo ve marka adı alanımız. Link ile anasayfaya yönlendirir. */}
        
        <div 
          className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}
          role="menu"
        >
          <Link to="/" className="nav-link" role="menuitem" onClick={() => setIsMobileMenuOpen(false)}>Arşiv</Link>
          <Link to="/kategoriler" className="nav-link" role="menuitem" onClick={() => setIsMobileMenuOpen(false)}>Kayıtlar</Link>
          <Link to="/zaman-cizelgesi" className="nav-link" role="menuitem" onClick={() => setIsMobileMenuOpen(false)}>Zaman Çizelgesi</Link>
        </div>
        {/* Sitenin ana navigasyon bağlantıları. Mobilde menü açıksa 'mobile-open' sınıfı eklenir ve görünür olur. */}

        <div className="nav-actions">
          <button className="icon-btn hover-lift" aria-label="Arama Yap">
            <Search size={20} />
          </button>
          
          <button 
            className="icon-btn mobile-menu" 
            onClick={toggleMenu} 
            aria-label={isMobileMenuOpen ? "Menüyü Kapat" : "Menüyü Aç"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {/* Sağ alt taraftaki arama butonu ve sadece mobilde görünen hamburger menü butonu kısmı. Erişilebilirlik (Aria) etiketleri eklendi. */}
      </div>
    </nav>
  );
};
// Navbar bileşeni: Sayfanın en üstünde yer alan yapışkan, cam tasarımlı ve mobil uyumlu navigasyon menüsüdür.

export default Navbar;
// Navbar bileşenini dışa aktararak diğer dosyalarda kullanılmasını sağlıyoruz.
