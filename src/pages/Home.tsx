import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {Award,Headphones,Stethoscope,Truck} from 'lucide-react'
import {PRODUCTS} from '../data/products'
import {ARTICLES,BRANDS} from '../data/categories'
import ProductGrid from '../components/ProductGrid'
import CategoryCard from '../components/CategoryCard'
import ProductImage from '../components/ProductImage'
import Reveal from '../components/Reveal'
import {useToast} from '../context/ToastContext'
function Hero(){
  const [a,setA]=useState<'horse'|'camel'>('horse'),[auto,setAuto]=useState(true)
  useEffect(()=>{if(!auto)return;const t=setInterval(()=>setA(x=>x==='horse'?'camel':'horse'),5000);return()=>clearInterval(t)},[auto])
  const show=PRODUCTS.filter(p=>p.animal===a&&p.stock!=='out').slice(0,3)
  return(<section className="bg-gradient-to-l from-primary via-[#12b5a6] to-secondary text-white"><div className="mx-auto grid max-w-[1240px] items-center gap-6 px-4 py-8 lg:grid-cols-[1.1fr_.9fr] lg:py-10">
    <div><h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">كل ما يحتاجه خيلك وإبلك في مكان واحد</h1>
      <p className="my-4 max-w-lg opacity-95">اكتشف مجموعة متكاملة من المنتجات البيطرية والمكملات الغذائية ومستلزمات العناية بالخيل والإبل.</p>
      <div className="flex flex-wrap gap-3"><Link to="/products" className="btn !bg-white !text-secondary">تسوق الآن</Link><Link to={a==='horse'?'/horses':'/camels'} className="btn btn-o !border-white !bg-transparent !text-white hover:!bg-white/15">اكتشف منتجاتنا</Link></div>
      <div className="mt-5 inline-flex rounded-full bg-white/20 p-1" role="tablist">{(['horse','camel'] as const).map(k=><button key={k} role="tab" aria-selected={a===k} onClick={()=>{setA(k);setAuto(false)}} className={`rounded-full px-5 py-1.5 text-sm font-bold transition ${a===k?'bg-white text-secondary':'hover:bg-white/20'}`}>{k==='horse'?'الخيل':'الإبل'}</button>)}</div></div>
    <div key={a} className="animate-slide grid grid-cols-3 gap-3">{show.map((p,i)=><Link key={p.id} to={`/product/${p.id}`} className={`animate-floaty overflow-hidden rounded-2xl border-2 border-white/60 shadow-xl ${i===1?'-translate-y-3':''}`} style={{animationDelay:`${i*.4}s`}}><ProductImage p={p} className="aspect-[4/5] w-full"/></Link>)}</div></div></section>)
}
export default function Home(){
  const toast=useToast()
  const best=[...PRODUCTS].sort((a,b)=>b.sales-a.sales).slice(0,4)
  const why=[[Award,'منتجات أصلية وموثوقة'],[Stethoscope,'خبرة في المنتجات البيطرية'],[Truck,'شحن لجميع مناطق المملكة'],[Headphones,'دعم وخدمة عملاء']] as const
  return(<>
    <Hero/>
    <Reveal className="mx-auto max-w-[1240px] px-3 py-9 sm:px-4"><h2 className="mb-4 text-2xl font-extrabold">تسوّق حسب الحيوان</h2><div className="grid gap-4 md:grid-cols-2"><CategoryCard to="/horses" title="منتجات الخيل" desc="مكملات وعناية وتغذية للخيل الأصيلة" from="#0e9f94" via="#0891b2"/><CategoryCard to="/camels" title="منتجات الإبل" desc="تغذية وفيتامينات ومستلزمات بيطرية للإبل" from="#f59e2b" via="#f97316"/></div></Reveal>
    <Reveal className="bg-surface py-9"><div className="mx-auto max-w-[1240px] px-3 sm:px-4"><div className="mb-4 flex items-end justify-between"><h2 className="text-2xl font-extrabold">منتجات مميزة</h2><Link to="/products" className="btn btn-o !min-h-9 text-sm">عرض الكل</Link></div><ProductGrid items={PRODUCTS.slice(0,8)}/></div></Reveal>
    <Reveal className="mx-auto max-w-[1240px] px-3 py-9 sm:px-4"><div className="mb-4 flex items-end justify-between"><h2 className="text-2xl font-extrabold">الأكثر مبيعًا</h2><Link to="/products" className="btn btn-o !min-h-9 text-sm">عرض جميع المنتجات</Link></div><ProductGrid items={best}/></Reveal>
    <Reveal className="bg-surface py-9"><div className="mx-auto max-w-[1240px] px-3 sm:px-4"><h2 className="mb-4 text-2xl font-extrabold">لماذا حلال الخير؟</h2><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{why.map(([I,t])=><div key={t} className="rounded-xl border border-border bg-white p-5 text-center transition hover:-translate-y-1 hover:border-primary hover:shadow-lg"><span className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-full bg-surface-alt text-primary"><I/></span><b>{t}</b></div>)}</div></div></Reveal>
    <Reveal className="mx-auto max-w-[1240px] px-3 py-9 sm:px-4"><div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-l from-accent to-orange-400 p-7 text-white"><div><h2 className="text-2xl font-extrabold">عروض حلال الخير</h2><p>اكتشف عروضنا المميزة على منتجات الخيل والإبل.</p></div><Link to="/offers" className="btn !bg-white !text-secondary">اكتشف العروض</Link></div></Reveal>
    <Reveal className="bg-surface py-9"><div className="mx-auto max-w-[1240px] px-3 sm:px-4"><h2 className="mb-4 text-2xl font-extrabold">العلامات التجارية</h2><div className="flex gap-3 overflow-x-auto pb-2">{BRANDS.map(b=><span key={b} dir="ltr" className="min-w-36 shrink-0 rounded-xl border border-border bg-white p-4 text-center font-extrabold tracking-widest text-text-muted">{b}</span>)}</div></div></Reveal>
    <Reveal className="mx-auto max-w-[1240px] px-3 py-9 sm:px-4"><h2 className="mb-4 text-2xl font-extrabold">المعرفة البيطرية</h2><div className="grid gap-4 md:grid-cols-3">{ARTICLES.map(a=><article key={a.t} className="overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className="h-36" style={{background:`linear-gradient(135deg,${a.c},${a.c}99)`}}/><div className="p-4"><h3 className="font-bold">{a.t}</h3><p className="my-1 text-sm text-text-muted">{a.d}</p><button className="btn btn-o !min-h-9 text-sm" onClick={()=>toast('المقال سيتوفر قريباً')}>اقرأ المزيد</button></div></article>)}</div></Reveal>
  </>)
}
