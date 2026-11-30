import {HashRouter,Route,Routes} from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import QuickViewModal from './components/QuickViewModal'
import WhatsAppButton from './components/WhatsAppButton'
import {ToastProvider} from './context/ToastContext'
import {WishlistProvider} from './context/WishlistContext'
import {CartProvider} from './context/CartContext'
import {UIProvider} from './context/UIContext'
import Home from './pages/Home'
import Products from './pages/Products'
import HorseProducts from './pages/HorseProducts'
import CamelProducts from './pages/CamelProducts'
import ProductDetails from './pages/ProductDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Offers from './pages/Offers'
import Wishlist from './pages/Wishlist'
export default function App(){
  return(<ToastProvider><WishlistProvider><CartProvider><UIProvider><HashRouter>
    <Header/><main className="min-h-[60vh]"><Routes>
      <Route path="/" element={<Home/>}/><Route path="/products" element={<Products/>}/><Route path="/horses" element={<HorseProducts/>}/><Route path="/camels" element={<CamelProducts/>}/>
      <Route path="/product/:id" element={<ProductDetails/>}/><Route path="/offers" element={<Offers/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/cart" element={<Cart/>}/><Route path="*" element={<Home/>}/>
    </Routes></main><Footer/><CartDrawer/><QuickViewModal/><WhatsAppButton/>
  </HashRouter></UIProvider></CartProvider></WishlistProvider></ToastProvider>)
}
