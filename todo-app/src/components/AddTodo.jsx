import { useState } from 'react'

function AddTodo() {
    const [todos, setTodos] = useState([]);
    const [todo, setTodo] = useState({name : "", description: "", status: "pending"});
    //const [todoToDelete, setTodoToDelete] = useState();

    const handleAddTodo = () => {
        if(todo.name.trim() && todo.description.trim() === "") return;
        setTodos([...todos, todo])
        setTodo({name:"", description:"",status:"Pending"})
    }
    
    const handleDelete = (index) => {
      setTodos(todos.filter((_,i) => i != index))
    }

    const handleUpdate = (index) => {
      
    }

  return (
    <>
      <div className='bg-neutral-700 p-2 m-2 rounded-md w-1/2 ml-90'>
        <input 
        type="text"
        name='todo'
        value={todo.name}
        className='p-2 m-2 ml-5'
        placeholder='Enter Todo Name'
        onChange={(e) => setTodo({...todo,name:e.target.value})}
        />
        <input 
        type="text" 
        name='todo'
        value={todo.description}
        className='p-2 m-2 ml-5'
        placeholder='Enter Todo Description'
        onChange={(e) => setTodo({...todo, description:e.target.value})}
        />
        <select 
        value={todo.status}
        onChange={(e) => setTodo({...todo, status:e.target.value})}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
        <button
        className='bg-green-600 p-2 m-2 hover:bg-green-800 rounded-md'
        onClick={handleAddTodo}
        >AddTodo</button>
      </div>
      <br />
      <div className='bg-lime-600 p-2 m-2 rounded-md w-1/2 ml-90'>
        <h2 className='text-center'>All Todos List</h2>
        {todos.length === 0 ? (
            "Todos are not available!"
        ) : (
            <ul className=''>
                {todos.map((todo, index) => (
                    <li 
                    key={index}
                    className='bg-orange-700 m-4 p-2 w-1/2 rounded-md ml-40 flex justify-between'
                    >
                      <div>
                        <p><strong>Name:</strong> {todo.name}</p>
                        <p><strong>Description:</strong> {todo.description}</p>
                        <p><strong>Status:</strong> {todo.status}</p>
                      </div>
                      <div>
                        <button 
                        onClick={() => handleUpdate(index)}
                        className='bg-teal-600 p-2 m-2 rounded-md'
                        >
                          Update
                        </button>
                        <button 
                        onClick={() => handleDelete(index)}
                        className='bg-red-700 p-2 m-2 rounded-md'
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                ))}
            </ul>
        )}
      </div>
    </>
  )
}

export default AddTodo
