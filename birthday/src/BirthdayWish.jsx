import { useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import audio from './Audio/hbp.mp3'

function BirthdayWish() {
  const [showWish, setShowWish] = useState(false);
  const [cutCake, setCutCake] = useState(false);
  const [openGift, setOpenGift] = useState(false);
  const audioRef = useRef(null);

  const handleSurprise = () => {
    setShowWish(true);
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const handleCakeCut = () => {
    setCutCake(true);

    // Confetti Blast 🎆
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 p-4 overflow-hidden">
      {/* Background Music */}
      <audio ref={audioRef} loop>
        <source src= {audio} type="audio/mp3" />
      </audio>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-white/20 backdrop-blur-lg border border-white/30 shadow-2xl rounded-3xl p-8 max-w-md w-full text-center text-white"
      >
        <h1 className="text-2xl font-extrabold mb-4 drop-shadow-lg">
          🎂 Happy Birthday ADORE 🎉
        </h1>

        <p className="mb-6 text-lg opacity-90">
          Today is all about you 💖 Let's celebrate your special day!
        </p>

        {!showWish && (
        <button
          onClick={handleSurprise}
          className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-pink-500 text-white rounded-full font-semibold shadow-lg hover:scale-110 transition duration-300"
        >
          Tap for Surprise 🎁
        </button>
      )}

        {showWish && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6"
          >
            <p className="text-xl font-semibold mb-3">
              💕Happy Birthday to you! Since it’s your special day on the 6th of April, I wanted to send a proper note to celebrate the person I call 'Adore.'
That nickname suits you so well because you have a personality that people genuinely admire. It’s rare to meet someone who is as balanced and grounded as you are. Even though we are just friends, I really value the vibe and the conversations we have. You have a way of bringing a very positive and calm energy whenever you're around.
As you turn a year older in 2026, I hope this year treats you incredibly well. I wish for you to achieve every goal you’ve set for yourself, whether it’s in your studies, your career, or your personal life. You deserve to have a year full of new opportunities, great health, and genuine happiness.
I hope your birthday is filled with everything you love—good food, great music, and the company of your family and close ones. Thank you for being a great person to know and for the friendship we share. Have a fantastic day and an even better year ahead!
Happy Birthday once again, Adore!" 💕
            </p>

            {/* Cake Section */}
            <div className="mt-6">
              {!cutCake ? (
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  onClick={handleCakeCut}
                  className="cursor-pointer text-6xl"
                >
                  🎂
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-6xl"
                >
                  🍰
                </motion.div>
              )}

              <p className="mt-3 text-sm opacity-80">
                {cutCake ? "Cake Cut! 🎉 Enjoy your day!" : "Click cake to cut 🎂"}
              </p>
            </div>

            {/* Gift Box Section */}
            <div className="mt-8 animate-pulse">
              {!openGift ? (
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  onClick={() => setOpenGift(true)}
                  className="cursor-pointer text-6xl"
                >
                  🎁
                </motion.div>
              ) : (
                <motion.div
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  className="text-5xl"
                >
                  💖 ADORE 💖
                </motion.div>
              )}

              <p className="mt-3 text-sm opacity-80 animate-bounce">
                {openGift ? "Hope you loved this surprise 🎉" : "Click gift to open 🎁"}
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}


export default BirthdayWish