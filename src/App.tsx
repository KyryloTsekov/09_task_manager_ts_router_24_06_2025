import { Route, Routes } from 'react-router-dom'
import './App.css'
import TaskList from './components/TaskList'
import UserList from './components/UserList'
import Layout from './components/Layout'
import PhotoList from './components/PhotoList'

function App() {

  return (
    <Routes>
      <Route path='/' element= {<Layout />}>
        <Route index element={<TaskList />}/>
        <Route path='/users' element={<UserList />} />
        <Route path='/photos' element={<PhotoList />} />
      </Route>
    </Routes>
  )
}

export default App
