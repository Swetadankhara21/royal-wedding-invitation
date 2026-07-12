export function telLink(phoneNumber: string) {
  return `tel:${phoneNumber.replace(/[^+\d]/g, '')}`;
}

export function whatsappLink(number: string, message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${number.replace(/[^0-9]/g, '')}?text=${text}`;
}

export function mapLink(url: string) {
  return url;
}
