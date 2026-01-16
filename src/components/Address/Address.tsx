import styles from './Address.module.css';

interface AddressProps {
  address: string;
}

function Address({ address }: AddressProps) {
  return <p className={styles.address}>{address}</p>;
}

export default Address;
