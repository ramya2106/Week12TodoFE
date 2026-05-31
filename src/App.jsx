import {useState,useEffect} from "react";
import axios from "axios";

function App(){

 const [task,setTask] = useState("");
 const [todos,setTodos] = useState([]);
 const [editId,setEditId] = useState("");

 const API =
 "https://week12todobe.onrender.com";

  const fetchTodos = async()=>{

   const res = await axios.get(
      `${API}/todos`
   );

   setTodos(res.data);
 }

 useEffect(()=>{
   fetchTodos();
 },[]);

  const addTodo = async()=>{

   await axios.post(
      `${API}/todos`,
      {task}
   );

   setTask("");

   fetchTodos();
 }

  const updateTodo = async()=>{

   await axios.put(
      `${API}/todos/${editId}`,
      {task}
   );

   setTask("");

   setEditId("");

   fetchTodos();
 }

  const deleteTodo = async(id)=>{

   await axios.delete(
      `${API}/todos/${id}`
   );

   fetchTodos();
 }

  return(
  <div>

   <h1>Todo CRUD App</h1>

   <input
    value={task}
    onChange={(e)=>setTask(e.target.value)}
   />

   {
     editId ?

     <button onClick={updateTodo}>
       Update
     </button>

     :

     <button onClick={addTodo}>
       Add
     </button>
   }

   <hr/>

   {
    todos.map(todo=>(
      <div key={todo._id}>

        {todo.task}

        <button
         onClick={()=>{
            setTask(todo.task);
            setEditId(todo._id);
         }}
        >
         Edit
        </button>

        <button
         onClick={()=>
           deleteTodo(todo._id)
         }
        >
         Delete
        </button>

      </div>
    ))
   }

  </div>
 )
}

export default App;