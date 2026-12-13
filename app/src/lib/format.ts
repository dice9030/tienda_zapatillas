export const fmt = (n: number) =>
  'S/ ' + n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const pad2 = (n: number) => String(n).padStart(2, '0')
