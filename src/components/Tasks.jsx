import { ChevronRight, ChevronRightIcon, DeleteIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks({ tasks, onTaskClick, onTaskDelete }) {

function onSeeTaskDetails(task){

const query = new URLSearchParams();

query.set('title', task.title);
query.set('description', task.description);

    navigate(`/task?${query.toString()}`);
}





const navigate = useNavigate();

    return (
        <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
                {tasks.map((task) => (

                    <li key={task.id} className="flex gap-2">

                        

                    <Button onClick={() => onTaskClick(task.id)} >
                        {task.title}
                    </Button>

                    <Button className="bg-slate-400 p-2 rounded-md text-white" onClick={() => onSeeTaskDetails(task)}>
                        <ChevronRightIcon/>
                    </Button>
                    
                    <Button onClick={() => onTaskDelete(task.id)} className="bg-slate-400 p-2 rounded-md text-white">
                        <TrashIcon/>
                    </Button>
            </li>))}
                        
        </ul>
    );
}

export default Tasks;
