import {useId} from 'react'
import type {Product} from '../types'
/** صورة توضيحية مولّدة (SVG) للمنتج — تُستبدل لاحقاً بصور المنتجات الحقيقية */
export default function ProductImage({p,v=0,className=''}:{p:Product;v?:number;className?:string}){
  const id=useId().replace(/:/g,''),c=p.hue,kind=p.animal==='horse'?'EQUINE':'CAMEL'
  const brand=p.en.split(' ').slice(0,2).join(' ').toUpperCase()
  const item=(t:string)=>(
    <g transform={t}>
      <ellipse cx="100" cy="172" rx="48" ry="7" fill="#000" opacity=".15"/>
      {p.type==='supp'&&<><rect x="58" y="86" width="84" height="82" rx="12" fill="#fff"/><rect x="54" y="68" width="92" height="24" rx="8" fill={c}/><rect x="54" y="68" width="92" height="9" rx="4" fill="#fff" opacity=".25"/></>}
      {p.type==='care'&&<><rect x="68" y="82" width="64" height="88" rx="14" fill="#fff"/><rect x="92" y="62" width="16" height="22" fill="#e5e7eb"/><rect x="80" y="50" width="40" height="14" rx="5" fill={c}/><rect x="108" y="54" width="22" height="6" rx="3" fill={c}/></>}
      {p.type==='vet'&&<><rect x="70" y="84" width="60" height="86" rx="12" fill="#fff"/><rect x="88" y="62" width="24" height="24" fill="#e5e7eb"/><rect x="82" y="48" width="36" height="16" rx="4" fill={c}/></>}
      <rect x="66" y="104" width="68" height="50" rx="7" fill={c} opacity=".14"/>
      <text x="100" y="122" textAnchor="middle" fontSize="9" fontWeight="800" fill={c} fontFamily="sans-serif">{brand.slice(0,14)}</text>
      <text x="100" y="135" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569" fontFamily="sans-serif" letterSpacing="1.5">{kind}</text>
      {p.type==='vet'?<path d="M96 139h8v-4h4v-8h-4v-4h-8v4h-4v8h4z" fill={c} transform="translate(0,2)"/>:<circle cx="100" cy="144" r="4" fill={c}/>}
    </g>)
  return(
    <svg viewBox="0 0 200 200" role="img" aria-label={`صورة توضيحية: ${p.ar}`} className={className} preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c}/><stop offset="1" stopColor={c} stopOpacity=".55"/></linearGradient></defs>
      <rect width="200" height="200" fill={`url(#${id})`}/>
      <circle cx="160" cy="40" r="34" fill="#fff" opacity=".22"/><circle cx="30" cy="60" r="18" fill="#fff" opacity=".14"/>
      <path d="M0 160 Q50 130 100 155 T200 145 V200 H0Z" fill="#fff" opacity=".22"/>
      {v===0&&item('translate(0,0)')}
      {v===1&&item('translate(-24,-22) scale(1.24)')}
      {v===2&&<>{item('translate(-34,14) scale(.8)')}{item('translate(30,-4) scale(.95)')}</>}
    </svg>)
}
