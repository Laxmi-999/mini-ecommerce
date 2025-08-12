import { Routes, Route } from 'react-router-dom';
import LoginForm from './pages/login';
import Product from './pages/product';
import Cart from './pages/cart';

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginForm />} /> 
        <Route path="/products" element={< Product/>} />
        <Route path="/cart" element={<Cart />} /> 
        <Route path="/" element={<h2>Welcome Home!</h2>} /> {/* Optional home route */}
      </Routes>
    </>
  );
}

export default App;