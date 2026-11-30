import {Link} from 'react-router-dom'
import {X} from 'lucide-react'
import {useUI} from '../context/UIContext'
import {useCart} from '../context/CartContext'
import ProductImage from './ProductImage'
import {fmt} from '../data/products'
import {STOCK_LABEL} from '../data/categories'
export default function QuickViewModal(){
  const {quick:p,setQuick}=useUI(),{add}=useCart()
  if(!p)return null
  return(<div className="fixed inset-0 z-[62] grid place-items-center p-3" role="dialog" aria-modal="true" aria-label={p.ar}><div className="absolute inset-0 bg-black/50" onClick={()=>setQuick(null)}/>
    <div className="relative grid max-h-[92vh] w-full max-w-3xl gap-5 overflow-auto rounded-2xl bg-white p-5 md:grid-cols-2"><button className="icb absolute end-2 top-2 z-10 bg-white" aria-label="إغلاق" onClick={()=>setQuick(null)}><X/></button>
      <ProductImage p={p} className="aspect-square w-full rounded-xl"/>
      <div><h2 className="text-2xl font-extrabold">{p.ar}</h2><div dir="ltr" className="text-start text-sm text-text-muted">{p.en}</div><div className="my-2 text-2xl font-extrabold text-secondary">{fmt(p.price)}</div><div className="text-sm font-bold">{STOCK_LABEL[p.stock]}</div><p className="my-3 text-sm">{p.desc}</p>
        {p.rx&&<div className="mb-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm">يُصرف هذا المنتج بوصفة بيطرية.</div>}
        <div className="flex gap-2"><button className="btn flex-1" disabled={p.stock==='out'} onClick={()=>add(p.id)}>أضف للسلة</button><Link to={`/product/${p.id}`} onClick={()=>setQuick(null)} className="btn btn-o">التفاصيل</Link></div></div></div></div>)
}
