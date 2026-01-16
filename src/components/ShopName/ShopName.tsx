import styles from './ShopName.module.css';

interface ShopNameProps {
  name: string;
}

function ShopName({ name }: ShopNameProps) {
  return <h1 className={styles.shopName}>{name}</h1>;
}

export default ShopName;
