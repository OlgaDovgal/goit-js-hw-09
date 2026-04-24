let formData = {
  email: '',
  message: '',
};
const messageFormEl = document.querySelector('.feedback-form');
const fillFieldsForm = () => {
  try {
    const formDataFromLs = JSON.parse(
      localStorage.getItem('feedback-form-state')
    );
    if (!formDataFromLs) {
      return;
    }
    formData = {
      email: formDataFromLs.email || '',
      message: formDataFromLs.message || '',
    };
    for (const key in formData) {
      messageFormEl.elements[key].value = formData[key] || '';
    }
  } catch (err) {
    console.log(err);
  }
};
fillFieldsForm();
const onFormFieldInput = event => {
  const { target: formFieldEl } = event;
  const fieldValue = formFieldEl.value.trim();
  const fieldName = formFieldEl.name;
  formData[fieldName] = fieldValue;
  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
};
const onFormSubmit = event => {
  event.preventDefault();
  const { target: formEl } = event;
  const email = formEl.elements.email.value.trim();
  const message = formEl.elements.message.value.trim();
  if (email === '' || message === '') {
    alert('Fill please all fields');
    return;
  }
  console.log({ email, message });
  formEl.reset();
  localStorage.removeItem('feedback-form-state');
  formData = { email: '', message: '' };
};
messageFormEl.addEventListener('input', onFormFieldInput);
messageFormEl.addEventListener('submit', onFormSubmit);
