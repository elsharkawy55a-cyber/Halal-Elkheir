import {Link} from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import ProductGrid from '../components/ProductGrid'
import {byId} from '../data/products'
import {useWishlist} from '../context/WishlistContext'
import type {Product} from '../types'
export default function Wishlist(){
  const {ids}=useWishlist(),items=ids.map(byId).filter((p):p is Product=>!!p)
  return <><PageBanner title="المفضلة"/><div className="mx-auto max-w-[1240px] px-3 sm:px-4">{items.length?<ProductGrid items={items}/>:<div className="py-16 text-center text-text-muted"><p>لم تضف أي منتج للمفضلة بعد.</p><Link to="/products" className="btn mt-3">تصفح المنتجات</Link></div>}</div></>
}
