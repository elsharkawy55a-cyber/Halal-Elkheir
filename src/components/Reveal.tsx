import {useEffect,useRef,type ReactNode} from 'react'
export default function Reveal({children,className=''}:{children:ReactNode;className?:string}){
  const r=useRef<HTMLDivElement>(null)
  useEffect(()=>{const el=r.current;if(!el)return;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add('in');io.disconnect()}},{threshold:.08});io.observe(el);return()=>io.disconnect()},[])
  return <div ref={r} className={`reveal ${className}`}>{children}</div>
}
