import { Routes, Route } from 'react-router-dom';
import Home from './view/Home';
import Quiz from './view/Quiz';
import Result from './view/Result';
import Admin from './view/Admin';

function App() {
  return (

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Quiz' element={<Quiz/>}/>
      <Route path='/admin' element={<Admin/>} />
      <Route path='/Resultado' element={<Result/>}/>
    </Routes>

  );
}

export default App