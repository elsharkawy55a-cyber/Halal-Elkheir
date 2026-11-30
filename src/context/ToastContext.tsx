import {createContext,useCallback,useContext,useRef,useState,type ReactNode} from 'react'
const Ctx=createContext<(m:string)=>void>(()=>{})
export const useToast=()=>useContext(Ctx)
export function ToastProvider({children}:{children:ReactNode}){
  const [msg,setMsg]=useState('');const [on,setOn]=useState(false);const t=useRef<number>()
  const show=useCallback((m:string)=>{setMsg(m);setOn(true);window.clearTimeout(t.current);t.current=window.setTimeout(()=>setOn(false),2200)},[])
  return <Ctx.Provider value={show}>{children}
    <div role="status" aria-live="polite" className={`fixed bottom-24 start-1/2 -translate-x-1/2 z-[90] max-w-[90vw] rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 ${on?'opacity-100 translate-y-0':'opacity-0 translate-y-3 pointer-events-none'}`}>{msg}</div></Ctx.Provider>
}
