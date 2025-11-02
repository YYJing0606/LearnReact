import React, {useState, useEffect, useRef} from 'react';

function Stopwatch() {
    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);      //// running time state variable
    const intervalIdRef = useRef(null);
    const startTimeRef = useRef(0);

    useEffect(() => {
        if (isRunning) {
            //// declare interval using useRef
            intervalIdRef.current = setInterval(() => {
                //// calculate current elapsed time
                setElapsedTime(Date.now() - startTimeRef.current);
            }, 10);             //// invoke code for every 10 millisecond
        }

        return() => {
            //// clear interval
            clearInterval(intervalIdRef.current);
        }
    }, [isRunning]);            //// invoke code when isRunning's value change

    function start() {
        setIsRunning(true);
        //// calculate start time
        //// first time start get current date
        //// restart will also calculate previous elapsed time
        startTimeRef.current = Date.now() - elapsedTime;
    }

    function stop() {           //// set isRunning state to false
        setIsRunning(false);
    }

    function reset() {          //// reset elapsedTime to zero and isRunning state to false
        setElapsedTime(0);
        setIsRunning(false);
    }

    function formatTime() {
        //// calculate time
        let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
        let seconds = Math.floor(elapsedTime / (1000) % 60);
        let milliseconds = Math.floor((elapsedTime % 1000) / 10);

        //// padding with zero if not 2 digit
        hours = String(hours).padStart(2, "0");
        minutes = String(minutes).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");
        milliseconds = String(milliseconds).padStart(2, "0");

        //// format time
        return `${minutes}:${seconds}:${milliseconds}`;
    }

    return(
        <div className="stopwatch">
            <div className="display">{formatTime()}</div>
            <div className="controls">
                <button onClick={start} className="start-button">Start</button>
                <button onClick={stop} className="stop-button">Stop</button>
                <button onClick={reset} className="reset-button">Reset</button>
            </div>
        </div>
    );
}

export default Stopwatch