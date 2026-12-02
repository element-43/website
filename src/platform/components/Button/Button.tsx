import { type FC } from 'react';
import { Link } from 'react-router';
import styled from 'styled-components';

// components
import ButtonOverlay from './components/ButtonOverlay';

// types
import type { Props } from './types';

// utilities
import { createButtonStyles } from './utilities';
import getRandomString from '@/platform/utilities/getRandomString';

// Generated once per module so the hover rules below can target this button's overlay and nothing else.
const overlayClassName = `button-overlay-${getRandomString(5)}`;

const StyledAnchor = styled.a<{ $variant: Props['variant'] }>`
  ${({ $variant = 'primary' }) => createButtonStyles($variant, overlayClassName)}
`;
const StyledButton = styled.button<{ $variant: Props['variant'] }>`
  ${({ $variant = 'primary' }) => createButtonStyles($variant, overlayClassName)}
`;
const StyledLink = styled(Link)<{ $variant: Props['variant'] }>`
  ${({ $variant = 'primary' }) => createButtonStyles($variant, overlayClassName)}
`;

/**
 * A chunky, square button. Renders a router `<Link>` when given `to`, an `<a>` when given `href`, and a
 * `<button>` otherwise.
 */
const Button: FC<Props> = ({
  children,
  className,
  href,
  onClick,
  target,
  to,
  type = 'button',
  variant = 'primary',
}) => {
  const overlay = <ButtonOverlay className={overlayClassName} variant={variant} />;

  if (to) {
    return (
      <StyledLink $variant={variant} className={className} onClick={onClick} to={to}>
        {overlay}
        {children}
      </StyledLink>
    );
  }

  if (href) {
    return (
      <StyledAnchor
        $variant={variant}
        className={className}
        href={href}
        onClick={onClick}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        target={target}
      >
        {overlay}
        {children}
      </StyledAnchor>
    );
  }

  return (
    <StyledButton $variant={variant} className={className} onClick={onClick} type={type}>
      {overlay}
      {children}
    </StyledButton>
  );
};

export default Button;
