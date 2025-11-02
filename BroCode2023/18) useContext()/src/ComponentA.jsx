//// import createContext
import React, {useState, createContext} from 'react';
import ComponentB from './ComponentB.jsx';

//// declare and export a context variable
export const UserContext = createContext();

function ComponentA() {
    const [user, setUser] = useState("BroCode");

    return(
        <div className="box">
            <h1>ComponentA</h1>
            <h2>{`Hello ${user}`}</h2>
            {/* wrap child component so that they can access value of context variable */}
            <UserContext.Provider value={user}>
                <ComponentB/>
            </UserContext.Provider>
        </div>
    );
}

export default ComponentA