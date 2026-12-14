'use client';
import {useEffect,useId,useState} from 'react';
import {site} from '../lib/site';
const prompts=[
 {label:'استفسار عام',text:'مرحبًا، أرغب في الاستفسار عن خدمات نَسَق للمحاماة في جدة.'},
 {label:'عقد أو شركة',text:'مرحبًا، لدي استفسار متعلق بعقد تجاري أو مسألة تخص شركة.'},
 {label:'نزاع قانوني',text:'مرحبًا، أود عرض ملخص نزاع قانوني لمعرفة الخطوة الأولية المناسبة.'},
];
export default function WhatsAppFab(){
 const id=useId();const[shown,setShown]=useState(false);const[atFooter,setAtFooter]=useState(false);const[reading,setReading]=useState(false);const[open,setOpen]=useState(false);const[selected,setSelected]=useState(0);
 useEffect(()=>{let lastY=window.scrollY,raf=0;const onScroll=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const y=window.scrollY;setShown(y>320);const delta=y-lastY;if(Math.abs(delta)>6){setReading(delta>0&&y>460);lastY=y}})};onScroll();window.addEventListener('scroll',onScroll,{passive:true});return()=>{window.removeEventListener('scroll',onScroll);if(raf)cancelAnimationFrame(raf)}},[]);
 useEffect(()=>{const footer=document.querySelector('footer');if(!footer||typeof IntersectionObserver==='undefined')return;const io=new IntersectionObserver(entries=>setAtFooter(entries.some(e=>e.isIntersecting)),{rootMargin:'0px 0px -40px 0px',threshold:0});io.observe(footer);return()=>io.disconnect()},[]);
 useEffect(()=>{if(!open)return;const onKey=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[open]);
 const href=site.whatsapp.split('?')[0]+'?text='+encodeURIComponent(prompts[selected].text);
 const closeOnBlur=e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)};
 return <div className={'wa-preview-shell'+(shown?' is-in':'')+(atFooter?' is-out':'')+(reading?' is-reading':'')} onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onFocus={()=>setOpen(true)} onBlur={closeOnBlur}>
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