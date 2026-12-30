export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const siteConfig = {
  brandName: 'MISSION PROTECT INDIA',
  shortName: 'MPI',
  taglineHi: 'राष्ट्र प्रथम | सुरक्षा सर्वोपरि',
  taglineEn: 'A National Initiative for Security, Unity, Justice & Development',
  disclaimer:
    'Mission Protect India (MPI) is an independent social and ideological initiative. It is not affiliated with, endorsed by, or an official body of the Government of India or any political party unless explicitly documented.',
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'About MPI', path: '/about' },
    { label: 'Our Campaigns', path: '/campaigns' },
    { label: 'Modi Ansh', path: '/modi-ansh' },
    { label: 'National Security', path: '/national-security' },
    { label: 'Our Activities', path: '/activities' },
    { label: 'Media Gallery', path: '/media' },
    { label: 'Events', path: '/events' },
    { label: 'Contact', path: '/contact' },
  ],
  ctaLink: { label: 'Join Us', path: '/join-us' },
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || '',
    phone: import.meta.env.VITE_CONTACT_PHONE?.trim() || '',
    emailPlaceholder: '[PLACEHOLDER: Official MPI Email Address]',
    phonePlaceholder: '[PLACEHOLDER: Official MPI Contact Number]',
    address: null, // Location/map intentionally omitted until verified address is supplied
  },
  socialLinks: [
    {
      name: 'Facebook',
      url: import.meta.env.VITE_SOCIAL_FACEBOOK?.trim() || '',
      placeholderLabel: '[PLACEHOLDER: Official MPI Facebook Page URL]',
    },
    {
      name: 'YouTube',
      url: import.meta.env.VITE_SOCIAL_YOUTUBE?.trim() || '',
      placeholderLabel: '[PLACEHOLDER: Official MPI YouTube Channel URL]',
    },
    {
      name: 'X (Twitter)',
      url: import.meta.env.VITE_SOCIAL_X?.trim() || '',
      placeholderLabel: '[PLACEHOLDER: Official MPI X Handle URL]',
    },
  ],
};
