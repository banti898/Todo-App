import './index.css'
import { useState } from 'react';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { DateTime } from './components/DateTime';
import { getLocalStorageTodoData, setLocalStorageTodoData } from './components/LocalStorage';

export const Todo = () => {

    const [tasks, setTask] = useState(getLocalStorageTodoData());

// handle form submit
    const handleFormSubmit = (inputValue) => {
        const{id, content, checked} = inputValue;

// to check if the input field is empty or not    
        if (!content) return;
        // if (tasks.includes(inputValue)) return;

        const ifTodoContentMatched = tasks.find(
            (curTask)=> curTask.content === content
        );

        if (ifTodoContentMatched) return;
        // setTask((prevTask) => [...prevTask, inputValue]);

        setTask((prevTask) => [...prevTask, { id, content, checked }]);
    };

    setLocalStorageTodoData(tasks);
    
    // handle single task delete
    const handleDeleteTodo = (value) => {
        // console.log(value);
        // console.log(tasks);
        const updatedTasks = tasks.filter((curTask) => curTask.content !== value); 
        setTask(updatedTasks);   
    }

    // handle clear all tasks

    const handleDeleteAll = () => {
        setTask([]);
    };


    const handleCheckedTodo = (content) => {
        const updatedTasks = tasks.map((curTask) => {
            if (curTask.content === content) {
                return { ...curTask, checked: !curTask.checked };
            }else{
                return curTask;
            }
        });
        setTask(updatedTasks);
    };



    return (
        <section className="todo-container">
            <header>
                <h1>Todo List</h1>
                <DateTime/>
                
            </header>

           <TodoForm onAddTodo={handleFormSubmit} />

            <section className="myUnordList">

                <ul>
                    {
                        tasks.map((curTask) => {
                            return (
                                <TodoList key={curTask.id} data={curTask.content} 
                                checked={curTask.checked}
                                onHandleDeleteTodo={handleDeleteTodo}
                                onHandleCheckedTodo={handleCheckedTodo}
                                
                                />
                            );
                        })
                    }
                </ul>
            </section>

            <section>
                <button className="clear-btn" onClick={handleDeleteAll}>
                    Clear All
                </button>
            </section>

            <footer className="footer">
                    <h2>Made by ❤️ Banti</h2>
            </footer>
        </section>
    )
}