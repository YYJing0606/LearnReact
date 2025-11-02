import React, {useState} from 'react';

function ColorPicker() {
    //// not recommend hsl values because need pass in JS object with {hue: 0, saturation: 50, lightness: 50}
    const [color, setColor] = useState("#FFFFFF");

    function handleColorChange(event) {
        setColor(event.target.value);
    }

    return( <div className="color-picker-container">
                <h1>Color Picker</h1>

                <div className="color-display" style={{backgroundColor: color}}>
                    <p>Selected Color: {color}</p>
                </div>

                <label>Select a Color:</label>
                {/* type="color" makes input become color picker */}
                <input type="color" value={color} onChange={handleColorChange}/>
            </div>);
}

export default ColorPicker