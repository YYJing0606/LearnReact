import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'

function App() {
    return(
        //// enclose components with fragment
        //// then call component
        <>
            <Header></Header>
            <Food/>
            <Food/>
            <Footer/>
        </>
    );
}

export default App