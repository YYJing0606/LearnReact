import React, { useState } from 'react';

function MyComponent() {
    const [foods, setFoods] = useState(["Apple", "Orange", "Banana"]);

    function handleAddFood() {
        //// get value from HTML element
        const newFood = document.getElementById("foodInput").value;
        
        //// erase value to reset input
        document.getElementById("foodInput").value = "";

        //// this will replace initial array with new array that has 1 element
        // setFoods([newFood]);
        
        //// ... means keep and retain values
        setFoods(f => [...f, newFood]);
    }

    function handleRemoveFood(index) {
        //// since we not use element parameter
        //// replace it with underscore _
        //// this means convention to indicate that parameter being passed to function is ignored 
        // setFoods(foods.filter((element, i) => i !== index));

        //// this will keep elements not that particular index by using filter function
        setFoods(foods.filter((_, i) => i !== index));
    }

    return (<div>
                <h2>List of Food</h2>
                <ul>
                    {/* use JS code to create list for each element in foods array */}
                    {/* index represents current element's index in array */}
                    {foods.map((food, index) => 
                    <li key={index} onClick={() => handleRemoveFood(index)}>
                        {food}
                    </li>)}
                </ul>
                <input type="text" id="foodInput" placeholder="Enter food name"/>
                <button onClick={handleAddFood}>Add Food</button>
            </div>);
}

export default MyComponent