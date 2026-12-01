export function getAvailabilityMeta(availability) {
  switch (availability) {
    case 'in-stock':
      return {
        label: 'Confirmed Available',
        tone: 'success',
      };
    case 'lead-time':
      return {
        label: 'Sourced to Order',
        tone: 'neutral',
      };
    case 'enquiry':
    default:
      return {
        label: 'Confirm Availability on Enquiry',
        tone: 'enquiry',
      };
  }
}

export function formatFileSize(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
