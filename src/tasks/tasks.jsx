import { useEffect, useState } from "react";
import "./tasks.css";

export function Tasks() {
    const [tasks, setTasks] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos")
            .then((response) => {
                if (!response.ok) 
                    throw new Error(response.status);
                
                return response.json()
            })
            .then((data) => {
                setIsLoading(false);
                setTasks(data);
            })
            .catch((error) => console.error(error));
    }, []);

    const toggleTaskStatus = (taskId) => {
        setTasks((tasks) => tasks.map((task) => task.id === taskId ? {...task, completed: !task.completed} : task))
    }

    return (
        <div>
            <h1>Tasks</h1>
            {isLoading && <p>Loading...</p>}
            <ul className="task-list">
                {tasks?.map((task) => (
                    <li key={task.id} className="task-list__item">
                        {task.title}
                        <div>completed:
                            <input type="checkbox" checked={task.completed} onChange={() => toggleTaskStatus(task.id)}/>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}