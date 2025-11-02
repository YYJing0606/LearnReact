function Footer() {
    //// add JS code within return statement need a set of curly braces{}
    return(
        <footer>
            <p>&copy; {new Date().getFullYear()} Your website name</p>
        </footer>
    );
}

export default Footer