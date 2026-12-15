'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {site} from '../lib/site';
const prompts=[
 {label:'استفسار عام',text:'مرحبًا، أرغب في الاستفسار عن خدمات نَسَق للمحاماة في جدة.'},
 {label:'عقد أو شركة',text:'مرحبًا، لدي استفسار متعلق بعقد تجاري أو مسألة تخص شركة.'},
 {label:'نزاع قانوني',text:'مرحبًا، أود عرض ملخص نزاع قانوني لمعرفة الخطوة الأولية المناسبة.'},
];
export default function WhatsAppFab(){
 const id=useId();const widgetRef=useRef(null);const[open,setOpen]=useState(false);const[selected,setSelected]=useState(0);
 useEffect(()=>{if(!open)return;const onKey=e=>{if(e.key==='Escape')setOpen(false)};const onPointerDown=e=>{if(widgetRef.current&&!widgetRef.current.contains(e.target))setOpen(false)};window.addEventListener('keydown',onKey);document.addEventListener('pointerdown',onPointerDown);return()=>{window.removeEventListener('keydown',onKey);document.removeEventListener('pointerdown',onPointerDown)}},[open]);
 const href=site.whatsapp.split('?')[0]+'?text='+encodeURIComponent(prompts[selected].text);
 const closeOnBlur=e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)};
 return <div ref={widgetRef} className="wa-preview-shell is-in" onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onFocus={()=>setOpen(true)} onBlur={closeOnBlur}>
  <section id={id} className={'wa-preview-card'+(open?' is-open':'')} role="dialog" aria-label="اختيار رسالة إلى نَسَق">
   <header className="wa-preview-head"><span className="wa-preview-avatar">ن</span><span><b>نَسَق / تواصل مباشر</b><small>اختر مسار رسالتك</small></span><button type="button" onClick={()=>setOpen(false)} aria-label="إغلاق المعاينة">×</button></header>
   <div className="wa-preview-body"><p className="wa-preview-date">MESSAGE ROUTER · 0{selected+1}</p>
    <div className="wa-preview-options">{prompts.map((p,i)=><button type="button" key={p.label} onClick={()=>setSelected(i)} className={selected===i?'is-selected':''}><span>0{i+1}</span>{p.label}<i>↗</i></button>)}</div>
    <div className="wa-preview-bubble">{prompts[selected].text}<small>LOCAL PREVIEW / لم تُرسل</small></div>
    <p className="wa-preview-note">تُفتح الرسالة في واتساب لتراجعها وتقرر إرسالها بنفسك.</p>
    <a href={href} target="_blank" rel="noopener noreferrer" className="wa-preview-action">فتح قناة واتساب <span>↗</span></a>
   </div>
  </section>
  <button type="button" className="wa-fab" aria-haspopup="dialog" aria-expanded={open} aria-controls={id} aria-label="اختيار رسالة واتساب" onClick={()=>setOpen(v=>!v)}><span className="wa-fab__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" width="19" height="19"><path d="M4.6 19.4 5.6 16A7.6 7.6 0 1 1 8.3 18.7L4.6 19.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M9 8.9c0 3 2.2 5.2 5.2 5.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg></span><span className="wa-fab__label">نَسَق <small>WHATSAPP</small></span><span className="wa-fab__plus">+</span></button>
 </div>
}