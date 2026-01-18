// validators.ts

export function validateEmail(email: string): boolean {
  const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return regex.test(email);
}

export function validateLogin(login: string): boolean {
  const regex = /^[a-zA-Z]+$/;
  return regex.test(login);
}

export function validatePassword(password: string): boolean {
  const regex = /^[A-Za-z0-9!@#$%^&*()_+={}|[\]:;"'<>,.?~`-]+$/;
  return regex.test(password);
}

export function validateLoginMail(text: string): boolean {
  const regex = /^[^\sА-Яа-яЁё]+$/;
  return regex.test(text);
}

export function validateNumber(text: string): boolean {
  const regex = /^\d+$/;
  return regex.test(text);
}