import { useState } from 'react';

interface AvatarProps {
  src?: string;
  name: string;
  className?: string;
}

export function Avatar({ src, name, className = 'w-8 h-8 rounded-full' }: AvatarProps) {
  const [errored, setErrored] = useState(false);

  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (!src || errored) {
    return (
      <div
        aria-label={name}
        className={`${className} bg-light-primary/15 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary flex items-center justify-center font-semibold text-label-sm shrink-0 border border-light-outline-variant dark:border-dark-outline-variant`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setErrored(true)}
      className={`${className} object-cover shrink-0 border border-light-outline-variant dark:border-dark-outline-variant`}
    />
  );
}
