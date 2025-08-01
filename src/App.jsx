import "./App.css";
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Nav from "./Components/Nav/Nav.jsx"
import Footer from "./Components/Footer/Footer.jsx"
import Index from "./Components/Pages/Index.jsx"
import Productdetails from "./Components/Pages/Productdetails.jsx"
import Wishlist from "./Components/Pages/Wishlist.jsx"
import Cart from "./Components/Pages/Cart.jsx"
import Checkout from "./Components/Pages/Checkout.jsx"
import About from "./Components/Pages/About.jsx";
import Blog from "./Components/Pages/Blog.jsx";
import Contact from "./Components/Pages/Contact.jsx";
import Shop from "./Components/Pages/Shop.jsx";
import Stores from "./Components/Pages/Stores.jsx";
import SearchPage from './Components/Pages/SearchPage';
function App() {
  return (
    
     <div className="d-flex flex-column min-vh-100">
      <Nav/>
      <Routes>
       <Route path='/' element={<Index/>}/>
       <Route path='/product/:id' element={<Productdetails/>} />
        <Route path='/wishlist' element={<Wishlist/>}/> 
        <Route path='/cart' element={<Cart/>}/> 
        <Route path='/checkout' element={<Checkout/>}/> 
        <Route path='/about' element={<About />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/stores' element={<Stores />} />
        <Route path="/search" element={<SearchPage />} />

      </Routes>
      <Footer/>
      </div>
      
    
  );
}

export default App
