import { useState } from "react"
import Weather from "./Components/Weather"
import Userlist from "./Components/Userlist"
import Count from "./Components/Count"
import Greeting from "./Components/Greeting"

import { ThemeProvider } from "./Context/Themecontext"
const App = () => {
  
  // let tasks = ["Learn React", "Learn Tailwind CSS", "Build a React App"]
  const [tasks, settasks] = useState([])
  const [newTask, setNewTask] = useState("")
  const [name, setName] = useState("")
  const [submittedName, setsubmittedName] = useState("")

  let handleSubmit = () => {
    setsubmittedName(name)
    setName("")
  }

  let AddTask = () => {
    if (newTask == "") return;
    settasks([...tasks, newTask])
    setNewTask("")
  }


  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-black via-gray-900 to-black text-white px-2">
      {/* <Greeting name={submittedName} /> */}
      {submittedName && <Greeting name={submittedName} />}

      <Count />
     

      <input
        className="px-5 py-2 rounded-lg text-white border-1 border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3  "
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name" />
      <button onClick={handleSubmit} className="px-3 py-1 text-center text-white bg-blue-800 rounded-2xl">Name</button>
      <h1 className="text-3xl font-bold mb-5">Task Manager 🚀</h1>

      <input type="text"
        className="px-5 py-2 rounded-lg text-white border-1 border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3  "
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter a task ...."
      />

      <button onClick={AddTask} className="px-3 py-1 text-center text-white bg-blue-800 rounded-2xl">Add Task</button>

    {tasks.length===0 ? <p className="mt-5 text-gray-400">No tasks available. Please add a task.</p> : ( <ul className="px-3 py-2 mt-5 bg-gray-800 rounded-lg w-80">
        {tasks.map((task, index) => {
          return <li
            className="w-full flex flex-row items-center justify-between"
            key={index}
          >
            <span>{task}</span>
            <button 
            onClick={()=>{
              settasks(tasks.filter((t,i)=>i!==index))
            }}
            className="px-2 py-1  text-center bg-white rounded-2xl"
            >
              ❌
              </button>
          </li>

        })}
      </ul>) }

      {/* <Userlist /> */}
      <Weather />
    </div>
  )
}

export default App