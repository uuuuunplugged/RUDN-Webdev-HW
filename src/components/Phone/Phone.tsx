import styles from './Phone.module.css';

interface PhoneProps {
  phone: string;
}

function Phone({ phone }: PhoneProps) {
  return <a href={`tel:${phone}`} className={styles.phone}>{phone}</a>;
}

export default Phone;
