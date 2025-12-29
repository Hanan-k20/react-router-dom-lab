import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function MailboxForm() {
   const [formData, setFormData] = useState({
        owner: '',
        size: ''
    })

    const navigate = useNavigate()
    async function handleSubmit(event){
    event.preventDefault()
    
    try{
    const createdMailboxes = await axios.post(`${import.meta.env.VITE_API_URL}/mailboxes`, formData)
    navigate('/mailboxes')

    }
    catch(error){
        console.log(error)
    }
  }

  function handleChange(event){
    setFormData({...formData, [event.target.name] : event.target.value})
  }


  useEffect(()=>{ console.log(formData)},[formData])

  return (
    <div>
       <h1>New Mailbox</h1>
       <form onSubmit={handleSubmit}>
            <label htmlFor="owner"> Owner:</label>
            <input onChange={handleChange} value={formData.owner} name='owner' id='owner' type="text" />

            <label htmlFor="size">Size:</label>
            <select name="size" value={formData.size} onChange={handleChange}>
              <option value="" > Select Size </option>
              <option value="Small">   Small    </option>
              <option value="Medium">  Medium   </option>
              <option value="Large">   Large    </option>
            </select>

            
            <button>Create Mailboxes</button>
        </form>
      
    </div>
  )
}

export default MailboxForm
