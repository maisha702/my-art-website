import React, { useState } from "react";
import CommonNavbar from "../component/commonNavbar";
import Footer from "../component/Footer";
import { useNavigate } from "react-router-dom";

// Helper to read cart from localStorage
const readCart = () => {
  try {
    const raw = localStorage.getItem("cart_items");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

// Helper to parse "BDT 1500" to 1500 number
const parsePrice = (priceStr) => {
  const digits = priceStr?.replace(/[^\d.]/g, "");
  return Number(digits) || 0;
};

export default function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(readCart);
  const [selectedIds, setSelectedIds] = useState(cartItems.map((it) => it.id));

  const changeQty = (id, delta) => {
    setCartItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, qty: Math.max(1, (it.qty || 1) + delta) } : it
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((it) => it.id !== id));
    setSelectedIds((prev) => prev.filter((sid) => sid !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    setSelectedIds([]);
    localStorage.removeItem("cart_items");
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === cartItems.length) setSelectedIds([]);
    else setSelectedIds(cartItems.map((it) => it.id));
  };

  const totalSelected = cartItems
    .filter((it) => selectedIds.includes(it.id))
    .reduce((sum, it) => sum + parsePrice(it.price) * (it.qty || 1), 0);

  const checkoutSelected = () => {
    if (!selectedIds.length) {
      alert("Select at least one item to checkout.");
      return;
    }
    const selectedItems = cartItems.filter((it) => selectedIds.includes(it.id));
    navigate("/place-order", { state: { items: selectedItems, from: "cart" } });
  };

  React.useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(cartItems));
  }, [cartItems]);

  const renderItemRow = (it, index) => (
    <div
      key={it.id}
      className="bg-[#EADCF6] rounded-2xl p-4 shadow-md flex items-center gap-4"
    >
      <div className="w-12 flex flex-col items-center">
        <div className="text-sm text-[#5C3A50]">{index + 1}.</div>
        <input
          type="checkbox"
          checked={selectedIds.includes(it.id)}
          onChange={() => toggleSelect(it.id)}
          className="mt-2 w-4 h-4"
        />
      </div>

      <div className="w-28 h-20 flex-shrink-0">
        <img
          src={it.image}
          alt={it.name}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      <div className="flex-1">
        <div className="text-lg font-semibold text-[#7A4E67]">{it.name}</div>
        <div className="text-sm text-[#5C3A50]">{it.price}</div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => changeQty(it.id, -1)}
          className="px-3 py-2 bg-white border rounded-md shadow-sm"
        >
          −
        </button>
        <div className="px-3 py-2 bg-white border rounded-md min-w-[44px] text-center">
          {it.qty || 1}
        </div>
        <button
          onClick={() => changeQty(it.id, 1)}
          className="px-3 py-2 bg-white border rounded-md shadow-sm"
        >
          +
        </button>
      </div>

      <div className="w-36 text-right">
        <div className="text-sm text-[#5C3A50]">Subtotal</div>
        <div className="text-lg font-semibold text-[#7A4E67]">
          BDT {parsePrice(it.price) * (it.qty || 1)}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button
          onClick={() => removeItem(it.id)}
          className="px-3 py-2 bg-[#B889D1] hover:bg-[#7A4E67] text-white rounded-lg font-medium"
        >
          Remove
        </button>
      </div>
    </div>
  );

  return (
    <>
      <CommonNavbar />
      <div className="min-h-screen pt-28 px-6 bg-gradient-to-br from-[#e8c8ed] via-[#EADCF6] to-[#F7EAF8]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl text-[#7A4E67] font-semibold text-center mb-6">
            Your Cart
          </h2>

          {cartItems.length === 0 ? (
            <div className="text-center text-[#5C3A50]">
              Your cart is empty.
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <label className="flex items-center gap-2 text-[#5C3A50]">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === cartItems.length}
                    onChange={toggleSelectAll}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">Select All</span>
                </label>

                <button
                  onClick={clearCart}
                  className="px-4 py-2 bg-[#C9A7DE] hover:bg-[#B889D1] text-white rounded-lg font-medium"
                >
                  Clear Cart
                </button>
              </div>

              <div className="space-y-4">
                {cartItems.map((it, idx) => renderItemRow(it, idx))}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="text-[#5C3A50]">
                  Total selected:{" "}
                  <span className="font-semibold text-[#7A4E67]">
                    BDT {totalSelected}
                  </span>
                </div>
                <button
                  onClick={checkoutSelected}
                  className="px-6 py-3 bg-[#7A4E67] hover:bg-[#6a3d58] text-white rounded-xl font-medium"
                >
                  Checkout Selected
                </button>
              </div>
            </>
          )}
        </div>

        {/* Extra padding so footer does not overlap */}
        <div className="h-24"></div>
      </div>

      <Footer />
    </>
  );
}
