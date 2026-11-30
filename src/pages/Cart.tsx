import {Link} from 'react-router-dom'
import {ShoppingCart} from 'lucide-react'
import PageBanner from '../components/PageBanner'
import {CartLines} from '../components/CartDrawer'
import {useCart} from '../context/CartContext'
import {useToast} from '../context/ToastContext'
import {fmt} from '../data/products'
export default function Cart(){
  const {count,subtotal}=useCart(),toast=useToast()
  return <><PageBanner title="سلة التسوق"/><div className="mx-auto max-w-3xl px-3 pb-6 sm:px-4">{count?<><div className="rounded-xl border border-border p-4"><CartLines/></div>
    <div className="my-4 flex justify-between rounded-xl bg-surface p-4 text-lg font-extrabold"><span>المجموع الفرعي</span><span>{fmt(subtotal)}</span></div>
    <div className="flex gap-3"><button className="btn" onClick={()=>toast('إتمام الطلب والدفع يتوفران في المرحلة القادمة')}>إتمام الطلب</button><Link className="btn btn-o" to="/products">متابعة التسوق</Link></div></>
    :<div className="grid place-items-center gap-3 py-16 text-text-muted"><ShoppingCart size={48}/><p>سلتك فارغة</p><Link to="/products" className="btn">تسوّق الآن</Link></div>}</div></>
}
