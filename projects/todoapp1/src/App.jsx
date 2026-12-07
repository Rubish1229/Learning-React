import AppName from './components/AppName.jsx'
import AddToDo from './components/AddToDo.jsx'
import ToDoItem from './components/ToDoItem.jsx'
import { useEffect, useState } from 'react'

function App() {

  const [todoItems,setTodoItems]=useState([]);

  const addNewItem=(newItem)=>{
    const updatedItems=[...todoItems,newItem];
    setTodoItems(updatedItems)
    localStorage.setItem('key',JSON.stringify(updatedItems))
  }

  const deleteItem=(id)=>{
    setTodoItems(prevItems=> prevItems.filter(item=> item.id!=id))
  }

  useEffect(()=>{
    const data=localStorage.getItem('key')
    setTodoItems(JSON.parse(data))
  },[])

  return (
    <center className="todo-container">
      <AppName />
      <AddToDo addNewItem={addNewItem}/>

      <ToDoItem todoItems={todoItems} deleteItem={deleteItem}></ToDoItem>
    </center>
  )
}

export default App
