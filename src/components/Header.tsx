import {useState} from 'react'
import {Link,NavLink} from 'react-router-dom'
import {Heart,Menu,Search,ShoppingCart,Truck,Headphones,User,X} from 'lucide-react'
import emblem from '../assets/images/emblem.webp'
import SearchBar from './SearchBar'
import {useCart} from '../context/CartContext'
import {useWishlist} from '../context/WishlistContext'
import {useUI} from '../context/UIContext'
import {useToast} from '../context/ToastContext'
const NAV=[['/','الرئيسية'],['/products','جميع المنتجات'],['/horses','منتجات الخيل'],['/camels','منتجات الإبل'],['/offers','العروض'],['/about','من نحن'],['/contact','تواصل معنا']]
export default function Header(){
  const {count}=useCart(),{ids}=useWishlist(),{setCartOpen,menuOpen,setMenuOpen}=useUI(),toast=useToast(),[s,setS]=useState(false)
  const link=({isActive}:{isActive:boolean})=>`rounded-lg px-3 py-2 text-[15px] font-medium transition-colors ${isActive?'bg-surface-alt text-secondary':'hover:bg-surface hover:text-secondary'}`
  return(<>
    {/* بانر العلامة: شريط عريض رفيع باسم الصيدلية — يمر مع الصفحة ولا يثبّت */}
    <div className="border-b border-border bg-gradient-to-l from-surface-alt via-white to-surface-alt">
      <div className="mx-auto flex h-11 max-w-[1240px] items-center justify-between gap-3 px-3 sm:h-12 sm:px-4">
        <span className="hidden items-center gap-1.5 text-xs font-semibold text-secondary md:flex"><Truck size={15}/>شحن لجميع مناطق المملكة</span>
        <Link to="/" className="mx-auto flex items-center gap-3 md:mx-0" aria-label="حلال الخير — الرئيسية">
          <img src={emblem} alt="" width={64} height={34} className="h-8 w-auto sm:h-9"/>
          <span className="flex flex-col leading-tight"><span className="text-xl font-extrabold text-secondary sm:text-2xl">حلال الخير</span><span className="hidden text-[11px] font-semibold text-text-muted sm:block">صيدلية بيطرية للخيل والإبل · <b dir="ltr" className="tracking-widest">HALAL AL-KHAIR</b></span></span>
        </Link>
        <span className="hidden items-center gap-1.5 text-xs font-semibold text-secondary md:flex"><Headphones size={15}/>دعم العملاء: 05X XXX XXXX</span>
      </div>
    </div>
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center gap-2 px-3 sm:px-4">
        <button className="icb lg:hidden" aria-label="القائمة" onClick={()=>setMenuOpen(true)}><Menu/></button>
        <nav className="hidden flex-1 items-center gap-0.5 lg:flex">{NAV.map(([to,l])=><NavLink key={to} to={to} end={to==='/'} className={link}>{l}</NavLink>)}</nav>
        <span className="flex-1 lg:hidden"/>
        <SearchBar className="hidden w-60 xl:block"/>
        <button className="icb xl:hidden" aria-label="بحث" onClick={()=>setS(!s)}>{s?<X/>:<Search/>}</button>
        <button className="icb" aria-label="حسابي" onClick={()=>toast('تسجيل الدخول سيتوفر في المرحلة القادمة')}><User/></button>
        <Link to="/wishlist" className="icb" aria-label="المفضلة"><Heart/>{ids.length>0&&<b key={ids.length} className="animate-pop absolute -top-0.5 start-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[11px] text-white">{ids.length}</b>}</Link>
        <button className="icb" aria-label="السلة" onClick={()=>setCartOpen(true)}><ShoppingCart/><b key={count} className="animate-pop absolute -top-0.5 start-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[11px] text-white">{count}</b></button>
      </div>
      {s&&<div className="border-t border-border p-3 xl:hidden"><SearchBar onDone={()=>setS(false)}/></div>}
    </header>
    {menuOpen&&<div className="fixed inset-0 z-[70]"><div className="absolute inset-0 bg-black/50" onClick={()=>setMenuOpen(false)}/><nav className="absolute inset-y-0 end-0 w-72 max-w-[85%] bg-white p-4 shadow-2xl"><button className="icb mb-2" aria-label="إغلاق" onClick={()=>setMenuOpen(false)}><X/></button>{NAV.map(([to,l])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setMenuOpen(false)} className={({isActive})=>`block border-b border-border px-2 py-3 font-medium ${isActive?'text-secondary':''}`}>{l}</NavLink>)}</nav></div>}
  </>)
}
