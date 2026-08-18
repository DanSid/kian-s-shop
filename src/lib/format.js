export const cedi = (value) =>
  '₵' + Number(value).toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const cediShort = (value) =>
  '₵' + Number(value).toLocaleString('en-GH', { maximumFractionDigits: 0 });

export const cx = (...parts) => parts.filter(Boolean).join(' ');
