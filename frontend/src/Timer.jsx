import { useState, useEffect } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("Timer started");
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup on unmount
    return () => {
      clearInterval(interval);
      console.log("Timer stopped");
    };
  }, []);

  return (
    <div className="timer">
      <h2>Timer: {seconds}s</h2>
    </div>
  );
};

export default Timer;
