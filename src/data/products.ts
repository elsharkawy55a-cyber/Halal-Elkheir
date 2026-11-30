import type {Animal,PType,Product,Stock} from '../types'
type R=[number,string,string,Animal,PType,number,number,number,number,string,Stock,boolean,string,[string,string][],string]
const R:R[]=[
[1,'مكمل غذائي للخيول الأصيلة','Equine Performance Plus','horse','supp',185,220,4.8,320,'EquiVet','in',false,'مكمل غذائي يدعم نظام التغذية اليومي للخيل.',[['العبوة','3 كجم']],'#0e9f94'],
[2,'فيتامينات متعددة للخيل','Equine Multivitamin','horse','supp',95,0,4.6,280,'EquiVet','in',false,'تركيبة فيتامينات ومعادن ضمن برنامج التغذية.',[['العبوة','1 لتر']],'#0891b2'],
[3,'مرهم العناية بالحوافر','Hoof Care Balm','horse','care',68,80,4.5,150,'HoofPro','in',false,'منتج للعناية الخارجية بحوافر الخيل.',[['العبوة','500 مل']],'#14b8a6'],
[4,'شامبو تنظيف الخيل','Horse Grooming Shampoo','horse','care',55,0,4.3,90,'GroomX','low',false,'شامبو لتنظيف الجسم وإبراز اللمعان.',[['العبوة','750 مل']],'#2563eb'],
[5,'مكمل غذائي للإبل','Camel Nutrition Boost','camel','supp',160,190,4.7,410,'CamelCare','in',false,'مكمل غذائي مخصص لبرنامج تغذية الإبل.',[['العبوة','5 كجم']],'#f59e2b'],
[6,'فيتامينات الإبل','Camel Vitamin Complex','camel','supp',120,0,4.6,260,'CamelCare','in',false,'مجموعة فيتامينات للإبل.',[['العبوة','1 لتر']],'#f97316'],
[7,'مستلزمات العناية بالإبل','Camel Care Kit','camel','care',89,110,4.2,75,'CamelCare','in',false,'طقم أدوات للعناية اليومية بالإبل.',[['المحتوى','5 قطع']],'#d97706'],
[8,'مستلزمات بيطرية للإبل','Veterinary Supplies Set','camel','vet',140,0,4.4,60,'VetLine','low',false,'مستلزمات بيطرية عامة للاستخدام المهني.',[['المحتوى','حسب العبوة']],'#0e9f94'],
[9,'مضاد حيوي بيطري للخيل','Equine Antibiotic','horse','vet',210,0,4.7,200,'VetLine','in',true,'منتج بيطري يُصرف وفق الضوابط المعتمدة.',[['الصرف','بوصفة بيطرية']],'#0891b2'],
[10,'محلول مغذي للإبل','Camel Electrolyte Solution','camel','vet',99,120,4.5,130,'VetLine','in',true,'محلول بيطري، يُرجى استشارة الطبيب البيطري.',[['الصرف','بوصفة بيطرية']],'#f59e2b'],
[11,'طقم فرش تنظيف الخيل','Grooming Brush Set','horse','care',45,0,4.1,55,'GroomX','in',false,'طقم فرش للعناية بالشعر والجلد.',[['المحتوى','3 قطع']],'#14b8a6'],
[12,'مكمل المفاصل للخيل','Joint Support Supplement','horse','supp',240,280,4.9,350,'EquiVet','out',false,'مكمل غذائي لبرنامج تغذية الخيول الرياضية.',[['العبوة','2 كجم']],'#6366f1']]
export const PRODUCTS:Product[]=R.map(a=>({id:a[0],ar:a[1],en:a[2],animal:a[3],type:a[4],price:a[5],old:a[6],rating:a[7],sales:a[8],brand:a[9],stock:a[10],rx:a[11],desc:a[12],specs:a[13],hue:a[14]}))
export const byId=(id:number)=>PRODUCTS.find(p=>p.id===id)
const norm=(s:string)=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
export const searchProducts=(list:Product[],q:string)=>{const n=norm(q.trim());return n?list.filter(p=>norm(`${p.ar} ${p.en} ${p.brand}`).includes(n)):list}
export const fmt=(n:number)=>n.toLocaleString('ar-SA')+' ر.س'
export const discount=(p:Product)=>p.old?Math.round((1-p.price/p.old)*100):0
