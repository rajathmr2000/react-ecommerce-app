import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ImageWithFallback from './ImageWithFallback';

describe('ImageWithFallback', () => {

  const src = 'https://valid-image.com/test.jpg';
  const fallbackSrc = 'https://fallback-image.com/fallback.jpg';
  const alt = 'Test Image';

  it('renders image with given src', () => {
    render(<ImageWithFallback src={src} fallbackSrc={fallbackSrc} alt={alt} />);
    const img = screen.getByAltText(alt);
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', src);
  });

  it('uses fallbackSrc when image fails to load', () => {
    render(<ImageWithFallback src={src} fallbackSrc={fallbackSrc} alt={alt} />);
    const img = screen.getByAltText(alt);

    // Simulate error event
    fireEvent.error(img);

    expect(img).toHaveAttribute('src', fallbackSrc);
  });

});
