import React from 'react';
import type { GalleryImage as GalleryImageType } from '../../types';
import styles from './GalleryImage.module.css';

interface GalleryImageProps {
  image: GalleryImageType;
}

const GalleryImage: React.FC<GalleryImageProps> = ({ image }) => {
  return (
    <img
      src={image.url}
      alt={image.altText}
      className={styles.galleryImage}
    />
  );
};

export default GalleryImage;
