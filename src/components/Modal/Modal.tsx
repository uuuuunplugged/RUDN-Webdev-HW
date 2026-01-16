import React, { useState, useEffect } from 'react';
import styles from './Modal.module.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: OrderFormData) => void;
}

export interface OrderFormData {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  callTime: string;
  policy: boolean;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    phoneNumber: '',
    emailAddress: '',
    callTime: '',
    policy: false,
  });

  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const checkValidity = () => {
      const nameFilled = formData.fullName.trim().length >= 2;
      const phoneFilled = /^\+?\d{7,15}$/.test(formData.phoneNumber.trim());
      const policyChecked = formData.policy;
      
      setIsFormValid(nameFilled && phoneFilled && policyChecked);
    };
    
    checkValidity();
  }, [formData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onSubmit(formData);
      onClose();
      setFormData({
        fullName: '',
        phoneNumber: '',
        emailAddress: '',
        callTime: '',
        policy: false,
      });
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalBackdrop} onClick={handleBackdropClick}>
      <div className={styles.modalContainer} role="dialog" aria-modal="true">
        <button
          className={styles.modalClose}
          onClick={onClose}
          aria-label="Закрыть окно"
        >
          &times;
        </button>
        <div className={styles.modalHead}>
          <h3 className={styles.modalTitle}>
            Чтобы сделать заказ, расскажите нам о себе
          </h3>
        </div>
        <form id="formRequest" onSubmit={handleSubmit} noValidate>
          <div className={styles.inputRows}>
            <input
              type="text"
              name="fullName"
              placeholder="имя"
              value={formData.fullName}
              onChange={handleInputChange}
              required
              minLength={2}
            />
            <input
              type="tel"
              name="phoneNumber"
              placeholder="номер телефона"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              required
              pattern="^\+?\d{7,15}$"
            />
            <input
              type="email"
              name="emailAddress"
              placeholder="электронная почта"
              value={formData.emailAddress}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="callTime"
              placeholder="Удобное для звонка время"
              value={formData.callTime}
              onChange={handleInputChange}
            />
          </div>

          <p className={styles.modalDesc}>
            Мы перезвоним вам в удобное время, чтобы уточнить ваши пожелания
          </p>
          
          <label className={styles.privacyAgree}>
            <input
              type="checkbox"
              name="policy"
              checked={formData.policy}
              onChange={handleInputChange}
            />
            Нажимая на кнопку, вы соглашаетесь с условиями обработки персональных данных
          </label>
          
          <button
            type="submit"
            className={`${styles.modalSubmit} ${isFormValid ? styles.active : ''}`}
            disabled={!isFormValid}
          >
            Сделать заказ
          </button>
        </form>
      </div>
    </div>
  );
};

export default Modal;
