const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModalBtn');
const formRequest = document.getElementById('formRequest');
const openModalBtns = document.querySelectorAll('.openModalBtn');
const sendOrderBtn = document.getElementById('sendOrder');
const policyCheckbox = document.getElementById('policyBox');

function checkFormValidity() {
  const nameFilled = formRequest.fullName.value.trim().length >= 2;
  const phoneFilled = /^\+?\d{7,15}$/.test(formRequest.phoneNumber.value.trim());
  const policyChecked = policyCheckbox.checked;

  if (nameFilled && phoneFilled && policyChecked) {
    sendOrderBtn.disabled = false;
    sendOrderBtn.classList.add('active');
  } else {
    sendOrderBtn.disabled = true;
    sendOrderBtn.classList.remove('active');
  }
}

openModalBtns.forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    modalBackdrop.classList.remove('is-hidden');
    document.body.style.overflow = 'hidden';
  });
});

closeModalBtn.addEventListener('click', () => {
  modalBackdrop.classList.add('is-hidden');
  formRequest.reset();
  checkFormValidity();
  document.body.style.overflow = '';
});

modalBackdrop.addEventListener('click', e => {
  if (e.target === modalBackdrop) {
    modalBackdrop.classList.add('is-hidden');
    formRequest.reset();
    checkFormValidity();
    document.body.style.overflow = '';
  }
});

formRequest.addEventListener('input', checkFormValidity);

formRequest.addEventListener('submit', e => {
  e.preventDefault();
  alert('Ваш заказ принят!');
  modalBackdrop.classList.add('is-hidden');
  formRequest.reset();
  checkFormValidity();
  document.body.style.overflow = '';
});