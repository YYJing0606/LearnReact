function Food() {
    //// outside return statement no need  curly braces {}
    const food1 = "Orange";
    const food2 = "Banana";
    
    return(
        
        <ul>
            <li>Apple</li>

            {/* this is JSX comment inside HTML structure */}
            {/* use curly braces to use JS variables inside HTML structure */}
            <li>{food1}</li>
            <li>{food2.toUpperCase()}</li>
        </ul>
    );
}

export default Food