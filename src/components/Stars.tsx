import {Star} from 'lucide-react'
export default function Stars({r}:{r:number}){return <span className="inline-flex items-center gap-0.5 text-xs text-text-muted" aria-label={`التقييم ${r} من 5`}><Star size={13} className="fill-accent text-accent"/>{r.toFixed(1)}</span>}
