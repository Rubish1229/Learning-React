function TodoCard({ item,deleteItem}) {

  const handleDeleteBtn=(e)=>{
    console.log("Delete"+e)

    deleteItem(item.id)


  }

 
return (
     <div className="row p-4 border mb-2 rounded">
          <div className="col">{item.toDoName}</div>
          <div className="col">{item.toDoDate}</div>
          <div className="col">
            <button type="button" className="btn-outline theme-danger" onClick={handleDeleteBtn}>
              Delete
            </button>
          </div>
        </div>
)
}
export default TodoCard