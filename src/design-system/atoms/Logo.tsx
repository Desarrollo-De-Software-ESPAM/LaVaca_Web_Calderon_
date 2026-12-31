import './Logo.scss';

interface LogoProps {
  size?: number;
}

// Decorativo: siempre acompaña al nombre "LaVaca" escrito.
// public/favicon.svg es el mismo dibujo para la pestaña del navegador.
function Logo({ size = 40 }: LogoProps) {
  return (
    <svg
      className="logo"
      viewBox="0 0 96 96"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <circle className="logo__coin" cx="48" cy="17" r="13" />
      <circle className="logo__coin-ring" cx="48" cy="17" r="8.5" />
      <path
        className="logo__horns"
        d="M27 42Q12 38 13 20Q27 23 36 36ZM69 42Q84 38 83 20Q69 23 60 36Z"
      />
      <ellipse
        className="logo__skin"
        cx="14"
        cy="52"
        rx="12"
        ry="7"
        transform="rotate(18 14 52)"
      />
      <ellipse
        className="logo__skin"
        cx="82"
        cy="52"
        rx="12"
        ry="7"
        transform="rotate(-18 82 52)"
      />
      <rect className="logo__skin" x="22" y="30" width="52" height="60" rx="24" />
      <rect className="logo__light" x="33" y="35" width="30" height="5" rx="2.5" />
      <circle className="logo__light" cx="37" cy="54" r="4" />
      <circle className="logo__light" cx="59" cy="54" r="4" />
      <ellipse className="logo__snout" cx="48" cy="77" rx="25" ry="14" />
      <ellipse className="logo__skin" cx="39" cy="76" rx="3" ry="4" />
      <ellipse className="logo__skin" cx="57" cy="76" rx="3" ry="4" />
    </svg>
  );
}

export default Logo;
