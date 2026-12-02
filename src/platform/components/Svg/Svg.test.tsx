import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// components
import Svg from './Svg';

const PATH = 'M0 0h10v10H0z';
const VIEW_BOX = '0 0 100 100';

describe('<Svg />', () => {
  it('should render the glyph', () => {
    const { container } = render(<Svg path={PATH} viewBox={VIEW_BOX} />);

    expect(container.querySelector('path')).toHaveAttribute('d', PATH);
  });

  it('should render no pixels until a pixel colour is given', () => {
    const { container } = render(<Svg path={PATH} viewBox={VIEW_BOX} />);

    expect(container.querySelectorAll('rect')).toHaveLength(0);
    expect(container.querySelector('clipPath')).toBeNull();
  });

  it('should clip the pixels to the glyph, so a logo keeps its cut-outs', () => {
    const { container } = render(<Svg path={PATH} pixelColor="#61ffa4" viewBox={VIEW_BOX} />);
    const clipPath = container.querySelector('clipPath');
    const group = container.querySelector('g');

    expect(clipPath?.querySelector('path')).toHaveAttribute('d', PATH);
    expect(group).toHaveAttribute('clip-path', `url(#${clipPath?.id ?? ''})`);
    expect(container.querySelectorAll('g rect').length).toBeGreaterThan(0);
  });

  it('should give each instance its own clip id, so two icons cannot collide', () => {
    const { container } = render(
      <>
        <Svg path={PATH} pixelColor="#61ffa4" viewBox={VIEW_BOX} />
        <Svg path={PATH} pixelColor="#61ffa4" viewBox={VIEW_BOX} />
      </>
    );
    const ids = [...container.querySelectorAll('clipPath')].map(({ id }) => id);

    expect(new Set(ids).size).toBe(2);
  });

  it('should start every pixel hidden, so nothing shows until hover', () => {
    const { container } = render(<Svg path={PATH} pixelColor="#61ffa4" viewBox={VIEW_BOX} />);

    [...container.querySelectorAll('rect')].forEach((rect) => expect(window.getComputedStyle(rect).opacity).toBe('0'));
  });

  it('should settle every pixel on the given colour', () => {
    const { container } = render(<Svg path={PATH} pixelColor="#61ffa4" viewBox={VIEW_BOX} />);

    [...container.querySelectorAll('rect')].forEach((rect) =>
      expect(window.getComputedStyle(rect).fill).toBe('#61ffa4')
    );
  });
});
