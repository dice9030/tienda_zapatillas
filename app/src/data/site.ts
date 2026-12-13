/* =========================================================================
   Datos de la tienda (placeholder hasta que el cliente los confirme)
   ========================================================================= */
export const SITE = {
  name: 'PASO',
  /** Número de WhatsApp en formato internacional, sin "+" ni espacios */
  whatsapp: '51999999999',
  whatsappLabel: '+51 999 999 999',
  email: 'hola@paso.pe',
  address: 'Av. José Larco 123, Miraflores, Lima',
  mapsUrl: 'https://maps.google.com/?q=Av.+Jos%C3%A9+Larco+123+Miraflores+Lima',
  hours: [
    ['Lun – Sáb', '10:00 – 20:00'],
    ['Domingo', '11:00 – 18:00'],
  ] as [string, string][],
  socials: {
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
    facebook: 'https://facebook.com/',
  },
  currency: 'S/',
}

export const NAV_LINKS = [
  { label: 'Drops', target: 'top' },
  { label: 'Hombre', target: 'mas-vendidos', filter: 'hombre' },
  { label: 'Mujer', target: 'mas-vendidos', filter: 'mujer' },
  { label: 'Marcas', target: 'marcas' },
] as const

export const BENEFITS = [
  { icon: 'truck', title: 'Envío gratis en Lima', text: 'Entrega en 24–48 h en Lima Metropolitana por compras desde S/ 199.' },
  { icon: 'package', title: 'Envíos a todo el Perú', text: 'Despachamos a provincias por agencia en 3–5 días hábiles.' },
  { icon: 'refresh', title: 'Cambios en 30 días', text: '¿No te quedó la talla? La cambias sin costo dentro de 30 días.' },
  { icon: 'shield', title: '100 % originales', text: 'Pares nuevos, en caja y con boleta. Nada de réplicas.' },
] as const
