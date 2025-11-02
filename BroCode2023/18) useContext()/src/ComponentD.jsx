//// import useContext
import React, {useContext} from 'react';
//// import UserContext from ComponentA
import {UserContext} from './ComponentA.jsx';

function ComponentD() {
    //// set local variable to value of context variable
    const user = useContext(UserContext);

    return(
        <div className="box">
            <h1>ComponentD</h1>
            <h2>{`Bye ${user}`}</h2>
        </div>
    );
}

export default ComponentD