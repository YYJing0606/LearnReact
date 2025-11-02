function Button() {
    let count = 0;
    
    const handleClick2 = (name) => {
        if (count < 3) {
            count++;
            console.log(`${name} you clicked me ${count} time/s`);
        }
        else {
            console.log(`${name} stop clicking me`);
        }
    }
    
    //// e is an object, inside e has many key-value pair, like target property
    const handleClick = (e) => e.target.textContent = "OUCH! 🤕";

    return(
        <>
            {/* if have arguments need send to function, should wrap this callback within function expression or arrow function */}
            <button onClick={() => handleClick2("YJ")}>Click me 😀</button>
            
            {/* try change handleClick() to onDoubleClick() */}
            <button onClick={(e) => handleClick(e)}>Click me 😀</button>
        </>
    );
}
export default Button