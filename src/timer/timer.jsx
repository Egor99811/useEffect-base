import { useEffect, useState } from "react";

export function Timer() {
    const [timer, setTimer] = useState(0);
    const [isPaused, setIsPaused] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => setTimer((timer) => timer + 1), 1000);
        isPaused && clearInterval(interval);
        return () => clearInterval(interval);
    }, [isPaused]);

    const handleStart = () => {
        setTimer(0);
        setIsPaused(false);
    };

    return (
        <div>
            <h1>Timer</h1>
            <p>{timer}</p>
            <button onClick={handleStart}>Start</button>
            <button onClick={() => setIsPaused((isPaused) => !isPaused)}>
                {isPaused ? "Resume" : "Pause"}
            </button>
        </div>
    );
}