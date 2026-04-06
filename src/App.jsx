import { createContext, useState } from 'react'
import './App.css'
import Grandfather from './components/Grandfather'


const special = 'i LOB U'

export const UserContext = createContext('');
export const NewContext = createContext(null)


function App() {

  const [name, setName] = useState('')

  return (
    <>
      <div className=''>hello there!</div>


      <NewContext value={[name, setName]}>
        <UserContext value={special}>

          <Grandfather />

        </UserContext>


      </NewContext>
    </>


  )
}

export default App
