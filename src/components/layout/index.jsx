import React from 'react';
import Animation from '../animation';

const classes = {
  wrapper: 'p-8 relative max-w-screen-xl xs:p-24 cv-pattern-gutter',
  outerWrapper: 'relative',
  svg: 'hidden fixed transform right-0 top-0 z-0 xl:block',
  gradientStart: 'text-brand-sky',
  gradientMiddle: 'text-brand-periwinkle',
  gradientEnd: 'text-brand-blue',
};

const Layout = ({ children }) => {
  return (
    <div className={classes.outerWrapper}>
      <Animation type='fadeIn'>
        <svg
          className={classes.svg}
          width="404"
          height="100%"
          fill="none"
        >
          <defs>
            {/* The hexagon tile is drawn in white so it can be used as a mask:
                the tiles only decide where ink goes, the gradient decides its
                color. Filling the tile itself with a gradient would restart
                the gradient in every 28x49 tile instead of spanning the panel. */}
            <pattern
              id="5d0dd344-b041-4d26-bec4-8d33ea57ec9b"
              x="0"
              y="0"
              width="28"
              height="49"
              patternUnits="userSpaceOnUse"
            >
              <path fill="#fff" d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.9v12.7l10.99 6.34 11-6.35V17.9l-11-6.34L3 17.9zM0 15l12.98-7.5V0h-2v6.35L0 12.69v2.3zm0 18.5L12.98 41v8h-2v-6.85L0 35.81v-2.3zM15 0v7.5L27.99 15H28v-2.31h-.01L17 6.35V0h-2zm0 49v-8l12.99-7.5H28v2.31h-.01L17 42.15V49h-2z'/>
            </pattern>
            <mask id="hexagon-mask">
              <rect
                width="404"
                height="100%"
                fill="url(#5d0dd344-b041-4d26-bec4-8d33ea57ec9b)"
              />
            </mask>
            {/* Stops take their color from the brand palette in tailwind.config.js */}
            <linearGradient id="hexagon-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" className={classes.gradientStart} stopColor="currentColor" />
              <stop offset="0.55" className={classes.gradientMiddle} stopColor="currentColor" />
              <stop offset="1" className={classes.gradientEnd} stopColor="currentColor" />
            </linearGradient>
            {/* Fades the panel in from its left edge, so it has no hard edge
                next to the text: the hexagons are invisible at the edge and at
                full strength from 60% of the panel width onwards. */}
            <linearGradient id="hexagon-fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.6" stopColor="#fff" stopOpacity="1" />
            </linearGradient>
            <mask id="hexagon-fade-mask">
              <rect width="404" height="100%" fill="url(#hexagon-fade)" />
            </mask>
          </defs>
          <g mask="url(#hexagon-fade-mask)">
            <rect
              width="404"
              height="100%"
              fill="url(#hexagon-gradient)"
              mask="url(#hexagon-mask)"
            />
          </g>
        </svg>
      </Animation>
      <div className={classes.wrapper}>{children}</div>
    </div>
  );
};

export default Layout;
