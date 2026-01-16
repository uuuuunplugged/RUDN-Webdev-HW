import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.linksRow}>
          <a href="#" className={styles.footerLink}>
            Согласие на обработку данных
          </a>
          <a href="#" className={styles.footerLink}>
            Служба поддержки
          </a>
          <a href="#" className={styles.footerLink}>
            Политика конфиденциальности
          </a>
        </div>
        <div className={styles.copyright}>
          © nazvaniesaita.ru, {currentYear} | Название компании или ИП ОΟΓΡΗ 0000000000000
        </div>
      </div>
    </footer>
  );
};

export default Footer;
