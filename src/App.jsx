  import React, {useState} from 'react'


  const App = () => {


  const [title, setTitle] = useState('')
  const [details,setDetails] = useState('')

  const [task, setTask] = useState([])


  
  
  const submitHandler = (e) => {
   e.preventDefault()
  
  const copyTask=[...task];
  copyTask.push({title,details})

  setTask(copyTask)

   setTitle('')
   setDetails('')

   

  }
   
  const deleteNote = (idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

   

   return (
     <div className='h-screen  bg-black text-white  lg:flex '>


       <form onSubmit={(e) =>{
        submitHandler(e)
       }}
       className='flex items-start  lg:w-1/2 flex-col gap-4 '>
       <h1 className='text-4xl'>Add Notes</h1>

        
        <input type="text" 
        placeholder='Enter notes heading'
        className='px-5 py-2 w-full border-2 rounded font-medium outline-none  '
        value={title}
        onChange={(e)=>{
        setTitle(e.target.value)

      }}
        />

        <textarea 
        type="text"
        className='px-5 py-2 w-full h-32 border-2 rounded font-medium flex items-start flex-row outline-none  '
        placeholder='Enter Details'
        value={details}
        onChange={(e)=>{
        setDetails(e.target.value)
        }}
        />

        <button 
        className=' text-black bg-white w-full  active:scale-95 font-medium outline-none px-5 py-2 gap-5 rounded'>Add Notes</button>
      </form>
      <div className='lg:w-1/2 lg:border-1-2 p-10'>
       <h1 className='text-4xl font-bold'>Recent notes</h1>
       <div className='flex flex-wrap  items-start gap-5 mt-5 h-[90%] overflow-auto'>
        {task.map(function(elem, idx){

          return  <div key={idx} className='relative h-52 w-40  rounded-2xl  text-black p-8 bg-cover bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
          <h3 className='leading-tight text-xl font-bold '>{elem.title}</h3>
          <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.details}</p>
          <button onClick={()=>{
            deleteNote(idx)
          }} className=' w-full cursor-pointer text-xs rounded font-bold bg-red-400 active:scale-95'>Delete</button>

          </div>
        })}
      
      
       
       </div>
       </div>
       
      </div>
   )
 
  }

 
 export default App