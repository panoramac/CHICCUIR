import { useState } from "react";
import HeroImage from "../assets/images/Hero1.png";

export default function RequestWithImageSection() {
  const [image, setImage] = useState<string | null>(null);
  const [size, setSize] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = "212600000000";
    const text = `👤 Name: ${name}%0A📏 Size: ${size}%0A💬 Message: ${message}`;
    const url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, "_blank");
  };

  return (
    <section className="bg-gray-100 mt-10 py-16 px-6 md:px-12">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left image */}
        <div className="flex justify-center">
          <img
            src={HeroImage}
            alt="Dress Preview"
            className="rounded-2xl shadow-lg object-cover w-full max-w-md"
          />
        </div>

        {/* Right form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
        >
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
            Make a Request
          </h2>

          {/* Upload */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Upload an Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm text-gray-600"
            />
            {image && (
              <img
                src={image}
                alt="Preview"
                className="mt-4 rounded-lg shadow-md w-full object-cover"
              />
            )}
          </div>

          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-black focus:outline-none"
              required
            />
          </div>

          {/* Size */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Size</label>
            <input
              type="text"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="e.g. M, L, XL"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-black focus:outline-none"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Additional details..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 focus:ring-2 focus:ring-black focus:outline-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition"
          >
            Send via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
