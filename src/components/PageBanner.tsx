import {Link} from 'react-router-dom'
import type {ReactNode} from 'react'
export default function PageBanner({title,desc,from='#0e9f94',to='#0891b2',crumb}:{title:string;desc?:string;from?:string;to?:string;crumb?:ReactNode}){
  return(<div className="mx-auto max-w-[1240px] px-3 sm:px-4"><nav className="py-3 text-sm text-text-muted"><Link to="/" className="hover:text-secondary">الرئيسية</Link> › {crumb??title}</nav>
    <div className="relative mb-5 overflow-hidden rounded-2xl p-7 text-white" style={{background:`linear-gradient(120deg,${from},${to})`}}><svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 90Q100 50 200 85T400 70V120H0Z" fill="#fff"/><circle cx="340" cy="30" r="26" fill="#fff"/></svg>
      <h1 className="relative text-2xl font-extrabold sm:text-3xl">{title}</h1>{desc&&<p className="relative mt-1 max-w-xl text-sm sm:text-base">{desc}</p>}</div></div>)
}
