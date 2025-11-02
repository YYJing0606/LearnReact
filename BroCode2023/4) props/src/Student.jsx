//// https://legacy.reactjs.org/docs/typechecking-with-proptypes.html
//// https://www.npmjs.com/package/prop-types
//// to use prop-types, issue command in directory of my-react-app:
//// npm install --save prop-types

import PropTypes from 'prop-types';

//// props is JS object
function Student(props) {
    return(
        <div className="student">
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            {/* ternary operator */}
            <p>Student: {props.isStudent ? "Yes" : "No"}</p>
        </div>
    );
}

//// specify types of prop that send to component
//// send invalid prop will see warning in Inspect > Console
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}

//// 3 props will be send to student component
//// if got 1 not specify, it will be replaced by default prop
Student.defaultProps = {
    name: "Guest",
    age: 0,
    isStudent: false,
};

export default Student