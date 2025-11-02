//// useEffect()
//// React Hook that tells React to DO THIS CODE WHEN:
//// (pick one) 
//// This component re-renders
//// This component mounts
//// The state of a value changes

//// useEffect(function, [dependencies])

//// USES
//// #1 Event Listeners
//// #2 DOM manipulation
//// #3 Subscriptions (real-time updates)
//// #4 Fetching Data from an API
//// #5 Clean up when a component unmounts

//// import useEffect
import React, {useState, useEffect} from "react";

function MyComponent() {
    const [count, setCount] = useState(0);

    //// get window size and initial into state variables
    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);

    //// runs if something re-render, this case is count needs re-render
    //// e.g.: stateful variable will trigger rerender of virtual DOM
    useEffect(() => {
        document.title = `Count: ${count}`;
    })

    useEffect(() => {
        //// component mounts
        //// add event for window to listen whether window has resize or not
        window.addEventListener("resize", handleResize);
        console.log("EVENT LISTENER ADDED");

        //// component unmounts
        //// for some cleanup code, like do this code before next re-render
        return() => {
            //// remove event for window
            window.removeEventListener("resize", handleResize);
            console.log("EVENT LISTENER REMOVED");
        }
    }, []);

    //// runs if specific thing re-render, this case is width and height need re-render
    useEffect(() => {
        document.title = `Size: ${width} x ${height}`;
    }, [width, height]);

    function addCount() {
        setCount(c => c + 1);
    }

    function handleResize() {
        //// get window size and set into state variables
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }

    return (
    <>
        <p>Count: {count}</p>
        <button onClick={addCount}>Add</button>

        <p>Window Width: {width}px</p>
        <p>Window Height: {height}px</p>
    </>);
}

export default MyComponent