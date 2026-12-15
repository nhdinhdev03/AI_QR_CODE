/**
 * Visual miniature SVG previews for QR module patterns and finder eyes
 */

/* eslint-disable react/prop-types */
export function DotPatternPreview({ type }) {
  if (type === "dots") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pattern-svg"
      >
        <circle cx="5.5" cy="5.5" r="3.2" fill="currentColor" />
        <circle cx="14.5" cy="5.5" r="3.2" fill="currentColor" />
        <circle cx="5.5" cy="14.5" r="3.2" fill="currentColor" />
        <circle cx="14.5" cy="14.5" r="3.2" fill="currentColor" opacity="0.45" />
      </svg>
    );
  }

  if (type === "rounded") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pattern-svg"
      >
        <rect x="2" y="2" width="6.8" height="6.8" rx="2.2" fill="currentColor" />
        <rect x="11.2" y="2" width="6.8" height="6.8" rx="2.2" fill="currentColor" />
        <rect x="2" y="11.2" width="6.8" height="6.8" rx="2.2" fill="currentColor" />
        <rect
          x="11.2"
          y="11.2"
          width="6.8"
          height="6.8"
          rx="2.2"
          fill="currentColor"
          opacity="0.45"
        />
      </svg>
    );
  }

  if (type === "diamond") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pattern-svg"
      >
        <polygon points="5.5,1.8 9.2,5.5 5.5,9.2 1.8,5.5" fill="currentColor" />
        <polygon points="14.5,1.8 18.2,5.5 14.5,9.2 10.8,5.5" fill="currentColor" />
        <polygon points="5.5,10.8 9.2,14.5 5.5,18.2 1.8,14.5" fill="currentColor" />
        <polygon
          points="14.5,10.8 18.2,14.5 14.5,18.2 10.8,14.5"
          fill="currentColor"
          opacity="0.45"
        />
      </svg>
    );
  }

  // Classic square
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="pattern-svg"
    >
      <rect x="2" y="2" width="6.8" height="6.8" fill="currentColor" />
      <rect x="11.2" y="2" width="6.8" height="6.8" fill="currentColor" />
      <rect x="2" y="11.2" width="6.8" height="6.8" fill="currentColor" />
      <rect
        x="11.2"
        y="11.2"
        width="6.8"
        height="6.8"
        fill="currentColor"
        opacity="0.45"
      />
    </svg>
  );
}

export function EyePatternPreview({ type }) {
  if (type === "circle") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pattern-svg"
      >
        <circle
          cx="10"
          cy="10"
          r="7.5"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <circle cx="10" cy="10" r="3.2" fill="currentColor" />
      </svg>
    );
  }

  if (type === "rounded") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pattern-svg"
      >
        <rect
          x="2.5"
          y="2.5"
          width="15"
          height="15"
          rx="4"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <rect x="6.7" y="6.7" width="6.6" height="6.6" rx="1.8" fill="currentColor" />
      </svg>
    );
  }

  // Sharp square
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="pattern-svg"
    >
      <rect
        x="2.5"
        y="2.5"
        width="15"
        height="15"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <rect x="6.7" y="6.7" width="6.6" height="6.6" fill="currentColor" />
    </svg>
  );
}
