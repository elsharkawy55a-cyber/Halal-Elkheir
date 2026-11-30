import {useMemo,useState} from 'react'
import {useSearchParams} from 'react-router-dom'
import type {Animal} from '../types'
import {PRODUCTS,searchProducts} from '../data/products'
import {FILTERS} from '../data/categories'
import ProductGrid from '../components/ProductGrid'
import PageBanner from '../components/PageBanner'
const META={all:['جميع المنتجات','تصفح كامل منتجاتنا للخيل والإبل.','#0e9f94','#0891b2'],horse:['منتجات الخيل','مكملات غذائية وعناية ومنتجات بيطرية للخيل الأصيلة.','#0891b2','#0e9f94'],camel:['منتجات الإبل','تغذية وفيتامينات ومستلزمات بيطرية للإبل.','#f59e2b','#f97316']} as const
export default function Products({scope}:{scope?:Animal}){
  const [sp]=useSearchParams(),[f,setF]=useState('all'),[sort,setSort]=useState(''),[q,setQ]=useState(sp.get('q')||''),[max,setMax]=useState(300)
  const m=META[scope??'all'],chips=FILTERS.filter(x=>!scope||!['horse','camel'].includes(x.key))
  const list=useMemo(()=>{
    let r=PRODUCTS.filter(p=>(!scope||p.animal===scope)&&(f==='all'||p.animal===f||p.type===f)&&p.price<=max)
    r=searchProducts(r,q)
    const s:Record<string,(a:typeof r[0],b:typeof r[0])=>number>={pa:(a,b)=>a.price-b.price,pd:(a,b)=>b.price-a.price,bs:(a,b)=>b.sales-a.sales,rt:(a,b)=>b.rating-a.rating}
    return s[sort]?[...r].sort(s[sort]):r},[scope,f,sort,q,max])
  const reset=()=>{setF('all');setSort('');setQ('');setMax(300)}
  return(<><PageBanner title={m[0]} desc={m[1]} from={m[2]} to={m[3]}/>
    <div className="mx-auto max-w-[1240px] px-3 pb-6 sm:px-4">
      <div className="mb-3 flex flex-wrap items-center gap-3"><input className="inp min-w-48 flex-1" type="search" placeholder="ابحث في المنتجات…" aria-label="بحث" value={q} onChange={e=>setQ(e.target.value)}/>
        <select className="inp !w-auto" aria-label="الترتيب" value={sort} onChange={e=>setSort(e.target.value)}><option value="">الترتيب الافتراضي</option><option value="pa">السعر من الأقل للأعلى</option><option value="pd">السعر من الأعلى للأقل</option><option value="bs">الأكثر مبيعًا</option><option value="rt">الأعلى تقييمًا</option></select>
        <label className="flex items-center gap-2 text-sm font-semibold">السعر حتى {max} ر.س<input type="range" min={40} max={300} step={5} value={max} onChange={e=>setMax(+e.target.value)} className="accent-primary"/></label></div>
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1">{chips.map(c=><button key={c.key} onClick={()=>setF(c.key)} className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition ${f===c.key?'border-primary bg-primary text-white shadow-md shadow-primary/30':'border-border bg-white hover:bg-surface-alt'}`}>{c.label}</button>)}</div>
      <p className="mb-3 text-sm text-text-muted">{list.length.toLocaleString('ar-SA')} منتج</p>
      {list.length?<ProductGrid items={list}/>:<div className="py-16 text-center text-text-muted"><p className="text-lg font-bold">لا توجد نتائج مطابقة</p><p>جرّب كلمات أخرى أو غيّر التصنيف.</p><button className="btn btn-o mt-3" onClick={reset}>إعادة ضبط</button></div>}</div></>)
}
