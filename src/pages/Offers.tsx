import PageBanner from '../components/PageBanner'
import ProductGrid from '../components/ProductGrid'
import {PRODUCTS} from '../data/products'
export default function Offers(){return <><PageBanner title="عروض حلال الخير" desc="منتجات مختارة بأسعار مخفضة." from="#f59e2b" to="#f97316"/><div className="mx-auto max-w-[1240px] px-3 sm:px-4"><ProductGrid items={PRODUCTS.filter(p=>p.old>0)}/></div></>}
