'use client';
import { useState } from 'react';

export default function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y-2 divide-carbon border-y-2 border-carbon">
      {items.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-5 text-start">
            <span className="text-[15px] font-medium leading-[1.7]">{f.q}</span>
            <span className={`text-flame transition ${open === i ? 'rotate-45' : ''}`} aria-hidden>+</span>
          </button>
          {open === i && <p className="pb-6 pe-10 text-[13.5px] leading-[2] text-carbon/70">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
