// Dönen sunum platformu: stüdyo podyumu (kaide + turntable) ve
// eliptik yörüngede dönen üç ürün.
import StageProduct from './StageProduct.jsx';

export default function RotatingStage({ products, rotation }) {
  const { orbitRef, rotorRef, registerItem, activeIndex, select, setHover, onTouchStart, onTouchEnd } = rotation;

  return (
    <div
      className="hero-stage-area"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero-stage">
        <div className="stage-glow" aria-hidden="true" />
        <div className="stage-platform" aria-hidden="true">
          <div className="stage-platform-persp">
            <div className="stage-disc-under" />
            <div className="stage-disc" />
            <div className="stage-rotor" ref={rotorRef} />
            <div className="stage-disc-ring" />
          </div>
        </div>
        <div className="stage-orbit" ref={orbitRef}>
          {products.map((p, i) => (
            <StageProduct
              key={p.slug}
              product={p}
              index={i}
              active={i === activeIndex}
              refCallback={registerItem[i]}
              onSelect={select}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
