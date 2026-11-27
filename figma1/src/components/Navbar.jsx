export default function Navbar() {
  return (
   <nav className="w-full bg-white text-[#191A23] px-8 md:px-16 py-5">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold text-white">✦</span>
          <h1 className="text-3xl font-bold text-white">
            Positivus
          </h1>
        </div>

        
        <div className="hidden md:flex items-center gap-8">

          <a href="#" className="hover:text-[#B9FF66]">About us</a>

          <a href="#" className="hover:text-[#B9FF66]">Services</a>

          <a href="#" className="hover:text-[#B9FF66]">Use Cases</a>

          <a href="#" className="hover:text-[#B9FF66]">Pricing</a>

          <a href="#" className="hover:text-[#B9FF66]">Blog</a>

        </div>

        <button className="border-2 border-[#191A23] rounded-xl px-7 py-4 text-[#191A23] bg-white hover:bg-[#191A23] hover:text-white transition duration-300">
  Request a quote
</button>

      </div>

    </nav>
  );
}