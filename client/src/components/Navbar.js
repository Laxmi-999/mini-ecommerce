import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Mini Ecommerce</h1>
        <ul className="flex space-x-6">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'text-blue-400 font-semibold' : 'hover:text-blue-300'
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? 'text-blue-400 font-semibold' : 'hover:text-blue-300'
              }
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? 'text-blue-400 font-semibold' : 'hover:text-blue-300'
              }
            >
              Products
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? 'text-blue-400 font-semibold' : 'hover:text-blue-300'
              }
            >
              Cart
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;