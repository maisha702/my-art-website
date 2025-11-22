import React, { useState, useRef, useEffect } from "react";
import CommonNavbar from "../component/commonNavbar";
import Footer from "../component/Footer";
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";

const Contact = () => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const sendMessage = () => {
    if (!message.trim()) return;

    setChatHistory((prev) => [...prev, { text: message, fromUser: true }]);
    setMessage("");

    // Simulate reply
    setTimeout(() => {
      setChatHistory((prev) => [
        ...prev,
        {
          text: "Thanks for reaching out! We'll contact you soon regarding your custom painting 💕",
          fromUser: false,
        },
      ]);
    }, 1200);
  };

  // Social media links array
  const socialLinks = [
    { Icon: FaFacebookF, url: "https://www.facebook.com/share/16iVUYfFm2/" },
    {
      Icon: FaInstagram,
      url: "https://www.instagram.com/creartive_by_maisha?igsh=ajNyZTkwZ2g4NDJ4",
    },
    {
      Icon: FaYoutube,
      url: "https://youtube.com/@maishatabassum126?si=v_Zb8SZJKKKESFiR",
    },
    {
      Icon: FaTiktok,
      url: "https://www.tiktok.com/@creativebymaisha?_t=ZS-90hqnJVsu8N&_r=1",
    },
  ];

  return (
    <>
      <CommonNavbar />
      <div className="min-h-screen pt-28 px-4 sm:px-6 md:px-12 bg-gradient-to-br from-[#F7EAF8] via-[#EADCF6] to-[#e3c1e9]">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#7A4E67] mb-2">
              Contact Us
            </h2>
            <p className="text-[#5C3A50] text-lg sm:text-xl">
              Let's create something beautiful together! Reach out for inquiries
              or custom artworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info Card */}
            <div className="bg-gradient-to-br from-[#EADCF6] to-[#F7EAF8] rounded-3xl p-8 shadow-xl flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-3xl font-semibold text-[#7A4E67]">
                  Get in Touch
                </h3>
                <p className="text-[#5C3A50] text-base">
                  <strong>Email:</strong> tabassummaisha752@gmail.com
                </p>
                <p className="text-[#5C3A50] text-base">
                  <strong>Phone:</strong> +880 16####$$$$
                </p>
                <p className="text-[#5C3A50] text-base">
                  <strong>Address:</strong> Chittagong, Bangladesh
                </p>
              </div>

              <div className="mt-8">
                <h3 className="text-3xl font-semibold text-[#7A4E67] mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  {socialLinks.map((item, idx) => (
                    <a
                      key={idx}
                      href={item.url}
                      target="_blank"
                      className="bg-[#7A4E67] text-white p-3 rounded-full hover:bg-[#6a3d58] transition"
                    >
                      <item.Icon />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Chat Card */}
            <div className="bg-gradient-to-br from-[#F7EAF8] to-[#EADCF6] rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col h-full">
              <h3 className="text-3xl font-semibold text-[#7A4E67] mb-4">
                DM us for custom orders!
              </h3>

              <div className="flex-1 overflow-y-auto space-y-3 mb-4 max-h-96 p-2">
                {chatHistory.length === 0 && (
                  <p className="text-[#5C3A50] text-base">
                    Start a chat to discuss your custom painting ideas...
                  </p>
                )}
                {chatHistory.map((msg, i) => (
                  <div
                    key={i}
                    className={`px-4 py-2 rounded-2xl max-w-xs break-words text-base ${
                      msg.fromUser
                        ? "bg-[#be8dd9] text-white ml-auto"
                        : "bg-white text-[#5C3A50] mr-auto"
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 rounded-2xl border text-base focus:outline-none focus:ring-2 focus:ring-[#7A4E67]"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button
                  onClick={sendMessage}
                  className="px-6 py-3 bg-[#7A4E67] hover:bg-[#6a3d58] text-white rounded-2xl font-semibold text-base transition"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Extra padding so footer does not overlap */}
        <div className="h-24"></div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
