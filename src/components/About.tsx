import HeroImage from "../assets/images/hero3.jpg";
export default function About() {
  return (
    <section className="py-20 bg-gray-50 p-20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="flex justify-center md:justify-start">
          <img
            src={HeroImage}
            alt="About us"
            className="rounded-2xl shadow-lg w-full max-w-md object-cover"
          />
        </div>

        {/* Texte */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            About Our Brand
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            At Shop.co, we believe fashion should be accessible, stylish, and
            sustainable. Our mission is to bring you the best trends while
            keeping comfort and quality in mind. Every piece is thoughtfully
            curated to align with your personal style and everyday life.
          </p>
          <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}