import {Award,Headphones,Stethoscope,Truck} from 'lucide-react'
import PageBanner from '../components/PageBanner'
export default function About(){
  const f=[[Award,'الجودة والموثوقية'],[Stethoscope,'تخصص بيطري'],[Truck,'شحن للمملكة'],[Headphones,'خدمة عملاء']] as const
  return <><PageBanner title="من نحن" from="#0a8a86" to="#0e9f94"/><div className="mx-auto grid max-w-[1240px] gap-8 px-3 pb-6 sm:px-4 md:grid-cols-2"><div className="space-y-3"><h2 className="text-2xl font-extrabold">حلال الخير</h2>
    <p>صيدلية بيطرية قائمة بمتجر فعلي ومستودع في المملكة العربية السعودية، متخصصة في منتجات الخيل والإبل. ننقل خبرتنا اليوم إلى متجر إلكتروني يسهّل الوصول إلى ما تحتاجه.</p>
    <p><b>رسالتنا:</b> توفير منتجات بيطرية موثوقة لملّاك الخيل ومربي الإبل.</p><p><b>التخصص:</b> الخيل والإبل.</p><p><b>الجودة والموثوقية:</b> منتجات من مصادر معتمدة.</p><p><b>خدمة العملاء:</b> دعم مباشر عبر الهاتف وواتساب.</p><p className="text-text-muted">[ نص إضافي يُستكمل بمعلومات المالك ]</p></div>
    <div className="grid grid-cols-2 gap-3">{f.map(([I,t])=><div key={t} className="grid place-items-center gap-2 rounded-xl border border-border bg-surface p-5 text-center font-bold transition hover:-translate-y-1 hover:shadow-lg"><span className="grid h-12 w-12 place-items-center rounded-full bg-white text-primary"><I/></span>{t}</div>)}</div></div></>
}
