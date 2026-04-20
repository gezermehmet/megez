import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// 'react-router-dom' kütüphanesinden sayfalar arası yönlendirme (routing) için gerekli bileşenleri içe aktarıyoruz.

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Detail from './pages/Detail';
import Timeline from './pages/Timeline';
// Projemizde kullanacağımız sayfa ve bileşenleri (Navbar, Home, vb.) içe aktarıyoruz.

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content" style={{ minHeight: '80vh', paddingTop: '80px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/video/:id" element={<Detail />} />
            <Route path="/zaman-cizelgesi" element={<Timeline />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
// App fonksiyonu uygulamamızın kök (root) bileşenidir. Router sargısı ile tüm sayfaların yönlendirilmesini ve Navbar'ın her sayfada sabit kalmasını sağlar.

export default App;
// App bileşenini diğer dosyalarda kullanılabilmesi için dışa aktarıyoruz.
