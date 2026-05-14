import React, { useState, useEffect, useRef } from "react";

const alarmAudio = "/alarm.mp3";

const movieTypes = [
  { name: 'หนังธี่หยด3', time: 6300, description: 'เป็นหนังเรื่องเล่าสยองต่อจากภาค 2' },
  { name: 'เมืองห่าผี นรกคืนชีพ', time: 6300, description: 'หนังเรื่องสยองขวัญที่มีความตื่นเต้นและน่ากลัวที่ทำมาจากเกมชื่อดัง' },
  { name: 'พนอ2', time: 7500, description: 'หนังเรื่องที่มีความตื่นเต้นระทึกขวัญโดยใช้มนต์ดำภาคต่อ' },
  { name: 'นครสัตว์มหาสนุก 2', time: 6600, description: 'เป็นเรื่องโดยการผจญภัยของสัตว์ต่างสายพันธุ์เพื่อทำภารกิจสุดพิเศษ' },
];

export default function Movie() {

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    let intervalId;
    if (isRunning && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (audioRef.current) {
        audioRef.current.play();
      }
    }
    return () => clearInterval(intervalId);
  }, [isRunning, timeLeft]);

  const handleStart = (movie) => {
    setSelectedMovie(movie);
    setTimeLeft(movie.time);
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(selectedMovie ? selectedMovie.time : 0);
  };

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
      <div className="flex items-center justify-center w-screen min-h-screen p-4">
        <div className="w-full max-w-2xl p-6 shadow-2xl bg-yellow-50 rounded-2xl md:p-10">
          <h1 className="mb-6 text-4xl font-extrabold text-center text-red-600">
            จับเวลาดูหนังโรง
          </h1>
          <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2 lg:grid-cols-4">
            {/* พื้นที่ดูหนังโรง */}
            {movieTypes.map((movie) => (
              <button
                key={movie.name}
                onClick={() => handleStart(movie)}
                disabled={isRunning}
                className={`p-4 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95
                  ${
                    selectedMovie?.name === movie.name
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-800"
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <h2 className="mb-1 text-lg font-bold">{movie.name}</h2>
                <p className="text-sm">{movie.description}</p>
              </button>
            ))}
          </div>

          {selectedMovie && (
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-700">
                คุณกำลังดูหนัง: {selectedMovie.name}
              </h3>
              <p className="mb-4 text-gray-500">{selectedMovie.description}</p>
              <div className="my-8">
                <span className="font-mono font-bold text-gray-900 text-7xl">
                  {formatTime(timeLeft)}
                </span>
              </div>

              <div className="flex justify-center space-x-4">
                {isRunning ? (
                  <button
                    onClick={handleStop}
                    className="px-6 py-2 text-white transition-colors bg-red-500 rounded-full shadow-lg hover:bg-red-600"
                  >
                    หยุด
                  </button>
                ) : (
                  <button
                    onClick={() => handleStart(selectedMovie)}
                    className="px-6 py-2 text-white transition-colors bg-green-500 rounded-full shadow-lg hover:bg-green-600"
                  >
                    เริ่ม
                  </button>
                )}
                <button
                  onClick={handleReset}
                  className="px-6 py-2 text-white transition-colors rounded-full shadow-lg bg-amber-500 hover:bg-amber-600"
                >
                  รีเซ็ต
                </button>
              </div>
            </div>
          )}

          <audio ref={audioRef} src={alarmAudio} preload="auto" />
        </div>
      </div>
  );
}