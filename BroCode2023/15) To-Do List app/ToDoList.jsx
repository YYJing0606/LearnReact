import React, { useState } from 'react'

function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        //// trim removes whitespace from both sides of string
        //// after remove, check is empty string or not
        if (newTask.trim() !== "") {
            //// ... means keep and retain values
            setTasks(t => [...t, newTask]);

            //// reset input
            setNewTask("");
        }
    }

    function deleteTask(index) {
        //// this will keep elements not that particular index by using filter function
        const updatedTasks = tasks.filter((_, i) => i !== index);

        setTasks(updatedTasks);
    }

    function moveTaskUp(index) {
        //// if task is not the first one
        if (index > 0) {
            const updatedTasks = [...tasks];

            //// swap elements position
            //// e.g.: Assume [Java, C++, Python], move Python
            //// [Python, C++] = [position - 1, current position]
            [updatedTasks[index], updatedTasks[index - 1]] = 
            [updatedTasks[index - 1], updatedTasks[index]];

            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        //// if task is not the last one
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];

            //// swap elements position
            //// e.g.: Assume [Java, C++, Python], move Java
            //// [Java, C++] = [position + 1, current position]
            [updatedTasks[index], updatedTasks[index + 1]] = 
            [updatedTasks[index + 1], updatedTasks[index]];

            setTasks(updatedTasks);
        }
    }

    return(
    <div className="to-do-list">

        <h1>To-Do-List</h1>

        <div>
            <input
                type="text"
                placeholder="Enter a task..."
                value={newTask}
                onChange={handleInputChange}/>
            <button
                className="add-button"
                onClick={addTask}>
                Add
            </button>
        </div>
        <ol>
            {tasks.map((task, index) => 
                <li key={index}>
                    <span className="text">{task}</span>
                    <button
                        className="delete-button"
                        onClick={() => deleteTask(index)}>
                        Delete
                    </button>
                    <button
                        className="move-button"
                        onClick={() => moveTaskUp(index)}>
                        ☝
                    </button>
                    <button
                        className="move-button"
                        onClick={() => moveTaskDown(index)}>
                        👇
                    </button>
                </li>
            )}
        </ol>
    </div>);
}

export default ToDoList