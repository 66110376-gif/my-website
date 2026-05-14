import React, { useState, useEffect, useRef } from "react";

const alarmAudio = "https://s3.amazonaws.com/freecodecamp/drums/Give_us_a_light.mp3";

// เปลี่ยนข้อมูลตามที่ระบุ
const chickenTypes = [
  { name: 'ไก่ย่าง', time: 108, description: 'ยังย่าง ใหม่ๆ' },
  { name: 'หมูปิ้ง', time: 600, description: 'หมูปิ้งนมสดร้อนๆ ทำง่ายๆ' },
  { name: 'คอหมูย่าง', time: 100, description: 'เน้นสุกๆ' },
  { name: 'ไก่ย่างหนักอบกรอบ', time: 350, description: 'ไก่ย่างอบกรอบ อร่อยๆ' },
];

// เปลี่ยนชื่อ Component จาก Egg เป็น Chicken
export default function Chicken() {

  // เปลี่ยนชื่อ state จาก selectedEgg เป็น selectedChicken
  const [selectedChicken, setSelectedChicken] = useState(null);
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

  // เปลี่ยน argument จาก egg เป็น chicken
  const handleStart = (chicken) => {
    setSelectedChicken(chicken);
    setTimeLeft(chicken.time);
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    // เปลี่ยนจาก selectedEgg เป็น selectedChicken
    setTimeLeft(selectedChicken ? selectedChicken.time : 0);
  };

  const formatTime = (timeInSeconds) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;
    
    // ปรับการแสดงผลเผื่อเวลาเกิน 1 ชั่วโมง
    if (hours > 0) {
        return `${hours}:${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    }
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
      <div className="flex items-center justify-center w-screen min-h-screen p-4">
        <div className="w-full max-w-2xl p-6 shadow-2xl bg-red-50 rounded-2xl md:p-10">
          <h1 className="mb-6 text-4xl font-extrabold text-center text-gray-800">
            เครื่องจับเวลาย่าง
          </h1>
          <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2">
            {/* วนลูป chickenTypes แทน eggTypes */}
            {chickenTypes.map((chicken) => (
              <button
                key={chicken.name}
                onClick={() => handleStart(chicken)}
                disabled={isRunning}
                className={`p-4 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95
                  ${
                    selectedChicken?.name === chicken.name
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-800"
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <h2 className="mb-1 text-lg font-bold">{chicken.name}</h2>
                <p className="text-sm">{chicken.description}</p>
              </button>
            ))}
          </div>

          {selectedChicken && (
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-700">
                คุณกำลังทำ: {selectedChicken.name}
              </h3>
              <p className="mb-4 text-gray-500">{selectedChicken.description}</p>
              <div className="my-8">
                <span className="font-mono text-6xl font-bold text-gray-900 md:text-7xl">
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
                    onClick={() => handleStart(selectedChicken)}
                    className="px-6 py-2 text-white transition-colors bg-green-500 rounded-full shadow-lg hover:bg-green-600"
                  >
                    เริ่ม
                  </button>
                )}
                <button
                  onClick={handleReset}
                  className="px-6 py-2 text-white transition-colors bg-gray-500 rounded-full shadow-lg hover:bg-gray-600"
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