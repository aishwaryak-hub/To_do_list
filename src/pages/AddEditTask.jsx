import {useNavigate,useParams,useLocation} from 'react-router-dom';
import {useState,useEffect} from 'react';
import TaskForm from '../components/TaskForm';


const AddEditTask =()=>{
       const navigate = useNavigate()
       const{id} = useParams();
       const location = useLocation();

       const[tasks, setTasks]= useState(()=>{
        const saved = localStorage.getItem("tasks");
        return saved? JSON.parse(saved) :[];
       })

       const isEdit = Boolean(id);    //true if id exists... meaning the user is editing the task
       const taskIndex = isEdit?parseInt(id) : -1;  //prses the id into an integer to acccess that index in the tasks
       const taskToEdit = isEdit?location.state: null; //gets the data to be edited from the the location 

       const handleSubmit = (task)=>{
        let updatedTasks;

        if(isEdit && taskToEdit){
            updatedTasks = [...tasks];
            updatedTasks[taskIndex]= task;

        }else{
           
             updatedTasks=[...tasks,task]
        }
        setTasks(updatedTasks);
        localStorage.setItem("tasks" , JSON.stringify(updatedTasks));

        navigate("/");
       }

       //const handleAddTask = (newTasks)=>{
       //const updated= [...tasks,newTasks];
        //setTasks(updated);
      // localStorage.setItem("tasks" ,JSON.stringify(updated));  //updating localstorage with the new list
      //  navigate("/");
      // }
 
        return(
            <>
            <div style={{padding:"1rem"}}>
                <h2>{isEdit?"Edit Task":"Add Task"}</h2>
                <TaskForm onSubmit = {handleSubmit} initialData={taskToEdit}/>
            </div>
            </>
        )
}
export default AddEditTask;