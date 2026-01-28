export function sanitizeNumericInput(
  value: string,
  allowDecimal: boolean,
  allowNegative: boolean = false
): string {
  // Remove invalid characters
  value = allowDecimal
    ? value.replace(/[^0-9.]/g, '')
    : value.replace(/[^0-9]/g, '');

  // Allow only one minus at the start
  if (allowNegative) {
    value = value.replace(/(?!^)-/g, '');
  } else {
    value = value.replace(/-/g, '');
  }
  
  // Allow only one dot
  if (allowDecimal) {
    const [int, ...rest] = value.split('.');
    value = rest.length ? `${int}.${rest.join('')}` : value;
  }

  // Strip leading zeros (Only keep "0." case)
  if (value !== '0' && !value.startsWith('0.')) {
    value = value.replace(/^0+/, '') || '0';
  }

  return value;
}
