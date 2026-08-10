import './App.css';
import cakeImage from './images/cake.jpg'; 
import Footer from "./Footer";
import cakelogo from './images/c.png';
import cakelogo2 from './images/c2.png';
function App() {
  return (
        
        <div className="image-container">

    <div className="App">
      <nav className="navbar">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Menu</li>
          <li>Visit Us</li>
          <li>Order Now</li>
        </ul>
      </nav>

<h1 className="hero-title">
  <img src={cakelogo} alt="logo" className="cake-logo" />
  Levain Bakery
</h1>
      
            <img src={cakeImage} alt="Delicious Cake" className="cake-img" />
<div className="overlay">
          <h2 className="caption">Delicious Cakes for Every Occasion <img src={cakelogo2} alt="cake" className='cake2'/> </h2>
          <button className="order-btn">Order Now</button>
        </div>
      </div>
     <footer className="footer">
      <p>© 2025 Levain Bakery. All Rights Reserved.</p>
      <p>Follow us on 
        <a href="#"> Instagram</a> | 
        <a href="#"> Facebook</a>
      </p>
    </footer>

    </div>
  );
}

export default App;
