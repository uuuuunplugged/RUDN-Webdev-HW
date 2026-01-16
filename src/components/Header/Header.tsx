import React from 'react';
import ShopName from '../ShopName/ShopName';
import Address from '../Address/Address';
import Phone from '../Phone/Phone';
import styles from './Header.module.css';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <ShopName name="Сладкий сундук" />
        <div className={styles.contactInfo}>
          <Address address="г. Санкт-Петербург, ул. Куйбышева 31" />
          <Phone phone="8 (812) 844-95-49" />
        </div>
      </div>
    </header>
  );
};

export default Header;
