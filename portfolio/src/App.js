import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from "./Component/Navbar";
import Home from './Page/Home';
import whatsappicon from './assest/watsapp.png';

function App() {
  return (
    <>
    <BrowserRouter>
      <div className="App">
        <div className='Header'>
        <Navbar/>
        </div>
        <div className='App'>
          <Routes>
            <Route path='/' element={<Home/>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        borderRadius: '50%',
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
        backgroundColor: '#FFFFFF8D', // optional for better contrast
        padding: '5px'
      }}>
        <a href="https://wa.me/+21658980803?text=hello! how can i help you ?" target='_blank' rel="noreferrer">
          <img src={whatsappicon} width="39" height="39" alt="whatsapp" style={{borderRadius: "50%"}} />
        </a>
      </div>

    </>
 
  );
}

export default App;
