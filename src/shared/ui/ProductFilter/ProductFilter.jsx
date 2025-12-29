import { useState, useMemo, useEffect } from 'react';
import { Range } from 'react-range';
import styles from './ProductFilter.module.scss';

export function ProductFilter({ products, onFiltersChange }) {
  const [searchQuery, setSearchQuery] = useState('');
  // compute initial price bounds from products so the Range component
  // receives values inside [min, max] on first render
  const initialPriceBounds = (() => {
    if (!products || products.length === 0) return { min: 0, max: 1000 };
    const prices = products.map((p) => p.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  })();

  const [minPrice, setMinPrice] = useState(initialPriceBounds.min);
  const [maxPrice, setMaxPrice] = useState(initialPriceBounds.max);
  const [selectedMaterials, setSelectedMaterials] = useState([]);

  const materials = useMemo(() => {
    const uniqueMaterials = new Set();
    products.forEach((product) => {
      product.specs?.forEach((spec) => {
        if (spec.label === 'Матеріал') {
          uniqueMaterials.add(spec.value);
        }
      });
    });
    return Array.from(uniqueMaterials).sort();
  }, [products]);

  const priceRange = useMemo(() => {
    if (products.length === 0) return { min: 0, max: 1000 };
    const prices = products.map((p) => p.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }, [products]);

  useEffect(() => {
    const newMin = Math.max(priceRange.min, Math.min(minPrice, priceRange.max));
    const newMax = Math.min(priceRange.max, Math.max(maxPrice, priceRange.min));
    if (newMin !== minPrice || newMax !== maxPrice) {
      setMinPrice(newMin);
      setMaxPrice(newMax);
    }
  }, [priceRange.min, priceRange.max]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

      let matchesMaterial = true;
      if (selectedMaterials.length > 0) {
        matchesMaterial = product.specs?.some(
          (spec) => spec.label === 'Матеріал' && selectedMaterials.includes(spec.value)
        );
      }

      return matchesSearch && matchesPrice && matchesMaterial;
    });
  }, [products, searchQuery, minPrice, maxPrice, selectedMaterials]);

  useEffect(() => {
    onFiltersChange(filteredProducts);
  }, [filteredProducts, onFiltersChange]);

  const handleMaterialToggle = (material) => {
    setSelectedMaterials((prev) =>
      prev.includes(material) ? prev.filter((m) => m !== material) : [...prev, material]
    );
  };

  const handleReset = () => {
    setSearchQuery('');
    setMinPrice(priceRange.min);
    setMaxPrice(priceRange.max);
    setSelectedMaterials([]);
  };

  return (
    <aside className={styles.filterSidebar}>
      <div className={styles.filterHeader}>
        <h3>Фільтри</h3>
        {(searchQuery || selectedMaterials.length > 0 || minPrice > priceRange.min || maxPrice < priceRange.max) && (
          <button className={styles.resetButton} onClick={handleReset}>
            Очистити
          </button>
        )}
      </div>

      {/* Пошук */}
      <div className={styles.filterSection}>
        <label className={styles.filterLabel}>Пошук</label>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Пошук товарів..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Фільтр по ціні */}
      <div className={styles.filterSection}>
        <label className={styles.filterLabel}>Ціна</label>
        <div className={styles.priceDisplay}>
          <span className={styles.priceValue}>{minPrice} грн</span>
          <span className={styles.priceSeparator}>—</span>
          <span className={styles.priceValue}>{maxPrice} грн</span>
        </div>
        <div className={styles.priceSliderContainer}>
          <Range
            values={[minPrice, maxPrice]}
            step={1}
            min={priceRange.min}
            max={priceRange.max}
            onChange={(values) => {
              setMinPrice(values[0]);
              setMaxPrice(values[1]);
            }}
            renderTrack={({ props, children }) => (
              <div {...props} style={{ ...props.style }} className={styles.rangeTrack}>
                <div
                  className={styles.rangeFilled}
                  style={{
                    left: `${((minPrice - priceRange.min) / (priceRange.max - priceRange.min)) * 100}%`,
                    width: `${((maxPrice - minPrice) / (priceRange.max - priceRange.min)) * 100}%`,
                  }}
                />
                {children}
              </div>
            )}
            renderThumb={({ props }) => (
              <div {...props} style={{ ...props.style }} className={styles.priceSliderThumb} />
            )}
          />
        </div>
      </div>

      {materials.length > 0 && (
        <div className={styles.filterSection}>
          <label className={styles.filterLabel}>Матеріал</label>
          <div className={styles.checkboxGroup}>
            {materials.map((material) => (
              <label key={material} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={selectedMaterials.includes(material)}
                  onChange={() => handleMaterialToggle(material)}
                />
                <span>{material}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Результати */}
      <div className={styles.filterFooter}>
        <p className={styles.resultCount}>
          Знайдено: <strong>{filteredProducts.length}</strong> товарів
        </p>
      </div>
    </aside>
  );
}
