import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'
import {useToast} from './ToastContext'
interface W{ids:number[];toggle:(id:number)=>void;has:(id:number)=>boolean}
const Ctx=createContext<W>({ids:[],toggle:()=>{},has:()=>false})
export const useWishlist=()=>useContext(Ctx)
export function WishlistProvider({children}:{children:ReactNode}){
  const toast=useToast()
  const [ids,setIds]=useState<number[]>(()=>{try{return JSON.parse(localStorage.getItem('hk-w')||'[]')}catch{return[]}})
  useEffect(()=>{try{localStorage.setItem('hk-w',JSON.stringify(ids))}catch{}},[ids])
  const toggle=(id:number)=>{const h=ids.includes(id);setIds(h?ids.filter(x=>x!==id):[...ids,id]);toast(h?'تمت الإزالة من المفضلة':'تمت الإضافة إلى المفضلة')}
  return <Ctx.Provider value={{ids,toggle,has:id=>ids.includes(id)}}>{children}</Ctx.Provider>
}
