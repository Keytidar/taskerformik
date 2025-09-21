import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Todo from './components/Todo'
import Nodes from './components/Nodes'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'

function App() {

  return (
  <>
    <Navbar />
      <div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/home' element={<Home />} />
          <Route path='/nodes' element={<Nodes />} />
          <Route path='/tasks' element={<Todo />} />
        </Routes>
      </div>
  </>
  )
}

export default App
