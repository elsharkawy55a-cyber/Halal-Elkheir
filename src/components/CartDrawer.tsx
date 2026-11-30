import {Link} from 'react-router-dom'
import {Minus,Plus,ShoppingCart,Trash2,X} from 'lucide-react'
import {useCart} from '../context/CartContext'
import {useUI} from '../context/UIContext'
import {byId,fmt} from '../data/products'
import ProductImage from './ProductImage'
export function CartLines(){
  const {items,setQty,remove}=useCart()
  return <>{Object.entries(items).map(([i,q])=>{const p=byId(+i);if(!p)return null
    return <div key={i} className="flex gap-3 border-b border-border py-3"><ProductImage p={p} className="h-16 w-16 shrink-0 rounded-lg"/>
      <div className="flex-1 text-sm"><Link to={`/product/${p.id}`} className="font-bold hover:text-secondary">{p.ar}</Link><div className="font-bold text-secondary">{fmt(p.price)}</div>
        <div className="mt-1 inline-flex items-center rounded-lg border border-border"><button aria-label="إنقاص" className="grid h-8 w-8 place-items-center hover:bg-surface-alt" onClick={()=>setQty(p.id,q-1)}><Minus size={14}/></button><span className="w-8 text-center font-bold">{q}</span><button aria-label="زيادة" className="grid h-8 w-8 place-items-center hover:bg-surface-alt" onClick={()=>setQty(p.id,q+1)}><Plus size={14}/></button></div></div>
      <button aria-label="حذف" onClick={()=>remove(p.id)} className="self-start p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={17}/></button></div>})}</>
}
export default function CartDrawer(){
  const {cartOpen,setCartOpen}=useUI(),{count,subtotal}=useCart()
  return(<><div onClick={()=>setCartOpen(false)} className={`fixed inset-0 z-[60] bg-black/50 transition-opacity ${cartOpen?'opacity-100':'pointer-events-none opacity-0'}`}/>
    <aside aria-label="السلة" className={`fixed inset-y-0 start-0 z-[61] flex w-[min(400px,100%)] flex-col bg-white shadow-2xl transition-transform duration-300 ${cartOpen?'translate-x-0':'-translate-x-full rtl:translate-x-full'}`} style={cartOpen?{}:{visibility:'hidden',transitionProperty:'transform,visibility'}}>
      <div className="flex items-center justify-between border-b border-border p-4 font-extrabold">سلة التسوق<button className="icb" aria-label="إغلاق" onClick={()=>setCartOpen(false)}><X/></button></div>
      <div className="flex-1 overflow-auto px-4">{count?<CartLines/>:<div className="grid place-items-center gap-3 py-16 text-text-muted"><ShoppingCart size={44}/><p>سلتك فارغة</p><Link to="/products" onClick={()=>setCartOpen(false)} className="btn">تسوّق الآن</Link></div>}</div>
      {count>0&&<div className="space-y-3 border-t border-border p-4"><div className="flex justify-between rounded-xl bg-surface p-3 text-lg font-extrabold"><span>المجموع</span><span>{fmt(subtotal)}</span></div><Link to="/cart" onClick={()=>setCartOpen(false)} className="btn w-full">عرض السلة</Link></div>}
    </aside></>)
}
