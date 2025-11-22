// src/pages/PlaceOrder.jsx
import React, { useState } from "react";
import CommonNavbar from "../component/commonNavbar";
import Footer from "../component/Footer";
import { useLocation, useNavigate } from "react-router-dom";

// Format a Date object as YYYY-MM-DD
function formatDateShort(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Safely parse "BDT 1500" -> 1500
function parsePrice(priceStr) {
  if (!priceStr) return 0;
  const digits = priceStr.replace(/[^\d.]/g, "");
  const num = parseFloat(digits);
  return Number.isNaN(num) ? 0 : num;
}

export default function PlaceOrder() {
  const location = useLocation();
  const navigate = useNavigate();

  // Initialize items from location state or localStorage
  const readInitialItems = () => {
    try {
      if (location.state && Array.isArray(location.state.items) && location.state.items.length > 0) {
        return location.state.items.map((it) => ({ ...it, qty: it.qty || 1 }));
      }
      const raw = localStorage.getItem("cart_items");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const [items, setItems] = useState(readInitialItems);

  // Order metadata (stable)
  const [orderId] = useState(() => `ORD-${Date.now().toString().slice(-6)}`);
  const [estimatedDelivery] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 5);
    return formatDateShort(d);
  });

  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [note, setNote] = useState("");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("info");
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalDetails, setModalDetails] = useState(null);

  // Helpers
  const getTotal = () => items.reduce((sum, it) => sum + parsePrice(it.price) * (it.qty || 1), 0);

  const buildSummary = () => {
    const lines = items.map((it) => ({
      name: it.name,
      qty: it.qty || 1,
      price: parsePrice(it.price),
      subtotal: parsePrice(it.price) * (it.qty || 1),
    }));
    return {
      lines,
      total: getTotal(),
      itemCount: lines.reduce((s, l) => s + l.qty, 0),
    };
  };

  const changeQty = (id, delta) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, (it.qty || 1) + delta) } : it)));
  };

  const removeOrderedFromLocalStorage = (orderedIds) => {
    try {
      const raw = localStorage.getItem("cart_items");
      if (!raw) return;
      const cart = JSON.parse(raw).filter((it) => !orderedIds.includes(it.id));
      localStorage.setItem("cart_items", JSON.stringify(cart));
    } catch {
      // ignore
    }
  };

  // Place Order
  const placeOrderHandler = () => {
    const missing = [];
    if (!name.trim()) missing.push("Full name");
    if (!phone.trim()) missing.push("Phone number");
    if (!address.trim()) missing.push("Delivery address");

    if (missing.length > 0) {
      setModalType("error");
      setModalTitle("Incomplete information");
      setModalMessage("Please complete the following required fields before placing your order:");
      setModalDetails(missing);
      setModalOpen(true);
      return;
    }

    if (items.length === 0) {
      setModalType("error");
      setModalTitle("No items");
      setModalMessage("There are no items to order. Add items to your cart first.");
      setModalDetails(null);
      setModalOpen(true);
      return;
    }

    const summary = buildSummary();
    const customerInfo = {
      name,
      phone,
      address,
      paymentMethod: paymentMethod === "cod" ? "Cash on Delivery" : "bKash / Mobile Payment",
      note: note || "—",
    };

    removeOrderedFromLocalStorage(items.map((it) => it.id));

    setModalType("success");
    setModalTitle("Order Confirmed");
    setModalMessage("Your Order has been confirmed. Thank you for your purchase 💕");
    setModalDetails({ orderId, estimatedDelivery, customerInfo, summary });
    setModalOpen(true);

    setItems([]); // clear UI items
  };

  const closeModal = (goHome = false) => {
    setModalOpen(false);
    if (goHome) navigate("/");
  };

  // Render helpers
  const renderItemsList = () => {
    if (items.length === 0) {
      return <div className="text-center text-[#5C3A50] py-8 bg-white/50 rounded-2xl">No items in this order.</div>;
    }
    return items.map((it) => (
      <div key={it.id} className="bg-[#EADCF6] rounded-2xl p-4 flex items-center gap-4 shadow-md">
        <div className="w-28 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="text-lg font-semibold text-[#7A4E67]">{it.name}</div>
          <div className="text-sm text-[#5C3A50]">{it.price}</div>
          <div className="mt-2 flex items-center gap-3">
            <button onClick={() => changeQty(it.id, -1)} className="px-3 py-1 bg-white border rounded-md shadow-sm">−</button>
            <div className="px-3 py-1 bg-white border rounded-md min-w-[48px] text-center">{it.qty || 1}</div>
            <button onClick={() => changeQty(it.id, +1)} className="px-3 py-1 bg-white border rounded-md shadow-sm">+</button>
          </div>
        </div>
        <div className="w-36 text-right">
          <div className="text-sm text-[#5C3A50]">Subtotal</div>
          <div className="text-lg font-semibold text-[#7A4E67]">BDT {parsePrice(it.price) * (it.qty || 1)}</div>
        </div>
      </div>
    ));
  };

  const renderErrorModal = () => (
    <div>
      <div className="mb-2 text-sm text-[#7A4E67]">{modalTitle}</div>
      <div className="text-sm text-[#5C3A50] mb-2">{modalMessage}</div>
      <ul className="list-disc pl-5 text-[#5C3A50]">
        {Array.isArray(modalDetails) && modalDetails.map((d, i) => <li key={i}>{d}</li>)}
      </ul>
      <div className="mt-4 flex justify-end">
        <button onClick={() => closeModal(false)} className="px-4 py-2 bg-[#B889D1] text-white rounded-lg">OK</button>
      </div>
    </div>
  );

  const renderSuccessModal = () => {
    const d = modalDetails;
    if (!d) return null;
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#F3F4F6] p-3 rounded">
            <div className="text-xs text-[#5C3A50]">Order ID</div>
            <div className="font-semibold text-[#7A4E67]">{d.orderId}</div>
          </div>
          <div className="bg-[#F3F4F6] p-3 rounded">
            <div className="text-xs text-[#5C3A50]">Est. delivery</div>
            <div className="font-semibold text-[#7A4E67]">{d.estimatedDelivery}</div>
          </div>
        </div>

        <div className="p-3 bg-[#F9FAFB] rounded">
          <div className="text-sm text-[#5C3A50]">Customer</div>
          <div className="font-medium text-[#111827]">{d.customerInfo.name}</div>
          <div className="text-sm text-[#5C3A50]">{d.customerInfo.phone}</div>
          <div className="text-sm text-[#5C3A50]">{d.customerInfo.address}</div>
          <div className="text-sm text-[#5C3A50] mt-1">Payment: {d.customerInfo.paymentMethod}</div>
        </div>

        <div className="p-3 bg-[#F9FAFB] rounded">
          <div className="text-sm text-[#5C3A50] mb-2">Items</div>
          <div className="space-y-2">
            {d.summary.lines.map((l, i) => (
              <div key={i} className="flex justify-between text-sm text-[#374151]">
                <div>{l.name} x{l.qty}</div>
                <div>BDT {l.subtotal}</div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex justify-between font-semibold text-[#7A4E67]">
            <div>Total</div>
            <div>BDT {d.summary.total}</div>
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <button onClick={() => closeModal(false)} className="px-4 py-2 bg-white border rounded-lg">Close</button>
          <button onClick={() => closeModal(true)} className="px-4 py-2 bg-[#7A4E67] text-white rounded-lg">Go to Home</button>
        </div>
      </div>
    );
  };

  // Main JSX
  return (
    <>
      <CommonNavbar />
      <div className="min-h-screen pt-28 pb-12 px-4 bg-gradient-to-br from-[#F7EAF8] via-[#EADCF6] to-[#e3c1e9]">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-semibold text-[#7A4E67]">Checkout</h1>
            <p className="text-sm text-[#5C3A50] mt-2">Review your items, enter delivery details and place your order.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left: order summary */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center justify-between bg-white/60 p-4 rounded-2xl shadow-sm">
                <div>
                  <div className="text-sm text-[#5C3A50]">Order ID</div>
                  <div className="text-lg font-semibold text-[#7A4E67]">{orderId}</div>
                </div>
                <div>
                  <div className="text-sm text-[#5C3A50]">Items</div>
                  <div className="text-lg font-semibold text-[#7A4E67]">{items.length}</div>
                </div>
                <div>
                  <div className="text-sm text-[#5C3A50]">Est. delivery</div>
                  <div className="text-lg font-semibold text-[#7A4E67]">{estimatedDelivery}</div>
                </div>
              </div>

              <div className="space-y-3">{renderItemsList()}</div>

              <div className="p-4 rounded-2xl bg-white/70 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-sm text-[#5C3A50]">Total</div>
                  <div className="text-2xl font-bold text-[#7A4E67]">BDT {getTotal()}</div>
                </div>
                <div className="text-sm text-[#5C3A50]">
                  <div>Taxes included (if any)</div>
                  <div className="mt-2">Free shipping over BDT 3000</div>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <aside className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/70 shadow-sm">
                <h3 className="text-lg font-semibold text-[#7A4E67] mb-2">Delivery Details</h3>
                <div className="space-y-3">
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full px-4 py-3 rounded-lg border" />
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" className="w-full px-4 py-3 rounded-lg border" />
                  <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Delivery address" className="w-full px-4 py-3 rounded-lg border" rows={4} />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 shadow-sm">
                <h3 className="text-lg font-semibold text-[#7A4E67] mb-2">Payment</h3>
                <div className="flex flex-col gap-3">
                  <label className="flex items-center gap-3">
                    <input type="radio" name="payment" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                    <span className="text-[#5C3A50]">Cash on Delivery</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="radio" name="payment" checked={paymentMethod === "bkash"} onChange={() => setPaymentMethod("bkash")} />
                    <span className="text-[#5C3A50]">bKash / Mobile Payment (manual)</span>
                  </label>
                  {paymentMethod === "bkash" && <div className="text-sm text-[#5C3A50]">After placing order, send payment to 01XXXXXXXXX with Order ID {orderId}.</div>}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 shadow-sm">
                <h3 className="text-lg font-semibold text-[#7A4E67] mb-2">Order Note</h3>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Any special instructions for delivery..." className="w-full px-4 py-3 rounded-lg border" rows={3} />
              </div>

              <div className="flex gap-3 justify-end">
                <button onClick={() => navigate(-1)} className="px-5 py-3 bg-white border rounded-xl">Back</button>
                <button onClick={placeOrderHandler} className="px-5 py-3 bg-[#7A4E67] hover:bg-[#6a3d58] text-white rounded-xl">Place Order</button>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="max-w-2xl w-full rounded-2xl p-6 bg-white shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className={`text-xl font-semibold ${modalType === "success" ? "text-[#166534]" : "text-[#991b1b]"}`}>{modalTitle}</h3>
                {modalType === "success" ? (
                  <p className="mt-2 text-2xl md:text-3xl font-bold text-pink-600">{modalMessage}</p>
                ) : (
                  <p className="text-sm text-[#5C3A50] mt-1">{modalMessage}</p>
                )}
              </div>
              <div>
                <button onClick={() => closeModal(false)} className="text-sm text-[#5C3A50] px-2 py-1 rounded hover:bg-gray-100">✕</button>
              </div>
            </div>
            <div className="mt-4 text-sm text-[#374151]">{modalType === "error" ? renderErrorModal() : renderSuccessModal()}</div>
          </div>
          {/* Extra padding so footer does not overlap */}
          <div className="h-24"></div>
        </div>
      )}

      <Footer />
    </>
  );
}
