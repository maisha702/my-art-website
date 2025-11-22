import React, { useState } from "react";
import CommonNavbar from "../component/commonNavbar";
import Footer from "../component/Footer";
import { useNavigate } from "react-router-dom";
import ArtModal from "../component/ArtModal";

// Import images
import blooming from "../assets/artworks/art1.jpg";
import blueWave from "../assets/artworks/art2.jpg";
import ocean from "../assets/artworks/art3.jpg";
import royal from "../assets/artworks/art4.jpg";
import peace from "../assets/artworks/art5.jpg";
import waterfall from "../assets/artworks/art6.jpg";
import mustardField from "../assets/artworks/art7.jpg";
import devine from "../assets/artworks/art8.jpg";

function Gallery() {
  const navigate = useNavigate();
  const [selectedArt, setSelectedArt] = useState(null);

  const artworks = [
    {
      id: 1,
      name: "Blooming",
      price: "BDT 1300",
      image: blooming,
      medium: "Textured-Acrylic on canvas",
      size: "12 x 12 inch",
    },
    {
      id: 2,
      name: "Blue Wave",
      price: "BDT 2500",
      image: blueWave,
      medium: "Acrylic on canvas",
      size: "12 x 16 inch",
    },
    {
      id: 3,
      name: "Ocean",
      price: "BDT 1000",
      image: ocean,
      medium: "Mixed media",
      size: "12 x 12 cm",
    },
    {
      id: 4,
      name: "Royal",
      price: "BDT 2800",
      image: royal,
      medium: "Textured-Acrylic on canvas",
      size: "22 x 24 inch",
      description: "Arabic callygraphy of 'Aytul-kursi.",
    },
    {
      id: 5,
      name: "Peace",
      price: "BDT 1800",
      image: peace,
      medium: "Acrylic on canvas",
      size: "20 x 22 inch",
      description: "Arabic callygraphy of 'Aytul-kursi'.",
    },
    {
      id: 6,
      name: "Waterfall",
      price: "BDT 1000",
      image: waterfall,
      medium: "Acrylic on canvas",
      size: "12 x 12 inch",
    },
    {
      id: 7,
      name: "Mustard Field",
      price: "BDT 1200",
      image: mustardField,
      medium: "Textured-Acrylic on canvas",
      size: "12 x 18 inch",
    },
    {
      id: 8,
      name: "Devine",
      price: "BDT 800",
      image: devine,
      medium: "Acrylic on canvas",
      size: "8 x 10 inch",
      description:
        "Arabic callygraphy of 'Hasbunallahu wa ni'mal wakeel' means - Allah is sufficient for us, and He is the best Disposer of affairs.",
    },
  ];

  // localStorage helpers
  const readCart = () => {
    try {
      const raw = localStorage.getItem("cart_items");
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  const saveCart = (cart) => {
    try {
      localStorage.setItem("cart_items", JSON.stringify(cart));
    } catch (err) {
      console.error(err);
    }
  };

  const addToCart = (art) => {
    const cart = readCart();
    const idx = cart.findIndex((c) => c.id === art.id);

    if (idx === -1) {
      cart.push({ ...art, qty: 1 });
      saveCart(cart);
      alert(`${art.name} added to cart (Qty: 1)`);
    } else {
      cart[idx].qty = (cart[idx].qty || 1) + 1;
      saveCart(cart);
      alert(`${art.name} quantity updated (Qty: ${cart[idx].qty})`);
    }
  };

  const buyNow = (art) => {
    const item = { ...art, qty: art.qty || 1 };
    navigate("/place-order", { state: { items: [item], from: "gallery" } });
  };

  const renderCard = (art) => (
    <div
      key={art.id}
      className="bg-[#EADCF6] rounded-2xl p-4 shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 flex flex-col items-center w-full max-w-md"
    >
      <button
        onClick={() => setSelectedArt(art)}
        className="w-full focus:outline-none"
        aria-label={`Open details for ${art.name}`}
      >
        <img
          src={art.image}
          alt={art.name}
          className="w-full h-44 sm:h-48 md:h-52 lg:h-56 object-cover rounded-xl mb-4"
        />
      </button>

      <h3 className="text-lg sm:text-xl font-semibold text-[#7A4E67] mb-2 text-center">
        {art.name}
      </h3>
      <p className="text-[#5C3A50] mb-4 text-center">{art.price}</p>

      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <button
          onClick={() => buyNow(art)}
          className="flex-1 px-4 py-1.5 bg-[#C9A7DE] hover:bg-[#7A4E67] text-white rounded-lg font-medium transition-transform duration-300 transform hover:-translate-y-1"
        >
          Buy Now
        </button>

        <button
          onClick={() => addToCart(art)}
          className="flex-1 px-4 py-1.5 bg-[#a276b9] hover:bg-[#7A4E67] text-white rounded-lg font-medium transition-transform duration-300 transform hover:-translate-y-1"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );

  return (
    <>
      <CommonNavbar />

      <div className="min-h-screen pt-28 px-4 sm:px-6 md:px-12 bg-gradient-to-br from-[#e8c8ed] via-[#EADCF6] to-[#F7EAF8] overflow-x-hidden">
        <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#7A4E67] font-semibold text-center mb-12">
          Our Art Collection
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5 justify-items-center">
          {artworks.map((art) => (
            <div key={art.id} className="w-full flex justify-center px-1">
              {renderCard(art)}
            </div>
          ))}
        </div>

        <div className="h-24"></div>
      </div>

      <Footer />

      {/* Art Modal */}
      {selectedArt && (
        <ArtModal
          art={selectedArt}
          onClose={() => setSelectedArt(null)}
          addToCart={addToCart}
          buyNow={buyNow}
        />
      )}
    </>
  );
}

export default Gallery;
