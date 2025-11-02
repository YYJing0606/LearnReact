import React, { useState } from 'react';

function MyComponent() {
    const [car, setCar] = useState({year: 2024, 
                                    make: "Ford", 
                                    model: "Mustang"});

    function handleYearChange(event) {
        //// this will replace initial object that has 3 properties with new object that has 1 property
        // setCar({year: 2025});

        //// ... means keep and retain values
        //// when using arrow function, need surround set of curly braces with set of parenthesis
        //// without it, JS will think it is multi-line statement, but we want creates JS object
        setCar(c => ({...c, year: event.target.value}));
    }

    function handleMakeChange(event) {
        setCar(c => ({...c, make: event.target.value}));
    }

    function handleModelChange(event) {
        setCar(c => ({...c, model: event.target.value}));
    }
   
    return (<div>
                <p>Your favorite car is: {car.year} {car.make} {car.model}</p>
                
                <input type="number" value={car.year} onChange={handleYearChange}/><br/>
                <input type="text" value={car.make} onChange={handleMakeChange}/><br/>
                <input type="text" value={car.model} onChange={handleModelChange}/><br/>
            </div>);
}

export default MyComponent