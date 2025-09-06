import Signup from './components/Signup';
import Login from './components/Login';
import Main from './components/Main';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

function privateRoute({children}){
  const token = localStorage.getItem('token');
  return token?children:<Navigate to = '/login'/>
}
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/"element={
        <privateRoute>
          <Main/>
        </privateRoute>
      }

      />
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element ={<Signup/>}/>
      <Route path="*" element = {<Navigate to = '/' replace/>} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;