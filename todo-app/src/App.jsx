import AddTodo from "./components/AddTodo"

function App() {

  return (
    <>
        <div className="bg-gray-600 m-0 p-5">
          <h2 className="text-3xl">Todo-App</h2>
          <p>Add your Todo for now and work on it anytime.</p>
        </div>
        <div className="">
          <AddTodo/>
        </div>
    </>
  )
}

export default App
