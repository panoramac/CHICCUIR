export default function Newsletter() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-6 text-center md:text-left">
        <div className="bg-black text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between shadow-lg">
          {/* Text */}
          <div className="mb-6 md:mb-0 md:w-1/2">
            <h2 className="text-3xl font-extrabold mb-2">
              Stay up to date
            </h2>
            <p className="text-gray-300 text-sm">
              Subscribe to our newsletter and never miss our latest offers.
            </p>
          </div>

          {/* Form */}
          <form className="flex w-full md:w-1/2 max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-50  flex-1 px-4 py-3 rounded-l-xl text-gray-800 focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gray-200 text-black font-semibold rounded-r-xl hover:bg-gray-100 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}