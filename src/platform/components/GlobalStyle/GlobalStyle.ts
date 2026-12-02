import { createGlobalStyle } from 'styled-components';

// components
import RollAnimation from '@/platform/components/RollAnimation';

// defaults
import { palette, typography } from '@/platform/defaults';

// fonts
import VT323RegularTTF from '@/assets/fonts/VT323/VT323-Regular.ttf';
import VT323RegularWOFF from '@/assets/fonts/VT323/VT323-Regular.woff';
import VT323RegularWOFF2 from '@/assets/fonts/VT323/VT323-Regular.woff2';

const GlobalStyle = createGlobalStyle`
  @font-face {
    font-display: swap;
    font-family: "VT323";
    font-style: normal;
    font-weight: 400;
    src:
      url("${VT323RegularWOFF2}") format("woff2"),
      url("${VT323RegularWOFF}") format("woff"),
      url("${VT323RegularTTF}") format("truetype");
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    scroll-behavior: smooth;
  }

  body {
    background-color: ${palette.greyScale.white};
    color: ${palette.greyScale.black};
    font-family: ${typography.primaryFontFamily};
    font-size: 100%;
    margin: 0;
    min-height: 100vh;

    &.roll {
      animation: 3000ms forwards ${RollAnimation};
    }
  }

  #root {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  a,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  span,
  li {
    font-weight: 400;
  }

  a {
    color: ${palette.brand.purple500};
    cursor: pointer;
    font-size: 1.3rem;
    text-decoration: none;
    transition: color 300ms ease-in-out;

    &:hover {
      color: ${palette.brand.green500};
    }

    &:focus-visible {
      outline: 2px solid ${palette.brand.green500};
      outline-offset: 2px;
    }
  }

  button:focus-visible {
    outline: 2px solid ${palette.brand.green500};
    outline-offset: 2px;
  }

  ::selection {
    background-color: ${palette.brand.green300};
    color: ${palette.greyScale.black};
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 1ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 1ms !important;
    }
  }
`;

export default GlobalStyle;
