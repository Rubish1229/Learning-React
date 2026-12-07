import TodoCard from './TodoCard.jsx'
function ToDoItem({todoItems,deleteItem}) {


  return (
    <div class="container text-center">
      {todoItems.map((item) => (
       <TodoCard item={item} key={item.id} deleteItem={deleteItem}></TodoCard>
      ))}
    </div>
  )
}

export default ToDoItem
