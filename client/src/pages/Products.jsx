// Ürünlerimiz — kategori filtreli liste
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApi } from '../lib/api.js';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { Loading, ErrorBox, EmptyBox } from '../components/LoadingError.jsx';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('kategori') || '';

  const { data: categories, loading: catLoading } = useApi('/api/categories');
  const productsUrl = activeCategory
    ? `/api/products?category=${encodeURIComponent(activeCategory)}`
    : '/api/products';
  const { data: products, loading, error } = useApi(productsUrl);

  const groups = useMemo(() => {
    if (!Array.isArray(categories)) return [];
    return [
      {
        key: 'laboratuvar',
        title: 'Laboratuvar',
        items: categories.filter((c) => c.group === 'laboratuvar'),
      },
      {
        key: 'klinik',
        title: 'Klinik',
        items: categories.filter((c) => c.group === 'klinik'),
      },
    ].filter((g) => g.items.length > 0);
  }, [categories]);

  const activeCategoryName = useMemo(() => {
    if (!activeCategory || !Array.isArray(categories)) return null;
    const found = categories.find((c) => c.slug === activeCategory);
    return found ? found.name : activeCategory;
  }, [activeCategory, categories]);

  function selectCategory(slug) {
    if (slug) {
      setSearchParams({ kategori: slug });
    } else {
      setSearchParams({});
    }
  }

  return (
    <>
      <PageHero
        title="Ürünlerimiz"
        subtitle="25.000'den fazla ürün: laboratuvar ve klinik ihtiyaçlarınız için geniş stok."
      />

      <section className="section">
        <div className="container products-layout">
          <aside className="products-sidebar" aria-label="Kategori filtresi">
            <h2>Kategoriler</h2>
            <button
              type="button"
              className={`cat-filter ${activeCategory === '' ? 'cat-active' : ''}`}
              onClick={() => selectCategory('')}
            >
              Tüm Ürünler
            </button>
            {catLoading ? (
              <Loading label="Kategoriler yükleniyor..." />
            ) : (
              groups.map((g) => (
                <div className="cat-group" key={g.key}>
                  <h3>{g.title}</h3>
                  {g.items.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      className={`cat-filter ${activeCategory === c.slug ? 'cat-active' : ''}`}
                      onClick={() => selectCategory(c.slug)}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              ))
            )}
          </aside>

          <div className="products-content">
            <div className="products-toolbar">
              <h2>{activeCategoryName || 'Tüm Ürünler'}</h2>
              {Array.isArray(products) ? (
                <span className="products-count">{products.length} ürün</span>
              ) : null}
            </div>

            {loading ? (
              <Loading label="Ürünler yükleniyor..." />
            ) : error ? (
              <ErrorBox message="Ürünler yüklenemedi. Lütfen daha sonra tekrar deneyin." />
            ) : !Array.isArray(products) || products.length === 0 ? (
              <EmptyBox message="Bu kategoride ürün bulunamadı." />
            ) : (
              <div className="product-grid">
                {products.map((p) => (
                  <article className="product-card" key={p.id}>
                    <div className="product-card-media">
                      <SmartImage src={p.image} alt={p.name} ratio="4 / 3" />
                      {p.inStock ? (
                        <span className="badge badge-stock">Stokta</span>
                      ) : (
                        <span className="badge badge-nostock">Sorunuz</span>
                      )}
                    </div>
                    <div className="product-card-body">
                      <p className="product-brand">{p.brand}</p>
                      <h3>{p.name}</h3>
                      <p className="product-desc">{p.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
