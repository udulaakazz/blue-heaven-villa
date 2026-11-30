export const villaName = 'Blue Heaven Villa';
export const villaPhone = '+94 74 131 9409';
export const villaPhoneDigits = villaPhone.replace(/\D/g, '');
export const villaEmail = 'hello@blueheaven.com.lk';
export const villaAddress = {
  addressLocality: 'Ahangama',
  postalCode: '80650',
  addressCountry: 'LK',
};
export const villaInstagramUrl = 'https://www.instagram.com/blue_heaven.ahangama';
export const villaWhatsAppUrl = `https://wa.me/${villaPhoneDigits}`;

export function villaWhatsAppMessageUrl(message: string) {
  return `${villaWhatsAppUrl}?text=${encodeURIComponent(message)}`;
}
