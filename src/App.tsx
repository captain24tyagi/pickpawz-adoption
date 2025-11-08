import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import AdopterProfile from './pages/AdopterAddProfile';
import ViewAdopterProfile from './pages/ViewAdopterProfile';
import PetProfile from './pages/PetCard';
import MessageScreen from './pages/MessageScreen';
import Chat from './pages/Chat';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#eaded2] font-poppins">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/register" element={<Register/>} />
          <Route path='/adopter-create-profile' element={<AdopterProfile/>} />
          <Route path='/adopter-profile' element={<ViewAdopterProfile/>} />
          <Route path='/home' element={<PetProfile/>} />
          <Route path='/chat' element={<MessageScreen/>} />
          <Route path='/chat/:id' element={<Chat/>} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;