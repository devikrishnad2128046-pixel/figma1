import heroImage from "../assets/Illustration(1).png";

export default function Hero() {
  return (
    <section className="w-full bg-white px-8 md:px-16 lg:px-20 py-16">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">

        {/* Left Content */}
        <div className="w-full md:w-1/2">

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#191A23] leading-tight mb-8">
            Navigating the
            <br />
            digital landscape
            <br />
            for success
          </h1>

          <p className="text-lg text-[#191A23] leading-relaxed max-w-lg mb-8">
            Our digital marketing agency helps businesses
            grow and succeed online through a range of
            services including SEO, PPC, social media
            marketing, and content creation.
          </p>

          <button className="bg-[#191A23] text-white px-8 py-5 rounded-xl text-lg hover:bg-[#B9FF66] hover:text-black transition duration-300">
            Book a consultation
          </button>

        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 flex justify-center items-center">

          <img
            src={heroImage}
            alt="Positivus Megaphone"
            className="w-full max-w-[600px] h-auto object-contain"
          />

        </div>

      </div>

    </section>
  );
}