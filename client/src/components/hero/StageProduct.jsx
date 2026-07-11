// Platform üzerindeki tek ürün — konumu useShowcaseRotation tarafından
// transform ile yönetilir; giriş animasyonu iç butondadır.
import SmartImage from '../SmartImage.jsx';

export default function StageProduct({ product, index, active, refCallback, onSelect }) {
  return (
    <div
      className="stage-item"
      ref={refCallback}
      style={{ '--enter-delay': `${0.55 + index * 0.16}s` }}
    >
      <button
        type="button"
        className={active ? 'stage-item-btn stage-item-active' : 'stage-item-btn'}
        onClick={() => onSelect(index)}
        aria-label={active ? `${product.name} (aktif ürün)` : `${product.name} ürününü öne getir`}
        aria-pressed={active}
      >
        <span className="stage-item-pod">
          <SmartImage src={product.image} alt={product.name} eager />
        </span>
      </button>
    </div>
  );
}
