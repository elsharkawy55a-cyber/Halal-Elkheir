import type {Animal,PType} from '../types'
export const TYPE_NAMES:Record<PType,string>={supp:'المكملات الغذائية',care:'مستلزمات العناية',vet:'المنتجات البيطرية'}
export const ANIMAL_NAMES:Record<Animal,string>={horse:'منتجات الخيل',camel:'منتجات الإبل'}
export const FILTERS:{key:string;label:string}[]=[{key:'all',label:'جميع المنتجات'},{key:'horse',label:'منتجات الخيل'},{key:'camel',label:'منتجات الإبل'},{key:'supp',label:'المكملات الغذائية'},{key:'care',label:'مستلزمات العناية'},{key:'vet',label:'المنتجات البيطرية'}]
export const STOCK_LABEL={in:'متوفر',low:'كمية محدودة',out:'غير متوفر'} as const
export const BRANDS=['EQUIVET','CAMELCARE','HOOFPRO','GROOMX','VETLINE','BRAND']
export const ARTICLES=[{t:'أساسيات التغذية السليمة للخيل',d:'مدخل مبسّط لأهمية التوازن الغذائي في برنامج الخيل اليومي.',c:'#0e9f94'},{t:'أهمية المكملات الغذائية للإبل',d:'نظرة عامة على دور المكملات ضمن تغذية الإبل.',c:'#f59e2b'},{t:'إرشادات العناية بالخيل والإبل',d:'عادات عناية يومية تحافظ على راحة الحيوان.',c:'#0891b2'}]
