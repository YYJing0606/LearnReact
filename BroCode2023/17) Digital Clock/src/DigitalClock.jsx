import React, {useState, useEffect} from 'react';

function DigitalClock() {
    //// set current date into state variable
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        //// declare interval for every second
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return() => {
            //// delete interval
            clearInterval(intervalId);
        }
    }, []);

    function formatTime() {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const meridiem = hours >= 12 ? "PM" : "AM";

        //// make it 12 hour clock, because Date method return 24 hour clock
        //// if hours is 13pm, remainder is 1, then 1pm
        //// else hours is 12pm, then direct use 12
        hours = hours % 12 || 12;

        //// format time
        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`;
    }
    
    function padZero(number) {
        //// if number is less then 10, add 0 at front. E.g: 1 change to 01
        return (number < 10 ? "0" : "") + number;
    }

    return(
        <div className="clock-container">
            <div className="clock">
                <span>{formatTime()}</span>
            </div>
        </div>
    );
}

export default DigitalClock