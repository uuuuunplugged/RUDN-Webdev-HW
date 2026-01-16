import React from 'react';
import styles from './ProductCounter.module.css';

interface ProductCounterProps {
  quantity: number;
  price: number;
  onQuantityChange: (quantity: number) => void;
}

const ProductCounter: React.FC<ProductCounterProps> = ({
  quantity,
  price,
  onQuantityChange,
}) => {
  const totalPrice = quantity * price;

  const handleIncrement = () => {
    onQuantityChange(quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      onQuantityChange(quantity - 1);
    }
  };

  return (
    <div className={styles.counterWrapper}>
      <div className={styles.counter}>
        <button
          className={styles.counterBtn}
          onClick={handleDecrement}
          aria-label="Уменьшить количество"
        >
          -
        </button>
        <span className={styles.quantity}>{quantity}</span>
        <button
          className={styles.counterBtn}
          onClick={handleIncrement}
          aria-label="Увеличить количество"
        >
          +
        </button>
      </div>
      <div className={styles.totalPrice}>
        Итого: <span className={styles.priceValue}>{totalPrice} ₽</span>
      </div>
    </div>
  );
};

export default ProductCounter;
