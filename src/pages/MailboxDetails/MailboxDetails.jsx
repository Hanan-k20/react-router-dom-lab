import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'

function MailboxDetails() {
const [mailbox ,setMailbox] = useState(null) 
const {mailboxId}= useParams()
console.log(mailboxId)
  

 
 async function getMailbox() {
  try {
    const foundMailbox=await axios.get(import.meta.env.VITE_API_URL+'/mailboxes/' + mailboxId )
    setMailbox(foundMailbox.data)

  } catch (error) {
  console.log(error)
}}

     useEffect(()=>{
      getMailbox()
    },[mailboxId])
  


 

  return (
    <div>
     <h1>Mailbox Details</h1> 
     {mailbox? (<>
     <h2>owner:{mailbox.owner}</h2>
     <p>size:{mailbox.size}</p>
    
    
     </>)
     :<h2>Loading...</h2>}
    </div>
  )
}

export default MailboxDetails

