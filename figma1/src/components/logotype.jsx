export default function Logotypes() {
  return (
    <section className="w-full bg-white py-8">
      <div className="flex items-center justify-between gap-10 px-10">

        {/* Amazon */}
        <div className="flex items-center">
          <svg viewBox="0 0 100 35" className="w-24 h-10">
            <path
              d="M5 10 Q45 40 90 12"
              fill="none"
              stroke="#FF9900"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M78 8 L90 12 L82 21"
              fill="none"
              stroke="#FF9900"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Dribbble */}
        <h2 className="text-3xl font-bold italic text-[#171333]">
          dribbble
        </h2>

        {/* HubSpot */}
        <h2 className="text-3xl font-semibold text-[#526b80]">
          HubS<span className="text-[#f47755]">p</span>t
        </h2>

        {/* Netflix */}
        <h2 className="text-3xl font-extrabold text-[#E50914]">
          NETFLIX
        </h2>

        {/* Zoom */}
        <h2 className="text-4xl font-bold text-[#2D8CFF]">
          zoom
        </h2>

      </div>
    </section>
  );
}