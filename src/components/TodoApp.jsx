import React, { useState } from 'react'

const TodoApp = () => {

    const [task, setTask] = useState("")
    const [allTasks, setAllTasks] = useState([])

    const addTask = ()=> {
      if(task.trim() === "") return;
      // console.log("Adding task")
      setAllTasks ([...allTasks, {id: Date.now(), text: task}])
       setTask("")
    }
  
    // console.log(allTasks)

    // console.log(task)

    // Delete Task Functionality 
    const deleteTask = (id)=> {
      // console.log(id)
      const existingTasks = allTasks.filter((task) => task.id !== id )
      // console.log(existingTasks)
      setAllTasks(existingTasks)
    }

  return (
    <div> 
        
        <h1 className='text-2xl font-bold mb-4'>To do List App  </h1>

        {/* Input Field and Button */}
       <div className='flex gap-2'>
            <input value={task} 
            onChange= {(e) => setTask(e.target.value)}
            
            type="text" name="text" id="text" 
            placeholder='Enter a Task' 
            className='border p-2 rounded flex-grow'/>

            <button onClick={addTask} className='bg-blue-500 text-white px-4 py-2 rounded'>Add Task</button>
       </div>

       {/* Show Task */}
       <div>

            {
              allTasks.length > 0 ? <ul className='mt-4 space-y-2'>

                    {
                      allTasks.map((task, index) => (
                        <li className='flex justify-between items-center p-2 bg-gray-100 rounded shadow-sm' key={task.id}>
                          <span> {task.text} </span>
                          <button 
                          onClick={()=> deleteTask(task.id)}
                          className='bg-red-500 text-white px-2 py-1 rounded'>Delete</button>
                        </li>
                      ))
                    }

              </ul> : <p className='text-gray-600 mt-4'>No Tasks Yet. Add some!</p>
            }
            
       </div>


    </div>
  )
}

export default TodoApp