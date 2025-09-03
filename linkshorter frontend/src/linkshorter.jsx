import React, { useState } from "react";

export default function MinimalShortener() {
  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");
  const [loading, setLoading] = useState(false);

  const handleShorten = async () => {
    if (!url) return alert("Enter URL!");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (data.shortUrl) setShort(data.shortUrl);
    } catch (err) {
      console.error(err);
      alert("Server error!");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-4">
      <div className="w-full max-w-md p-6 bg-gray-900/80 backdrop-blur-md rounded-3xl shadow-2xl border border-gray-700 transition-all hover:shadow-cyan-500/50">
        <h1 className="text-4xl font-extrabold mb-6 text-center text-cyan-400 tracking-wide">
          🔗 Link Shortener
        </h1>

        <input
          type="text"
          placeholder="Paste your URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full p-4 rounded-2xl text-black mb-4 outline-none shadow-inner bg-gray-100 transition focus:ring-2 focus:ring-cyan-400 focus:scale-105"
        />

        <button
          onClick={handleShorten}
          disabled={loading}
          className="w-full py-3 bg-cyan-500 rounded-2xl hover:bg-cyan-600 active:scale-95 transition-transform font-semibold shadow-lg"
        >
          {loading ? "⏳ Shortening..." : "⚡ Shorten Link"}
        </button>

        {short && (
          <div className="mt-6 p-5 bg-gray-800 rounded-2xl text-center shadow-lg border border-gray-700 transition transform hover:scale-105">
            <p className="mb-3 text-green-400 font-semibold">✅ Your Short Link:</p>
            <a
              href={short}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline hover:text-cyan-400 break-all transition-colors"
            >
              {short}
            </a>
            <button
              onClick={() => navigator.clipboard.writeText(short)}
              className="block w-full mt-4 py-2 bg-green-600 rounded-xl hover:bg-green-700 transition-colors font-medium shadow-sm"
            >
              📋 Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
