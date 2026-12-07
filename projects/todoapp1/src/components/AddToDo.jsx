import { useRef, useState } from "react"

function AddToDo({addNewItem}) {
const [taskName,setTaskName]=useState("");
const [taskDate,setTaskDate]=useState("");

const datePirckerRef=useRef(null)


const handleNewItemBtn=()=>{
  const newItem={
    id:Date.now(),
    toDoName:taskName,
    toDoDate:taskDate
  }

  addNewItem(newItem)
  

  setTaskName("")
  setTaskDate("")
}

  return (
    <div className="container text-center">
      <div className="row">
        <div className="col">
          <input type="text" placeholder="Enter your task" value={taskName} onChange={(e)=> setTaskName(e.target.value)}></input>
        </div>
        <div className="col">
          <input type="date" ref={datePirckerRef} placeholder="Enter due date" value={taskDate} onChange={(e)=> setTaskDate(e.target.value)} onClick={()=>datePirckerRef.current.showPicker() }></input>
        </div>
        <div className="col">
          <button type="button" className="btn-solid theme-success" onClick={handleNewItemBtn}>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddToDo
