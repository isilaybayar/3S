// Blog
import { useApi } from '../lib/api.js';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { Loading, ErrorBox, EmptyBox } from '../components/LoadingError.jsx';

function formatDate(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Blog() {
  const { data: posts, loading, error } = useApi('/api/posts');

  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Ürün rehberleri, sektör haberleri ve uzman içerikleri."
      />

      <section className="section">
        <div className="container">
          {loading ? (
            <Loading label="Yazılar yükleniyor..." />
          ) : error ? (
            <ErrorBox message="Blog yazıları yüklenemedi. Lütfen daha sonra tekrar deneyin." />
          ) : !Array.isArray(posts) || posts.length === 0 ? (
            <EmptyBox message="Henüz yayınlanmış yazı yok." />
          ) : (
            <div className="blog-grid">
              {posts.map((post) => (
                <article className="blog-card" key={post.id}>
                  <div className="blog-card-media">
                    <SmartImage src={post.image} alt={post.title} ratio="16 / 9" />
                  </div>
                  <div className="blog-card-body">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
