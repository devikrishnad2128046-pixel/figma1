function HeroImage() {
  return (
    <>
      <svg viewBox="0 0 400 300">
        <ellipse
          cx="200" cy="150" rx="155" ry="65"
          fill="none" stroke="#111"
          transform="rotate(25 200 150)"
        />

        <ellipse
          cx="200" cy="150" rx="155" ry="85"
          fill="none" stroke="#111"
          transform="rotate(-25 200 150)"
        />

        <path
          d="M110 130 L200 85 L230 165 L140 205 Z"
          fill="#B9FF66" stroke="#111" strokeWidth="3"
        />

        <path
          d="M200 85 L275 55 L275 195 L230 165 Z"
          fill="white" stroke="#111" strokeWidth="3"
        />

        <path d="M110 130 L140 205 L165 192 L145 115 Z" fill="black" />
        <path d="M155 200 L185 255 L205 248 L178 190" fill="black" />

        <circle cx="80" cy="60" r="15" fill="black" />
        <circle cx="110" cy="85" r="8" fill="#B9FF66" />
        <circle cx="320" cy="230" r="10" fill="#B9FF66" />

        <path d="M80 245 L95 260 L110 245 L95 230 Z" fill="black" />
      </svg>

      <div className="floating-icon heart">♥</div>
      <div className="floating-icon share">↗</div>
      <div className="floating-icon play">▶</div>
      <div className="floating-icon location">●</div>
    </>
  );
}

export default HeroImage;