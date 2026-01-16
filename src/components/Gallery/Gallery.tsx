import React from 'react';
import type { GalleryImage as GalleryImageType } from '../../types';
import GalleryImageComponent from './GalleryImage';
import styles from './Gallery.module.css';

interface GalleryProps {
  images: GalleryImageType[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <section className={styles.gallerySection}>
      <div className={styles.galleryHeader}>
        <h2 className={styles.galleryTitle}>Сделали более 3.000 заказов за 2 года</h2>
        <p className={styles.gallerySubtitle}>
          Посмотрите фото реальных заказов из нашего Instagram
        </p>
      </div>

      <div className={styles.galleryGrid}>
        {images.map((image) => (
          <GalleryImageComponent key={image.id} image={image} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
