type FeatureIconProps = {
  name: "pencil" | "camera" | "folder" | "refresh" | "clip" | "sticky" | "share" | "relax" | "heart";
  className?: string;
};

const icons: Record<FeatureIconProps["name"], React.ReactNode> = {
  pencil: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28.5 6.5L33.5 11.5L13.5 31.5L7 33L8.5 26.5L28.5 6.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 10L30 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8.5 26.5L13.5 31.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  camera: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="12" width="32" height="22" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M15 12L17 7H23L25 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="23" r="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="23" r="2.5" fill="currentColor" />
    </svg>
  ),
  folder: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 12C4 10.3431 5.34315 9 7 9H15L19 13H33C34.6569 13 36 14.3431 36 16V31C36 32.6569 34.6569 34 33 34H7C5.34315 34 4 32.6569 4 31V12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 18H36" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  refresh: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 20C32 26.6274 26.6274 32 20 32C13.3726 32 8 26.6274 8 20C8 13.3726 13.3726 8 20 8C24.4183 8 28.2355 10.4683 30.2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 8V14H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  clip: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 18L16 30C14.3431 31.6569 11.6569 31.6569 10 30C8.34315 28.3431 8.34315 25.6569 10 24L24 10C25.1046 8.89543 26.8954 8.89543 28 10C29.1046 11.1046 29.1046 12.8954 28 14L16 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8V4H28V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  sticky: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="28" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M6 16H34" stroke="currentColor" strokeWidth="2" />
      <path d="M13 22H27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <path d="M13 27H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <circle cx="32" cy="28" r="5" fill="currentColor" opacity="0.2" />
      <path d="M30 28L32 30L34 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  share: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="28" cy="10" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="20" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="28" cy="30" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M15.5 18L24.5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M15.5 22L24.5 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  relax: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 30C10 30 12 24 20 24C28 24 30 30 30 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 18C8 18 10 20 14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 18C26 18 28 20 32 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="18" r="12" stroke="currentColor" strokeWidth="2" />
      <path d="M16 16V15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 16V15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M17 21C17 21 18.5 23 20 23C21.5 23 23 21 23 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  heart: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 34L17.5 31.7C10 25 5 20.4 5 14.8C5 10.2 8.7 6.5 13.25 6.5C15.8 6.5 18.25 7.7 20 9.6C21.75 7.7 24.2 6.5 26.75 6.5C31.3 6.5 35 10.2 35 14.8C35 20.4 30 25 22.5 31.7L20 34Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
};

export function FeatureIcon({ name, className = "" }: FeatureIconProps) {
  return (
    <div className={`inline-flex items-center justify-center rounded-xl bg-accent/50 p-3 text-primary ${className}`}>
      {icons[name]}
    </div>
  );
}
