import React from 'react';

interface AfricaIconProps {
  className?: string;
  fill?: string;
}

export const AfricaIcon: React.FC<AfricaIconProps> = ({
  className = "h-8 w-8",
  fill = "currentColor"
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Simplified Africa continent shape */}
      <path d="M50 10 C55 10 60 12 64 15 C68 18 71 22 73 27 C75 32 76 37 78 42 C80 47 82 52 83 57 C84 62 84 67 85 72 C86 77 87 82 86 87 C85 92 82 96 78 98 C74 100 69 100 64 99 C59 98 54 96 49 95 C44 94 39 93 34 91 C29 89 24 86 20 82 C16 78 13 73 11 68 C9 63 8 58 7 53 C6 48 6 43 7 38 C8 33 10 28 13 24 C16 20 20 17 25 15 C30 13 35 12 40 11 C43 10.5 46.5 10 50 10 Z"/>

      {/* Madagascar */}
      <ellipse cx="85" cy="75" rx="3" ry="8" fill={fill} />
    </svg>
  );
};
