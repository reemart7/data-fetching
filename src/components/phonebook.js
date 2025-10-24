import React from 'react'
import { useState } from 'react';

function PhoneBook() {
    const [input, setInput] = useState("")
    const [number, setNumber] = useState("")
    const [person, setPerson] = useState([
        {
            name: "Passion web",
            number: '09087654',
            id: 1
            
        }
    ])

    console.log(person)

    const handleSubmit = (e) => {
      
        e.preventDefault();

        if (input === '' || number === '') {
            return 
        }

       

        const personObj = {
            name: input,
            number: number,
            id: input.length + 1

        }

        setPerson(person.concat(personObj))
        setInput("")
        setNumber("")

    
       
        


        
    }

    const handleInput = (e) => {

  setInput(e.target.value)
        
    }
  return (
      <form onSubmit={handleSubmit}>
          <div className="">
              <label htmlFor="">Name: </label>
              <input type="text" value={input} onChange={handleInput} />
              
          </div>
          <div className="">
              <label htmlFor="">Number</label>
              <input type="text" value={number} onChange={(e) => setNumber(e.target.value)} />
          </div>
          <button>Add</button>
          <div className="">
              {person.map((p) => <li key={p.id}>{p.name} {p.number}</li>)}
          </div>
        <p></p>
          
    </form>
  )
}

export default PhoneBook


