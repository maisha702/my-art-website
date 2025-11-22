import React, { useEffect } from "react";

const ArtModal = ({ art, onClose, addToCart, buyNow }) => {
  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!art) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      ></div>

      {/* Modal content */}
      <div className="relative max-w-3xl w-full mx-4 sm:mx-6 bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex justify-end p-3">
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-900 text-2xl font-bold"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Artwork Image */}
          <div className="flex items-center justify-center">
            <img
              src={art.image}
              alt={art.name}
              className="max-h-[60vh] w-full object-contain rounded-lg"
            />
          </div>

          {/* Artwork Details */}
          <div>
            <h3 className="text-2xl font-semibold text-[#7A4E67] mb-2">
              {art.name}
            </h3>
            <p className="text-lg text-[#5C3A50] mb-4">{art.price}</p>

            <p className="text-sm text-gray-700 mb-2">
              <span className="font-medium">Medium:</span> {art.medium}
            </p>
            <p className="text-sm text-gray-700 mb-4">
              <span className="font-medium">Size:</span> {art.size}
            </p>

            <p className="text-sm text-gray-800 mb-6">{art.description}</p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => addToCart(art)}
                className="px-4 py-2 bg-[#774891] hover:bg-[#7A4E67] text-white rounded-lg font-medium"
              >
                Add to Cart
              </button>

              <button
                onClick={() => buyNow(art)}
                className="px-4 py-2 bg-[#a67fbe] hover:bg-[#7A4E67] text-white rounded-lg font-medium"
              >
                Buy Now
              </button>

              <button
                onClick={onClose}
                className="px-4 py-2 bg-[#c2a7d2] text-white  hover:bg-[#7A4E67] rounded-lg font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtModal;
