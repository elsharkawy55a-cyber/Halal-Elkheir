import {useState} from 'react'
import {Link} from 'react-router-dom'
import {Check,Eye,Heart,ShoppingCart} from 'lucide-react'
import type {Product} from '../types'
import ProductImage from './ProductImage'
import Stars from './Stars'
import {discount,fmt} from '../data/products'
import {STOCK_LABEL} from '../data/categories'
import {useCart} from '../context/CartContext'
import {useWishlist} from '../context/WishlistContext'
import {useUI} from '../context/UIContext'
const SC={in:'text-emerald-600',low:'text-amber-600',out:'text-red-600'}
export default function ProductCard({p}:{p:Product}){
  const {add}=useCart(),{has,toggle}=useWishlist(),{setQuick}=useUI(),[ok,setOk]=useState(false),fav=has(p.id)
  return(<article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/15">
    {p.old>0&&<span className="absolute start-2 top-2 z-10 rounded-md bg-accent px-2 py-0.5 text-xs font-bold text-white">-{discount(p)}%</span>}
    <Link to={`/product/${p.id}`} className="block aspect-square overflow-hidden bg-surface"><ProductImage p={p} className="h-full w-full transition-transform duration-500 group-hover:scale-110"/></Link>
    <div className="flex flex-1 flex-col gap-0.5 p-3">
      <Stars r={p.rating}/>
      <h3 className="text-[15px] font-bold leading-snug"><Link to={`/product/${p.id}`} className="hover:text-secondary">{p.ar}</Link></h3>
      <div dir="ltr" className="text-start text-xs text-text-muted">{p.en}</div>
      <div className="mt-1 text-lg font-extrabold text-secondary">{fmt(p.price)}{p.old>0&&<s className="ms-2 text-xs font-normal text-text-muted">{fmt(p.old)}</s>}</div>
      <div className={`text-xs font-bold ${SC[p.stock]}`}>{STOCK_LABEL[p.stock]}{p.rx&&' · بوصفة'}</div>
      <div className="mt-auto flex gap-1.5 pt-2">
        <button disabled={p.stock==='out'} onClick={()=>{add(p.id);setOk(true);setTimeout(()=>setOk(false),1100)}} className={`btn !min-h-9 flex-1 !px-2 text-sm ${ok?'!bg-emerald-500':''}`}>{ok?<Check size={16}/>:<ShoppingCart size={16}/>}<span className="hidden sm:inline">{ok?'تمت الإضافة':'أضف للسلة'}</span></button>
        <button aria-label="المفضلة" onClick={()=>toggle(p.id)} className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition ${fav?'border-red-300 bg-red-50 text-red-500':'border-border hover:bg-surface-alt'}`}><Heart size={16} className={fav?'fill-red-500':''}/></button>
        <button aria-label="نظرة سريعة" onClick={()=>setQuick(p)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border hover:bg-surface-alt"><Eye size={16}/></button>
      </div></div></article>)
}
