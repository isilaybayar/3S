// Site alt bilgisi
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="logo footer-logo">
            <img
              className="footer-logo-img"
              src="/images/logo.png"
              alt="3S Medikal logosu"
            />
          </div>
          <p>
            2002'den bu yana dental sektörün global liderlerinin Türkiye
            distribütörü olarak diş laboratuvarları ve kliniklere hizmet
            veriyoruz.
          </p>
          <div className="footer-social">
            <a
              href="https://www.facebook.com/3smedikaldisdeposu"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/3s_medikal"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Hızlı Erişim</h3>
          <ul>
            <li><Link to="/hakkimizda">Hakkımızda</Link></li>
            <li><Link to="/urunlerimiz">Ürünlerimiz</Link></li>
            <li><Link to="/markalarimiz">Markalarımız</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/egitimlerimiz">Eğitimlerimiz</Link></li>
            <li><Link to="/teknik-servis">Teknik Servis</Link></li>
            <li><Link to="/bayilik-basvurusu">Bayilik Başvurusu</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>İzmir Merkez</h3>
          <p>
            Tuna Mah. 5500/2 Sokak No:2-6A
            <br />
            Bornova / İzmir
          </p>
          <p>
            <a href="tel:+902323685410">(+90) 232 368 54 10</a>
          </p>
          <h3>İstanbul Şube</h3>
          <p>
            Merkez Mah. Bağlar Cad. No:14 Kağıthane Ofispark D Blok BB No:4 K:1
            <br />
            Kağıthane / İstanbul
          </p>
          <p>
            <a href="tel:+902122969868">(+90) 212 296 98 68</a>
          </p>
        </div>

        <div className="footer-col">
          <h3>Çalışma Saatleri</h3>
          <ul className="footer-hours">
            <li>
              <span>Pazartesi – Cuma</span>
              <span>9:00 – 18:00</span>
            </li>
            <li>
              <span>Cumartesi</span>
              <span>10:00 – 14:00</span>
            </li>
            <li>
              <span>Pazar</span>
              <span>Kapalı</span>
            </li>
          </ul>
          <p>
            <a href="mailto:info@3smedikal.com">info@3smedikal.com</a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} 3S Medikal Ticaret Limited Şirketi.
            Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
