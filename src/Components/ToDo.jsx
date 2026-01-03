import { useRef, useState, useEffect } from 'react'
import './CSS/ToDo.css'
import ToDoItems from './ToDoItems'

let count = 0;

export const ToDo = () => {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  const add = () => {
    setTodos([...todos,{no:count++,text:inputRef.current.value,display:""}])
    inputRef.current.value = "";
    localStorage.setItem("todos_count",count);
  }

  useEffect(() => {
    setTodos(JSON.parse(localStorage.getItem("todos")));
    count = localStorage.getItem("todos_count");
    }, [])

  useEffect(() => {
    setTimeout(() => {
        console.log(todos);
    localStorage.setItem('todos', JSON.stringify(todos))
    }, 100);
  }, [todos])

  return (
    <div className='todo'>
        <div className="todo-header">To-Do List</div>
        <div className="todo-add">
            <input ref={inputRef} type="text" placeholder='Add Your Task' className='todo-input'/>
            <div onClick={()=>{add()}} className="todo-add-btn">ADD</div>
        </div>
        <div className="todo-list">
            {todos.map((item,index)=>{
                return <ToDoItems key={index} setTodos={setTodos} no={item.no} display={item.display} text={item.text}/>
            })}
        </div>
    </div>
  )
}
