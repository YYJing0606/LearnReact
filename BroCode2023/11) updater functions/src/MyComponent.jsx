//// updater function = A function passed as an argument to setState() usually
////                    ex. setYear(y + 1) not good practice
////                    ex. setYear(y => y + 1) good practice by using arrow function
////                    Allow for safe updates based on the previous state
////                    Used with multiple state updates and asynchronous functions
////                    Good practice to use updater functions

import React, { useState } from 'react';

function MyComponent() {
    const [count, setCount] = useState(0);

    function increment() {
        //// Use the CURRENT state to calculate the NEXT state.
        //// set functions do not trigger an update.
        //// React batches together state updates for performance reasons.
        //// NEXT state becomes the CURRENT state after an update.

        //// logic behind it：
        // setCount(count + 1);
        //// actually is 0 + 1
        // setCount(count + 1);
        //// still use 0 + 1
        //// because it directly use current state, which is 0, the initial value

        /* ---------------------------------------------------------------------- */

        //// Takes the PENDING state to calculate the NEXT state.
        //// React puts your updater function in a queue (waiting in line)
        //// During the next render, it will call them in the same order.

        //// logic behind it：
        setCount(c => c + 1);
        //// UPDATE
        setCount(c => c + 1);
        //// UPDATE
        setCount(c => c + 1);
        //// UPDATE
        //// by using arrow function, ensure every state variable is the lastest one
    };
 
    function decrement() {
        //// according to react documents, can rename count either with prev prefix or first char
        setCount(prevCount => prevCount - 1);
        setCount(c => c - 1);
        setCount(c => c - 1);
    };

    function reset() {
        //// if set to specific value without operation, no need previous state
        setCount(0);
    }

    return(
        <div>
            <p>Count: {count}</p>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
            <button onClick={increment}>Increment</button>
        </div>
      );
}

export default MyComponent