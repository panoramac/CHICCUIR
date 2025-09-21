import HeroImage from "../assets/images/Hero2.jpg";

export default function Hero() {
  return (
    <section className="pt-24 md:pt-32 bg-gray-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12">
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Créez <br /> Votre <span className="text-black">Veste en Cuir</span> <br /> Unique
          </h1>
          <p className="text-gray-600 max-w-lg">
            Personnalisez votre veste en cuir selon vos envies : couleurs, motifs,
            broderies et plus encore. Exprimez votre style et portez une pièce unique.
          </p>
          <a href="" className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition">
            Personnaliser Maintenant
          </a>
        </div>

        {/* Right Image */}
       <div className="flex-1 flex justify-center mt-10 md:mt-0">
<img
src={HeroImage}
alt="Veste en cuir personnalisée"
className="rounded-lg shadow-lg max-w-md md:max-w-lg"
/>
</div>
      </div>
    </section>
  );
}