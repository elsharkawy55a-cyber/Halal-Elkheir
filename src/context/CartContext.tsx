import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'
import {byId} from '../data/products'
import {useToast} from './ToastContext'
type Items=Record<number,number>
interface C{items:Items;count:number;subtotal:number;add:(id:number,q?:number)=>void;setQty:(id:number,q:number)=>void;remove:(id:number)=>void}
const Ctx=createContext<C>(null as unknown as C)
export const useCart=()=>useContext(Ctx)
export function CartProvider({children}:{children:ReactNode}){
  const toast=useToast()
  const [items,setItems]=useState<Items>(()=>{try{return JSON.parse(localStorage.getItem('hk-c')||'{}')}catch{return{}}})
  useEffect(()=>{try{localStorage.setItem('hk-c',JSON.stringify(items))}catch{}},[items])
  const add=(id:number,q=1)=>{if(byId(id)?.stock==='out'){toast('المنتج غير متوفر حالياً');return}setItems(s=>({...s,[id]:(s[id]||0)+q}));toast('تمت إضافة المنتج إلى السلة')}
  const remove=(id:number)=>{setItems(s=>{const n={...s};delete n[id];return n});toast('تمت إزالة المنتج')}
  const setQty=(id:number,q:number)=>q<=0?remove(id):setItems(s=>({...s,[id]:q}))
  const count=Object.values(items).reduce((a,b)=>a+b,0)
  const subtotal=Object.entries(items).reduce((s,[i,q])=>s+(byId(+i)?.price||0)*q,0)
  return <Ctx.Provider value={{items,count,subtotal,add,setQty,remove}}>{children}</Ctx.Provider>
}
