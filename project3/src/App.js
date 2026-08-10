import './App.css';

import Contact from './Component/Contact/Contact';
import Cform from './Component/Contactform/Cform';
import Nav from './Component/Nav/Nav';
function App() {
  return (
    <div >
      <Nav/>
      <main className="main">
        <Contact/>
        <Cform/>
        </main>
          
    </div>
  );
}

export default App;
