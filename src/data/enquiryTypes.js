// Enquiry types for the contact form. Each `value` is sent with the form so
// submissions can be routed (restoration, partnership, products, media…).
// `/contact?type=<value>` preselects one.
export const enquiryTypes = [
  { value: 'restoration', label: 'A restoration project or seedlings' },
  { value: 'partnership', label: 'A partnership or funding' },
  { value: 'consultancy', label: 'Consultancy services' },
  { value: 'products', label: 'Products, or the TereBra Botanicals waitlist' },
  { value: 'courses', label: 'TereBra Shule courses' },
  { value: 'wellness', label: 'TereBra Wellness activities and centres' },
  { value: 'research', label: 'Research collaboration' },
  { value: 'media', label: 'Media' },
  { value: 'other', label: 'Something else' },
]
