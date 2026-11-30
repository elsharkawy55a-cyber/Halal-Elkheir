export type Animal='horse'|'camel'
export type PType='supp'|'care'|'vet'
export type Stock='in'|'low'|'out'
export interface Product{id:number;ar:string;en:string;animal:Animal;type:PType;price:number;old:number;rating:number;sales:number;brand:string;stock:Stock;rx:boolean;desc:string;specs:[string,string][];hue:string}
