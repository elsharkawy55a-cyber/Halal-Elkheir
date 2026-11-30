import {useState,type FormEvent} from 'react'
import {Clock,Mail,MapPin,MessageCircle,Phone} from 'lucide-react'
import PageBanner from '../components/PageBanner'
import {useToast} from '../context/ToastContext'
import {WHATSAPP} from '../components/WhatsAppButton'
export default function Contact(){
  const toast=useToast(),[e,setE]=useState<Record<string,string>>({})
  const submit=(ev:FormEvent<HTMLFormElement>)=>{ev.preventDefault();const f=new FormData(ev.currentTarget),n=String(f.get('n')).trim(),m=String(f.get('m')).trim(),t=String(f.get('t')).trim()
    const er:Record<string,string>={};if(n.length<2)er.n='أدخل اسمك';if(!/^\S+@\S+\.\S+$/.test(m))er.m='بريد غير صحيح';if(t.length<6)er.t='اكتب رسالتك';setE(er)
    if(!Object.keys(er).length){ev.currentTarget.reset();toast('تم إرسال رسالتك بنجاح، سنتواصل معك قريباً')}}
  const info=[[Phone,'05X XXX XXXX (تجريبي)'],[MessageCircle,'واتساب'],[Mail,'info@example.com'],[MapPin,'[العنوان — المملكة العربية السعودية]'],[Clock,'[ساعات العمل — تُستكمل]']] as const
  return <><PageBanner title="تواصل معنا" from="#0891b2" to="#0e9f94"/><div className="mx-auto grid max-w-[1240px] gap-6 px-3 pb-6 sm:px-4 md:grid-cols-2">
    <div className="space-y-3 rounded-xl border border-border bg-surface p-5">{info.map(([I,t])=><p key={t} className="flex items-center gap-3"><I size={18} className="text-primary"/>{t==='واتساب'?<a className="font-bold text-secondary underline" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">{t}</a>:t}</p>)}</div>
    <form noValidate onSubmit={submit} className="space-y-3 rounded-xl border border-border p-5">{([['n','الاسم','text'],['m','البريد الإلكتروني','email']] as const).map(([k,l,ty])=><div key={k}><label htmlFor={k} className="mb-1 block text-sm font-bold">{l}</label><input id={k} name={k} type={ty} className="inp"/><p className="min-h-4 text-xs text-red-600">{e[k]}</p></div>)}
      <div><label htmlFor="t" className="mb-1 block text-sm font-bold">الرسالة</label><textarea id="t" name="t" rows={4} className="inp !h-auto py-2"/><p className="min-h-4 text-xs text-red-600">{e.t}</p></div><button className="btn">إرسال</button></form></div></>
}
