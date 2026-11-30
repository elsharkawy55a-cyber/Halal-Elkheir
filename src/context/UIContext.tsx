import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'
import type {Product} from '../types'
interface U{cartOpen:boolean;setCartOpen:(b:boolean)=>void;menuOpen:boolean;setMenuOpen:(b:boolean)=>void;quick:Product|null;setQuick:(p:Product|null)=>void}
const Ctx=createContext<U>(null as unknown as U)
export const useUI=()=>useContext(Ctx)
export function UIProvider({children}:{children:ReactNode}){
  const [cartOpen,setCartOpen]=useState(false),[menuOpen,setMenuOpen]=useState(false),[quick,setQuick]=useState<Product|null>(null)
  useEffect(()=>{const k=(e:KeyboardEvent)=>{if(e.key==='Escape'){setCartOpen(false);setMenuOpen(false);setQuick(null)}};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[])
  return <Ctx.Provider value={{cartOpen,setCartOpen,menuOpen,setMenuOpen,quick,setQuick}}>{children}</Ctx.Provider>
}
