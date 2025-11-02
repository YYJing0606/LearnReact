//// useState() = Re-renders the component when the state value changes

//// useRef()   = "use Reference" Does not cause re-renders when its value changes.
////              When you want a component to "remember" some information,
////              but you don't want that information to trigger new renders.

////              1. Accessing/Interacting with DOM elements
////              2. Handling Focus, Animations, and Transitions
////              3. Managing Timers and Intervals

//// import useRef
import React, {useState, useEffect, useRef} from 'react';

function MyComponent() {
    //// delcare using useRef return object
    const ref = useRef(0);
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

    //// see what inside ref object
    // console.log(ref);

    useEffect(() => {
        console.log("COMPONENT RENDERED");
        //// inputRef contains HTML object which can modify style etc...
        // console.log(inputRef1);
    });

    function handleClick() {
        //// current property return value of reference variable
        //// using useRef, click button will not re-rendering, but useState will
        ref.current++;
        console.log(ref.current);
    }

    function handleClick1() {
        //// built-in focus method can give this element focus
        inputRef1.current.focus();
        //// access this HTML element style to change background color
        inputRef1.current.style.backgroundColor = "yellow";
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "";
    }

    function handleClick2() {
        inputRef2.current.focus();
        inputRef1.current.style.backgroundColor = "";
        inputRef2.current.style.backgroundColor = "yellow";
        inputRef3.current.style.backgroundColor = "";
    }

    function handleClick3() {
        inputRef3.current.focus();
        inputRef1.current.style.backgroundColor = "";
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "yellow";
    }

    return(
        <div>
            <button onClick={handleClick}>
                Click me!
            </button>

            <button onClick={handleClick1}>
                Click me 1!
            </button>
            {/* current property of ref object can also refer to HTML element */}
            {/* ref attribute create references to elements */}
            <input ref={inputRef1}/>

            <button onClick={handleClick2}>
                Click me 2!
            </button>
            <input ref={inputRef2}/>

            <button onClick={handleClick3}>
                Click me 3!
            </button>
            <input ref={inputRef3}/>
        </div>
    );
}

export default MyComponent