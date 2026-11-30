import {Link} from 'react-router-dom'
import {ArrowLeft} from 'lucide-react'
export default function CategoryCard({to,title,desc,from,via}:{to:string;title:string;desc:string;from:string;via:string}){
  return(<Link to={to} className="group relative flex min-h-52 flex-col justify-end overflow-hidden rounded-2xl p-6 text-white transition-all hover:-translate-y-1 hover:shadow-2xl" style={{background:`linear-gradient(135deg,${from},${via})`}}>
    <svg className="absolute inset-0 h-full w-full opacity-30 transition-transform duration-700 group-hover:scale-110" viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 150Q100 100 200 140T400 120V200H0Z" fill="#fff"/><circle cx="330" cy="50" r="34" fill="#fff"/></svg>
    <h3 className="relative text-2xl font-extrabold">{title}</h3><p className="relative mb-3 mt-1 text-sm">{desc}</p>
    <span className="btn relative self-start !bg-white !text-secondary">تصفح المنتجات<ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1"/></span></Link>)
}
