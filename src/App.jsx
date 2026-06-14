import Tasks from "./components/Tasks";
import AddTasks from "./components/AddTasks";
import { useEffect, useState } from "react";
import { v4 } from "uuid";

function App() {
    const [tasks, setTask] = useState(
        JSON.parse(localStorage.getItem("tasks")) || [],
    );

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        const fetchTask = async () => {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/todos?_limit=10",
                {
                    method: "GET",
                },
            );
            const data = await response.json();

            console.log(data);
            setTask(data);
        };
    // fetchTask();
    }, []);

    function onTaskClick(taskId) {
        const newTasks = tasks.map((task) => {
            if (task.id === taskId) {
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        setTask(newTasks);
    }

    function onTaskDelete(taskId) {
        const newTasks = tasks.filter((task) => task.id !== taskId);

        setTask(newTasks);
    }

    function onAddTaskSubmit(title, description) {
        const newTask = {
            id: v4(),
            title,
            description,
            completed: false,
        };
        setTask([...tasks, newTask]);
    }

    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px] space-y-4">
                <h1 className="text-3xl text-slate-100 font-bold text-center">
                    Gerenciador de Tarefas
                </h1>

                <AddTasks onAddTaskSubmit={onAddTaskSubmit} />

                <Tasks
                    tasks={tasks}
                    onTaskClick={onTaskClick}
                    onTaskDelete={onTaskDelete}
                />
            </div>
        </div>
    );
}

export default App;
