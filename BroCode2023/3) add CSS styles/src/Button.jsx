//// ---------- EXTERNAL ----------
function Button() {
    return(<button className="button">Click me</button>);
}

export default Button

/*
//// ---------- INLINE  ----------
function Button() {
    //// can't use dashes (background-color), switch yo camel case naming (backgroundColor)
    //// values must be string
    //// each property must be separated by comma (,) not ;
    const styles = {
        backgroundColor: "hsl(200, 100%, 50%)",
        color: "white",
        padding: "10px 20px",
        borderRadius: "5px",
        border: "none",
        cursor: "pointer",
    }

    return(<button style={styles}>Click me</button>);
}

export default Button
*/