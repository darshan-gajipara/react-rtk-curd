import './App.css';
import Create from './components/Create';
import Navbar from './components/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Read from './components/Read';
import Update from './components/Update';
import RTK_Read from './components/rtk-quary/RTK_Read';
import RTK_Create from './components/rtk-quary/RTK_Create';
import RTK_Update from './components/rtk-quary/RTK_Update';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/create' element={<Create />} />
          <Route path='/' element={<Read />} />
          <Route path='/edit/:id' element={<Update />} />
          <Route path='/rtk-read' element={<RTK_Read />} />
          <Route path='/rtk-create' element={<RTK_Create />} />
          <Route path='/rtk-edit/:id' element={<RTK_Update />} />
        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
