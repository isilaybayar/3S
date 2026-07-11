// 404
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <h1>404</h1>
        <p>Aradığınız sayfa bulunamadı.</p>
        <Link to="/" className="btn btn-primary">
          Ana Sayfaya Dön
        </Link>
      </div>
    </section>
  );
}
