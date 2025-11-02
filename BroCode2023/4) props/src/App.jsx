/*
IMPORTANT NOTE: defaultProps will be depreciated in React 18.3.0. As an alternative, you can use JavaScript default parameters instead.

props =  read-only properties that are shared between components.
         A parent component can send data to a child component.
         key=value

propTypes = a mechanism that ensures that the passed value
            is of the correct datatype.
            age: PropTypes.number

defaultProps = default values for props in case they are not
               passed from the parent component
               name: "Guest"
*/

import Student from './Student.jsx'

function App() {
    return(
        //// if send value that not a string, need enclose it within curly braces {}
        <>
            <Student name="Spongebob" age={30} isStudent={true}/>
            <Student name="Patrick" age={42} isStudent={false}/>
            <Student name="Squidward" age={50} isStudent={false}/>
            <Student name="Sandy" age={27} isStudent={true}/>
            <Student/>
            <Student name="YJ"/>
        </>
    );
}
export default App