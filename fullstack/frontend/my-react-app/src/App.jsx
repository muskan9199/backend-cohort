import React, { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [notes, setnotes] = useState([
    {
      title: "test title 1",
      description: "test description 1"
    },
    {
      title: "test title 2",
      description: "test description 2"
    },
    {
      title: "test title 3",
      description: "test description 3"
    },
    {
      title: "test title 4",
      description: "test description 4"
    }
  ]);


function fetchNotes() {
  axios.get("https://backend-cohort-fp6o.onrender.com/notes")
    .then((res) => {
      setnotes(res.data)
    })
}

function handleSubmit(e) {
  e.preventDefault()

  const { title, description } = e.target.elements
  console.log(title.value, description.value)

  axios.post("https://backend-cohort-fp6o.onrender.com/notes", {
    title: title.value,
    description: description.value
  })
  .then(res => {
    console.log(res.data)
    fetchNotes()
  })
}

function handleDeleteNote(noteId) {
  axios.delete("https://backend-cohort-fp6o.onrender.com/notes/" + noteId)
    .then(res => {
      console.log(res.data)
      fetchNotes()
    })
}




  return (
    <>
       
      <div>   { /* form creation */ }
        <form className="note-form" onSubmit={handleSubmit}>
          <input type="text"  name= "title" placeholder='Enter title'></input>
          <input type="text" name= "description" placeholder='enter description'></input>
          <button>Create note</button>
        </form>
      </div>

      {/* notes with title and description */}
      <div className='notes'>
        {
          notes.map(note => {
            return (
              <div className='note' key={note.title}>
                <h1>{note.title}</h1>
                <p>{note.description}</p>
                <button onClick={()=>{handleDeleteNote(note._id)}}>delete</button>
              </div>
            )
          })
        }
      </div>
    </>
  )
}

export default App