import {useEffect,useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {Heart,Minus,Plus,ShoppingCart} from 'lucide-react'
import {byId,discount,fmt,PRODUCTS} from '../data/products'
import {ANIMAL_NAMES,STOCK_LABEL,TYPE_NAMES} from '../data/categories'
import ProductImage from '../components/ProductImage'
import ProductGrid from '../components/ProductGrid'
import Stars from '../components/Stars'
import {useCart} from '../context/CartContext'
import {useWishlist} from '../context/WishlistContext'
export default function ProductDetails(){
  const {id}=useParams(),p=byId(Number(id)),[v,setV]=useState(0),[n,setN]=useState(1),{add}=useCart(),{has,toggle}=useWishlist()
  useEffect(()=>{setV(0);setN(1);window.scrollTo(0,0)},[id])
  if(!p)return <div className="py-20 text-center">المنتج غير موجود. <Link className="btn mt-3" to="/products">العودة للمنتجات</Link></div>
  const rows:[string,string][]=[['التصنيف',`${ANIMAL_NAMES[p.animal]} · ${TYPE_NAMES[p.type]}`],...p.specs,['الشركة المصنعة',p.brand]]
  return(<div className="mx-auto max-w-[1240px] px-3 pb-6 sm:px-4">
    <nav className="py-3 text-sm text-text-muted"><Link to="/">الرئيسية</Link> › <Link to={p.animal==='horse'?'/horses':'/camels'}>{ANIMAL_NAMES[p.animal]}</Link> › {p.ar}</nav>
    <div className="grid gap-8 md:grid-cols-2">
      <div><ProductImage p={p} v={v} className="aspect-square w-full rounded-2xl"/><div className="mt-2 flex gap-2">{[0,1,2].map(i=><button key={i} onClick={()=>setV(i)} aria-label={`صورة ${i+1}`} className={`h-16 w-16 overflow-hidden rounded-lg border-2 transition ${v===i?'border-primary':'border-border'}`}><ProductImage p={p} v={i} className="h-full w-full"/></button>)}</div><p className="mt-1 text-xs text-text-muted">صور توضيحية — تُستبدل بصور المنتج الحقيقية.</p></div>
      <div><h1 className="text-2xl font-extrabold">{p.ar}</h1><div dir="ltr" className="text-start text-sm text-text-muted">{p.en}</div><div className="mt-1"><Stars r={p.rating}/></div>
        <div className="my-3 text-3xl font-extrabold text-secondary">{fmt(p.price)}{p.old>0&&<><s className="ms-3 text-base font-normal text-text-muted">{fmt(p.old)}</s><span className="ms-2 rounded-md bg-accent px-2 py-0.5 text-sm text-white">-{discount(p)}%</span></>}</div>
        <div className="font-bold">{STOCK_LABEL[p.stock]}</div><p className="my-3">{p.desc}</p>
        <div className="my-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm">{p.rx?'⚠️ يُصرف هذا المنتج بوصفة بيطرية، وسيتم التحقق قبل إتمام الطلب في المرحلة القادمة.':'يُرجى استشارة الطبيب البيطري قبل الاستخدام. بيانات الجرعات تُضاف من المصدر الرسمي للمنتج.'}</div>
        <table className="my-3 w-full text-sm"><tbody>{rows.map(([a,b])=><tr key={a} className="border-b border-border"><td className="w-2/5 py-2 text-text-muted">{a}</td><td>{b}</td></tr>)}</tbody></table>
        <div className="flex flex-wrap items-center gap-3"><div className="inline-flex items-center rounded-lg border border-border"><button aria-label="إنقاص" className="grid h-10 w-10 place-items-center hover:bg-surface-alt" onClick={()=>setN(Math.max(1,n-1))}><Minus size={16}/></button><b className="w-8 text-center">{n}</b><button aria-label="زيادة" className="grid h-10 w-10 place-items-center hover:bg-surface-alt" onClick={()=>setN(n+1)}><Plus size={16}/></button></div>
          <button className="btn" disabled={p.stock==='out'} onClick={()=>add(p.id,n)}><ShoppingCart size={18}/>أضف للسلة</button>
          <button aria-label="المفضلة" onClick={()=>toggle(p.id)} className={`grid h-11 w-11 place-items-center rounded-lg border ${has(p.id)?'border-red-300 bg-red-50 text-red-500':'border-border hover:bg-surface-alt'}`}><Heart className={has(p.id)?'fill-red-500':''}/></button></div></div></div>
    <h2 className="mb-3 mt-10 text-2xl font-extrabold">منتجات ذات صلة</h2><ProductGrid items={PRODUCTS.filter(x=>x.id!==p.id&&x.animal===p.animal).slice(0,4)}/></div>)
}
