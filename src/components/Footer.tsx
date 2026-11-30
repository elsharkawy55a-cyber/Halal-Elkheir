import {Link} from 'react-router-dom'
import logo from '../assets/images/logo.webp'
import {useToast} from '../context/ToastContext'
export default function Footer(){
  const toast=useToast()
  return(<footer className="mt-12 bg-secondary text-white/90"><div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
    <div><span className="inline-block rounded-xl bg-white p-1.5"><img src={logo} alt="حلال الخير" width={56} height={70} className="h-[70px] w-auto"/></span><p className="mt-3 text-sm">صيدلية بيطرية متخصصة في منتجات الخيل والإبل بالمملكة العربية السعودية.</p></div>
    <div><h4 className="mb-2 font-bold text-white">روابط سريعة</h4>{[['/products','جميع المنتجات'],['/horses','منتجات الخيل'],['/camels','منتجات الإبل'],['/about','من نحن']].map(([t,l])=><Link key={t} className="block py-1 text-sm hover:text-white hover:underline" to={t}>{l}</Link>)}</div>
    <div><h4 className="mb-2 font-bold text-white">خدمة العملاء</h4><Link className="block py-1 text-sm hover:underline" to="/contact">تواصل معنا</Link><a className="block py-1 text-sm hover:underline" href="tel:+966500000000">05X XXX XXXX</a><a className="block py-1 text-sm hover:underline" href="mailto:info@example.com">info@example.com</a><a className="block py-1 text-sm hover:underline" href="https://wa.me/966500000000" target="_blank" rel="noreferrer">واتساب</a>
      <div className="mt-1 flex gap-3 text-sm">{['تويتر','إنستغرام','سناب'].map(s=><button key={s} onClick={()=>toast('رابط '+s+' سيُضاف لاحقاً')} className="hover:underline">{s}</button>)}</div></div>
    <div><h4 className="mb-2 font-bold text-white">النشرة البريدية</h4><form className="flex gap-2" onSubmit={e=>{e.preventDefault();e.currentTarget.reset();toast('تم الاشتراك بنجاح')}}><input required type="email" aria-label="البريد" placeholder="بريدك الإلكتروني" className="inp !h-10 text-text"/><button className="btn !min-h-10 !bg-accent hover:!bg-amber-600">اشترك</button></form>
      <div className="mt-3 flex flex-wrap gap-1.5 text-xs">{['مدى','Visa','Mastercard','Apple Pay','تابي'].map(x=><span key={x} className="rounded-md bg-white/20 px-2 py-1">{x}</span>)}</div></div>
  </div><p className="border-t border-white/20 py-3 text-center text-xs">© 2026 حلال الخير — نموذج أولي (المرحلة الأولى). وسائل الدفع للعرض فقط.</p></footer>)
}
