const paths = {
  leaf: <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l8-8" />,
  spice: <><path d="M12 3c3 3 5 6 3.5 9.5C14.5 15 12 16 12 19c0-3-2.500-4-3.500-6.500C7 9 9 6 12 3z" /><path d="M12 12v9" /></>,
  chef: <><path d="M7 14a4 4 0 1 1 1-7.700A4 4 0 0 1 16 6a4 4 0 0 1 1 7.900V19H7z" /><path d="M7 16h10" /></>,
  sofa: <><path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" /><path d="M3 15a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v4H3z" /></>,
  pin: <><path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></>,
  phone: <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.500" cy="6.500" r="1" /></>,
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
  youtube: <><rect x="2.500" y="5.500" width="19" height="13" rx="4" /><path d="m10 9.500 5 2.500-5 2.500z" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  star: <path d="m12 3 2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" />,
};

export default function Icon({ name, size = 22, filled = false, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
