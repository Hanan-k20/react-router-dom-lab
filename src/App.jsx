import React from 'react'
import {Route, Routes} from 'react-router-dom'
import NavBar from './components/NavBar/NavBar'
import MailboxDetails from './pages/MailboxDetails/MailboxDetails'
import MailboxForm from './pages/MailboxForm/MailboxForm'
import MailboxList from './pages/MailboxList/MailboxList'

function App() {
 
  return (
    <div>
        <NavBar/>
        <Routes>
          <Route path='/' element={<main><h1>Post Office</h1></main>}/>
          <Route path='/mailboxes' element={<MailboxList />}/>
          <Route path='/new-mailbox' element={<MailboxForm />}/>
          <Route path='/mailboxes/:mailboxId' element={<MailboxDetails/>}/>
          <Route path='*' element={<h1>404 page not found</h1>}/>
        </Routes>
    </div>
  )
}

export default App

