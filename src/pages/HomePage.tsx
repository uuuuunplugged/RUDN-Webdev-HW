import React, { useState } from 'react';
import Header from '../components/Header/Header';
import ProductsTable from '../components/ProductsTable/ProductsTable';
import Gallery from '../components/Gallery/Gallery';
import Footer from '../components/Footer/Footer';
import Modal from '../components/Modal/Modal';
import type { OrderFormData } from '../components/Modal/Modal';
import type { Product, GalleryImage } from '../types';
import styles from './HomePage.module.css';
import catalogImage1 from '../assets/images/catalog/muffin-catalog (1).png';
import catalogImage2 from '../assets/images/catalog/muffin-catalog (2).png';
import catalogImage3 from '../assets/images/catalog/muffin-catalog (3).png';
import catalogImage4 from '../assets/images/catalog/muffin-catalog (4).png';
import catalogImage5 from '../assets/images/catalog/muffin-catalog (5).png';
import catalogImage6 from '../assets/images/catalog/muffin-catalog (6).png';
import catalogImage7 from '../assets/images/catalog/muffin-catalog (7).png';
import catalogImage8 from '../assets/images/catalog/muffin-catalog (8).png';
import catalogImage9 from '../assets/images/catalog/muffin-catalog (9).png';
import galleryImage1 from '../assets/images/gallery/muffin (1).png';
import galleryImage2 from '../assets/images/gallery/muffin (2).png';
import galleryImage3 from '../assets/images/gallery/muffin (3).png';
import galleryImage4 from '../assets/images/gallery/muffin (4).png';
import galleryImage5 from '../assets/images/gallery/muffin (5).png';
import galleryImage6 from '../assets/images/gallery/muffin (6).png';
import galleryImage7 from '../assets/images/gallery/muffin (7).png';
import galleryImage8 from '../assets/images/gallery/muffin (8).png';
import galleryImage9 from '../assets/images/gallery/muffin (9).png';

const HomePage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Array<{productId: number, quantity: number}>>([]);

  const products: Product[] = [
    {
      id: 1,
      name: 'Кремовый замок',
      description: 'Нежный крем любого цвета на выбор, ванильная основа',
      price: 150,
      imageUrl: catalogImage1,
      altText: 'Кремовый замок',
    },
    {
      id: 2,
      name: 'Малиновый рай',
      description: 'Воздушный крем, темная основа и ягода малины',
      price: 150,
      imageUrl: catalogImage2,
      altText: 'Малиновый рай',
    },
    {
      id: 3,
      name: 'Фейерверк',
      description: 'Разноцветный крем, с бисквитной основой',
      price: 150,
      imageUrl: catalogImage3,
      altText: 'Фейерверк',
    },
    {
      id: 4,
      name: 'Мыс безумия',
      description: 'Разноцветная основа, стружка и нежный крем',
      price: 150,
      imageUrl: catalogImage4,
      altText: 'Мыс безумия',
    },
    {
      id: 5,
      name: 'Шоколадный мир',
      description: 'Ореховая стружка, нежный крем и шоколадная основа',
      price: 150,
      imageUrl: catalogImage5,
      altText: 'Шоколадный мир',
    },
    {
      id: 6,
      name: 'Слезы дракона',
      description: 'Нежный крем любого цвета на выбор, вафельная основа',
      price: 150,
      imageUrl: catalogImage6,
      altText: 'Слезы дракона',
    },
    {
      id: 7,
      name: 'Летняя фантазия',
      description: 'Украшения в форме сердец, для любимого человека',
      price: 150,
      imageUrl: catalogImage7,
      altText: 'Летняя фантазия',
    },
    {
      id: 8,
      name: 'Облачная сказка',
      description: 'Светлая основа, нежный крем со стружкой сверху',
      price: 150,
      imageUrl: catalogImage8,
      altText: 'Облачная сказка',
    },
    {
      id: 9,
      name: 'Темный рыцарь',
      description: 'Темная основа, нежный крем и вкусные шарики',
      price: 150,
      imageUrl: catalogImage9,
      altText: 'Темный рыцарь',
    },
  ];

  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      url: galleryImage1,
      altText: 'Фото заказа',
    },
    {
      id: 2,
      url: galleryImage2,
      altText: 'Фото заказа',
    },
    {
      id: 3,
      url: galleryImage3,
      altText: 'Фото заказа',
    },
    {
      id: 4,
      url: galleryImage4,
      altText: 'Фото заказа',
    },
    {
      id: 5,
      url: galleryImage5,
      altText: 'Фото заказа',
    },
    {
      id: 6,
      url: galleryImage6,
      altText: 'Фото заказа',
    },
    {
      id: 7,
      url: galleryImage7,
      altText: 'Фото заказа',
    },
    {
      id: 8,
      url: galleryImage8,
      altText: 'Фото заказа',
    },
    {
      id: 9,
      url: galleryImage9,
      altText: 'Фото заказа',
    },
  ];

  const handleAddToOrder = (productId: number, quantity: number) => {
    setCurrentOrder(prev => {
      const existingItem = prev.find(item => item.productId === productId);
      if (existingItem) {
        return prev.map(item =>
          item.productId === productId ? { ...item, quantity } : item
        );
      }
      return [...prev, { productId, quantity }];
    });
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitOrder = (formData: OrderFormData) => {
    console.log('Order submitted:', {
      customerInfo: formData,
      orderItems: currentOrder,
    });
    alert('Ваш заказ принят!');
    setCurrentOrder([]);
  };

  const totalItems = currentOrder.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.mainContent}>
        <div className={styles.contentBox}>
          <ProductsTable
            products={products}
            onAddToOrder={handleAddToOrder}
          />
        </div>
        <Gallery images={galleryImages} />
        {totalItems > 0 && (
          <button
            className={styles.orderSummaryBtn}
            onClick={handleOpenModal}
          >
            Оформить заказ ({totalItems} {totalItems === 1 ? 'товар' : totalItems < 5 ? 'товара' : 'товаров'})
          </button>
        )}
      </main>
      <Footer />
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitOrder}
      />
    </div>
  );
};

export default HomePage;
