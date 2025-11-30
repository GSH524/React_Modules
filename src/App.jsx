 import React from 'react';
 import { Route,Routes } from 'react-router-dom';
import Starting from './pages/Starting';
import BackgroundColor from './components/BackgroundColor';
import Status from './components/Status';
import Quotes from './components/Quotes';
import ProgressBar from './components/ProgressBar';
import LikeApp from './components/LikeApp';
 
 const App = () => {
   return (
     <>
     <Starting/>
     <Routes>
      
      <Route path='/bgcolor' element={<BackgroundColor/>}/>
      <Route path='/status' element={<Status/>}/>
      <Route path='/quotes' element={<Quotes/>}/>
      <Route path='/progressbar' element={<ProgressBar/>}/>
      <Route path='/likeapp' element={<LikeApp/>}/>
     </Routes>
     </>
   );
 }
 
 export default App;
 