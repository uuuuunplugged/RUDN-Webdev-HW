import React, { useState } from 'react';
import type { Product } from '../../types';
import ProductCounter from './ProductCounter';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onAddToOrder: (productId: number, quantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToOrder }) => {
  const [showCounter, setShowCounter] = useState(false);
  const [quantity, setQuantity] = useState(0);

  const handleOrderClick = () => {
    setShowCounter(true);
    setQuantity(1);
  };

  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(newQuantity);
    
    if (newQuantity === 0) {
      setShowCounter(false);
    } else {
      onAddToOrder(product.id, newQuantity);
    }
  };

  return (
    <div className={styles.productCard}>
      <div className={styles.productThumb}>
        <img src={product.imageUrl} alt={product.altText} />
      </div>
      <div className={styles.productInfo}>
        <h3 className={styles.productName}>{product.name}</h3>
        <p className={styles.productText}>{product.description}</p>
        <div className={styles.productBottom}>
          <span className={styles.productCost}>{product.price} ₽/шт.</span>
          {showCounter ? (
            <ProductCounter
              quantity={quantity}
              price={product.price}
              onQuantityChange={handleQuantityChange}
            />
          ) : (
            <button
              className={styles.productBtn}
              onClick={handleOrderClick}
            >
              Заказать
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
