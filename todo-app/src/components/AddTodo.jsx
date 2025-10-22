import { useEffect, useState } from "react";

function AddTodo() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [todo, setTodo] = useState({
    name: "",
    description: "",
    status: "pending",
  });

  const [editIndex, setEditIndex] = useState(null);
  const [updatedTodo, setUpdatedTodo] = useState({});
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  },[todos])

  const handleAddTodo = () => {
    if (todo.name.trim() === "" || todo.description.trim() === "") return;
    setTodos([...todos, todo]);
    setTodo({ name: "", description: "", status: "Pending" });
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleEdit = (todo, index) => {
    setEditIndex(index);
    setUpdatedTodo({ ...todo });
  };

  const handleUpdate = (index) => {
    const updatedList = [...todos];
    updatedList[index] = { ...updatedList[index], ...updatedTodo };
    setTodos(updatedList);
    setEditIndex(null);
  };

  const handleToggle = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index
          ? {
              ...todo,
              status: todo.status === "Completed" ? "Pending" : "Completed",
            }
          : todo
      )
    );
  };

  return (
    <>
      {/* Add Todo Form */}
      <div className="bg-neutral-700 p-2 m-2 rounded-md w-1/2 ml-90">
        <input
          type="text"
          value={todo.name}
          className="p-2 m-2 ml-5"
          placeholder="Enter Todo Name"
          onChange={(e) => setTodo({ ...todo, name: e.target.value })}
        />
        <input
          type="text"
          value={todo.description}
          className="p-2 m-2 ml-5"
          placeholder="Enter Todo Description"
          onChange={(e) => setTodo({ ...todo, description: e.target.value })}
        />
        <button
          className="bg-green-600 p-2 m-2 hover:bg-green-800 rounded-md"
          onClick={handleAddTodo}
        >
          AddTodo
        </button>
      </div>

      <br />

      <div className="flex justify-center ml-90">
        <input 
        type="text" 
        placeholder="Search Todos ..."
        className="p-2 rounded-md border border-gray-400 text-black"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 rounded-md border border-gray-400 text-black"
        >
          <option value="all">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Todo List */}
      <div className="bg-lime-600 p-2 m-2 rounded-md w-1/2 ml-90">
        <h2 className="text-center">All Todos List</h2>
        {todos.length === 0 ? (
          "Todos are not available!"
        ) : (
          <ul>
            {todos
            .filter(todo => filter === "all" || todo.status === filter)
            .filter((todo) => 
              todo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              todo.description.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((todo, index) => (
              <li
                key={index}
                className={`m-4 p-2 w-1/2 rounded-md ml-40 flex justify-between 
                      ${
                        todo.status === "Completed"
                          ? "bg-green-600"
                          : "bg-orange-800"
                      }`}
              >
                <div>
                  {editIndex === index ? (
                    <>
                      <input
                        type="text"
                        value={updatedTodo.name}
                        onChange={(e) =>
                          setUpdatedTodo({
                            ...updatedTodo,
                            name: e.target.value,
                          })
                        }
                        className="p-1 m-1"
                      />
                      <input
                        type="text"
                        value={updatedTodo.description}
                        onChange={(e) =>
                          setUpdatedTodo({
                            ...updatedTodo,
                            description: e.target.value,
                          })
                        }
                        className="p-1 m-1"
                      />
                    </>
                  ) : (
                    <>
                      <p>
                        <strong>Name : </strong> {todo.name}
                      </p>
                      <p>
                        <strong>Description : </strong> {todo.description}
                      </p>
                    </>
                  )}

                  <div className="flex space-x-2">
                    <input
                      type="checkbox"
                      checked={todo.status === "Completed"}
                      onChange={() => handleToggle(index)}
                    />
                    <p>
                      <strong>Status : </strong> {todo.status}
                    </p>
                  </div>
                </div>

                <div>
                  {editIndex === index ? (
                    <button
                      onClick={() => handleUpdate(index)}
                      className="bg-green-700 p-2 m-2 rounded-md"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEdit(todo, index)}
                      className="bg-teal-700 p-2 m-2 rounded-md"
                    >
                      Update
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-700 p-2 m-2 rounded-md"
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
  );
}

export default AddTodo;
