import { cn } from '../../lib/utils';

export function InfiniteSlider({
  children,
  className,
  direction = 'vertical',
  speed = 30,
  speedOnHover = 15,
}) {
  return (
    <div
      aria-label="Scrolling customer testimonials"
      className={cn('infinite-slider', direction === 'horizontal' && 'infinite-slider--horizontal', className)}
      style={{
        '--infinite-duration': `${900 / Math.max(speed, 1)}s`,
        '--infinite-hover-duration': `${900 / Math.max(speedOnHover, 1)}s`,
      }}
    >
      <div className="infinite-slider__track">
        {[0, 1].map((copy) => (
          <div className="infinite-slider__group" key={copy} aria-hidden={copy === 1 || undefined}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

export default InfiniteSlider;
