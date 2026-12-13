export const STATUS_LABELS = {
  open: 'Đang mở',
  closed: 'Đã đóng',
};

export const formatDateTime = (value) =>
  value ? new Date(value).toLocaleString('vi-VN', { dateStyle: 'medium', timeStyle: 'short' }) : '';
