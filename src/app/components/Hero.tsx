"use client";

import React, { useState } from "react";

const Hero = () => {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [targetLang, setTargetLang] = useState("es"); // default Spanish
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!inputText) return;
    setLoading(true);
    setTranslatedText("");

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, target_lang: targetLang }),
      });

      const data = await response.json();
      setTranslatedText(data.translated_text);
    } catch (error) {
      console.error("Translation Error:", error);
      setTranslatedText("Error translating text.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start px-6 md:px-16 py-10 bg-[#F7F9FA] min-h-screen">
      {/* Left Section */}
      <div className="w-full md:w-1/2 bg-[#F9FDFF] rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-[#0B7285] mb-4">
          Enter Text to Translate
        </h2>

        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste text here..."
          className="w-full h-72 border border-gray-300 rounded-xl p-4 text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-[#A4EDF5]"
        />

        {/* Target Language Dropdown */}
        <div className="mt-4">
          <label className="text-gray-600 font-medium mr-2">
            Select Target Language:
          </label>
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#A4EDF5]"
          >
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="ur">Urdu</option>
            <option value="ar">Arabic</option>
            <option value="zh-cn">Chinese</option>
            <option value="ru">Russian</option>
            <option value="hi">Hindi</option>
          </select>
        </div>

        {/* Translate Button */}
        <button
          onClick={handleTranslate}
          disabled={loading}
          className={`mt-5 w-full flex justify-center items-center gap-2 py-3 rounded-xl transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#0B7285] hover:bg-[#096273] text-white"
          }`}
        >
          {loading ? "Translating..." : "Translate Text"}
        </button>
      </div>

      {/* Right Section - Translated Text */}
      <div className="w-full md:w-1/2 bg-[#F9FDFF] rounded-2xl shadow-md p-6 mt-10 md:mt-0 md:ml-10">
        <h2 className="text-2xl font-semibold text-[#0B7285] mb-4">
          Translated Text
        </h2>
        <div className="h-72 overflow-y-auto border border-gray-300 rounded-xl p-4 text-gray-700">
          {loading
            ? "Translating..."
            : translatedText || "Your translated text will appear here..."}
        </div>
      </div>
    </div>
  );
};

export default Hero;
