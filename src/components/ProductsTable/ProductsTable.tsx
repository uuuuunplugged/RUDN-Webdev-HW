import React from 'react';
import type { Product } from '../../types';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductsTable.module.css';

interface ProductsTableProps {
  products: Product[];
  onAddToOrder: (productId: number, quantity: number) => void;
}

const ProductsTable: React.FC<ProductsTableProps> = ({ products, onAddToOrder }) => {
  return (
    <section className={styles.productsWrapper}>
      <h2 className={styles.sectionTitle}>Для любых событий и дорогих вам людей</h2>
      <div className={styles.productsGrid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToOrder={onAddToOrder}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductsTable;
