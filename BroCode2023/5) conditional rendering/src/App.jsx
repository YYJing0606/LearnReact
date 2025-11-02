//// Conditional rendering = allows you to control what gets rendered
////                         in your application based on certain conditions.
////                         (ex. show, hide, or change components)

import UserGreeting from './UserGreeting.jsx'

function App() {
    return(
        <>
            {/* sent login status for conditional rendering */}
            <UserGreeting isLoggedIn={true} username="BroCode"/>
        </>
    );
}
export default App