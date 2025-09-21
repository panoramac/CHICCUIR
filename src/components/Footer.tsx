export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 p-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start">
        {/* Left Side: Logo & CTA */}
        <div className="space-y-4 max-w-md">
          <div className="text-5xl font-bold tracking-widest">CHICCUIR</div>
          <p className="uppercase text-gray-400 text-sm">Take your first step today</p>
          <h3 className="text-2xl md:text-3xl font-extrabold">Start Your Transformation</h3>
          <button className="mt-4 px-8 py-3 bg-white text-black rounded-md font-semibold hover:bg-gray-200 transition">
            Get Started
          </button>
        </div>

        {/* Right Side: Social Icons */}
        <div className="flex space-x-6 mt-6 md:mt-0">
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YouTube" className="w-7" /></a>
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png" alt="Instagram" className="w-7" /></a>
          <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/3046/3046126.png" alt="TikTok" className="w-7" /></a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-8 pt-4 container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} <span className="font-semibold">CHICCUIR</span>. All rights reserved.</p>
        <div className="flex space-x-6 mt-2 md:mt-0">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}
