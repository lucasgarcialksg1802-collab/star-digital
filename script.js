'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    });
  });
}

const contactForm = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');
const emailSendLink = document.querySelector('#email-send-link');

const fields = {
  name: document.querySelector('#name'),
  email: document.querySelector('#email'),
  message: document.querySelector('#message')
};

function setFieldError(fieldName, message) {
  const field = fields[fieldName];
  const errorElement = document.querySelector(`#${fieldName}-error`);
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
  errorElement.textContent = message;
}

function validateForm() {
  let isValid = true;
  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const message = fields.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  setFieldError('name', '');
  setFieldError('email', '');
  setFieldError('message', '');

  if (name.length < 2) {
    setFieldError('name', 'Informe seu nome (pelo menos 2 caracteres).');
    isValid = false;
  }
  if (!emailPattern.test(email)) {
    setFieldError('email', 'Informe um endereço de e-mail válido.');
    isValid = false;
  }
  if (message.length < 10) {
    setFieldError('message', 'Escreva uma mensagem com pelo menos 10 caracteres.');
    isValid = false;
  }

  return isValid;
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = '';
    emailSendLink.hidden = true;

    if (!validateForm()) {
      feedback.textContent = 'Revise os campos destacados antes de continuar.';
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const message = fields.message.value.trim();
    const subject = encodeURIComponent(`Contato pelo site — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`
    );

    emailSendLink.href = `mailto:contato@stardigital.com?subject=${subject}&body=${body}`;
    emailSendLink.hidden = false;
    feedback.textContent = 'Tudo certo! Seus dados foram validados. Clique no link abaixo para abrir seu aplicativo de e-mail e concluir o envio.';
    emailSendLink.focus();
  });
}

const yearElement = document.querySelector('#current-year');
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
