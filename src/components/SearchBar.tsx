import {useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {Search} from 'lucide-react'
import {PRODUCTS,searchProducts} from '../data/products'
import ProductImage from './ProductImage'
export default function SearchBar({className='',onDone}:{className?:string;onDone?:()=>void}){
  const [q,setQ]=useState(''),[open,setOpen]=useState(false),nav=useNavigate()
  const res=q.trim()?searchProducts(PRODUCTS,q).slice(0,6):[]
  const go=()=>{if(q.trim()){nav(`/products?q=${encodeURIComponent(q.trim())}`);setOpen(false);onDone?.()}}
  return(
    <div className={`relative ${className}`}>
      <Search size={17} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-muted"/>
      <input className="inp ps-10 !rounded-full bg-surface" type="search" placeholder="ابحث بالعربي أو English…" aria-label="بحث" value={q} onChange={e=>{setQ(e.target.value);setOpen(true)}} onKeyDown={e=>e.key==='Enter'&&go()} onBlur={()=>setTimeout(()=>setOpen(false),150)} onFocus={()=>setOpen(true)}/>
      {open&&q.trim()&&<div className="absolute inset-x-0 top-12 z-50 max-h-80 overflow-auto rounded-xl border border-border bg-white shadow-2xl">
        {res.length?res.map(p=><Link key={p.id} to={`/product/${p.id}`} onClick={()=>{setQ('');onDone?.()}} className="flex items-center gap-3 p-2 text-sm hover:bg-surface"><ProductImage p={p} className="h-10 w-10 rounded-lg"/><span>{p.ar}<br/><small dir="ltr" className="text-text-muted">{p.en}</small></span></Link>)
        :<p className="p-4 text-sm text-text-muted">لا توجد نتائج لـ «{q}»</p>}
      </div>}
    </div>)
}
