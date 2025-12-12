import React from 'react';
import Navbar from './components/Navbar';
import Register from './components/auth/Register';
import AddWaterIntake from './components/auth/AddWaterIntake';

function App() {
  return(
  <div>
    <Navbar/>
    <AddWaterIntake/>
  </div>
);
}

export default App;