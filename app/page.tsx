"use client";

import { useState } from "react";

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const noButtonTexts = [
    "لا",
    "متأكدة؟",
    "بالرسمي متأكدة؟",
    "زيد خمم!",
    "اخر فرصة راهو!",
    "موش معقول هكا!",
    "باش تندم راك!",
    "خمم فيها مرة اخرى!",
    "متأكدة 100%؟",
    "تنجم تكون غلطة راهي!",
    "خلي قلبك حنين!",
    "ما تكونش قاسية هكا!",
    "بدلتش رايك؟",
    "ما تحبش تراجع روحك؟",
    "هذا جوابك لخراني؟",
    "راك كسرتلي قلبي ;(",
  ];

  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    return noButtonTexts[Math.min(noCount, noButtonTexts.length - 1)];
  };

  if (yesPressed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-pink-100 text-center selection:bg-pink-300">
        <h1 className="text-4xl md:text-6xl font-extrabold text-pink-600 mb-6 drop-shadow-md">
          يعيشك لي سامحتني! نموت عليك 💕
        </h1>
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
            alt="cute bear kiss"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50 p-4 selection:bg-pink-200 text-center">
      <div className="relative w-56 h-56 md:w-72 md:h-72 mb-8 rounded-2xl overflow-hidden shadow-xl border-4 border-pink-200">
        <img
          src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3hmcmtmMjY4Zzd2YzRqa3k3eWd6NmNpbjZsYXphcGxvZ3h5OTEyMyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/XYEEvoX0Ub69ZgN9ai/giphy.gif"
          alt="cute bear illustration"
          className="object-cover w-full h-full"
        />
      </div>

      <h1 className="text-3xl md:text-5xl font-extrabold text-pink-500 mb-8 tracking-tight max-w-4xl" dir="rtl">
        {noCount >= noButtonTexts.length
          ? "باش نبقى ديما بجنبك مهما كليكيت على لا 🥰"
          : "سامحني، راني غالط! تسامحني؟ 🥺"}
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-4 min-h-[120px]" dir="rtl">
        {noCount < noButtonTexts.length && (
          <button
            onClick={() => setYesPressed(true)}
            className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-all shadow-md focus:outline-none focus:ring-4 focus:ring-green-300"
            style={{ fontSize: yesButtonSize, padding: `${yesButtonSize / 2}px ${yesButtonSize}px` }}
          >
            إي نسامحك
          </button>
        )}
        <button
          onClick={noCount >= noButtonTexts.length ? undefined : handleNoClick}
          className={`${
            noCount >= noButtonTexts.length ? "hidden" : "bg-red-500 hover:bg-red-600"
          } text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md focus:outline-none focus:ring-4 focus:ring-red-300 text-lg`}
        >
          {noCount === 0 ? "لا" : getNoButtonText()}
        </button>
      </div>

      {noCount >= noButtonTexts.length && (
        <button
          onClick={() => setYesPressed(true)}
          className="mt-6 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg focus:outline-none focus:ring-4 focus:ring-green-300 text-2xl animate-bounce"
        >
          باهي، ميسالش نسامحك ❤️
        </button>
      )}
    </div>
  );
}
