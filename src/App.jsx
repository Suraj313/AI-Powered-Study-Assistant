import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Chat from './pages/Chat';
import Home from './pages/Home';

export default function App(){
  return(
    
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/chat' element={<Chat/>} />
      </Routes>
    </Router>
 
  )
}