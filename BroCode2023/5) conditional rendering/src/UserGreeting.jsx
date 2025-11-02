import PropTypes from 'prop-types';

function UserGreeting(props) {

    const welcomeMessage =  <h2 className="welcome-message">
                                Welcome {props.username}
                            </h2>

    const loginPrompt =     <h2 className="login-prompt">
                                Please log in to continue
                            </h2>

    //// ternary operator
    return(props.isLoggedIn ? welcomeMessage : loginPrompt);

    /*
    if (props.isLoggedIn) {
        return(welcomeMessage);
    }
    else {
        return(loginPrompt);
    }
    //// else statement not required because return statement will exit this component
    */
}

UserGreeting.proptypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
}

UserGreeting.defaultProps = {
    isLoggedIn: false,
    username: "Guest",
}

export default UserGreeting