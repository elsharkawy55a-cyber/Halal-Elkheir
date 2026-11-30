import {MessageCircle} from 'lucide-react'
export const WHATSAPP='966500000000' // رقم تجريبي — استبدله
export default function WhatsAppButton(){return <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="واتساب" className="fixed bottom-5 end-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-110"><MessageCircle size={28}/></a>}
