import type { ElementType, ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  /** "default" is the 80rem institutional container; "narrow" is 46rem text measure. */
  size?: 'default' | 'narrow';
  className?: string;
  as?: ElementType;
}

/**
 * Centered content container. Single responsibility: constrain width and
 * horizontal padding consistently across the site.
 */
export default function Container({ children, size = 'default', className = '', as: Tag = 'div' }: ContainerProps) {
  const widthClass = size === 'narrow' ? 'max-w-measure' : 'max-w-container';
  return (
    <Tag className={`mx-auto w-full ${widthClass} px-6 md:px-10 ${className}`}>{children}</Tag>
  );
}
