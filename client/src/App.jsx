// 3S Medikal — rota tanımları
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Products from './pages/Products.jsx';
import Brands from './pages/Brands.jsx';
import Blog from './pages/Blog.jsx';
import Trainings from './pages/Trainings.jsx';
import Contact from './pages/Contact.jsx';
import Service from './pages/Service.jsx';
import Dealership from './pages/Dealership.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <div className="site">
      <ScrollToTop />
      <Header />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimizda" element={<About />} />
          <Route path="/urunlerimiz" element={<Products />} />
          <Route path="/markalarimiz" element={<Brands />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/egitimlerimiz" element={<Trainings />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="/teknik-servis" element={<Service />} />
          <Route path="/bayilik-basvurusu" element={<Dealership />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
