import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function MailboxList() {

 const [mailboxes, setMailboxes] = useState([])

  async function AllMailbox(){
  const allMailbox = await axios.get(`${import.meta.env.VITE_API_URL}/mailboxes`)
  setMailboxes(allMailbox.data) 
  }

    useEffect(()=>{
    AllMailbox()
  },[])

  return (
    <div>
      <h1>mailboxes List</h1>
            {mailboxes.map((oneMailbox)=>
            <div  key={oneMailbox._id} >
            <Link to={`/mailboxes/${oneMailbox._id }`}> {oneMailbox.owner} </Link>
            </div>
          )}

    </div>
  )
}

export default MailboxList
