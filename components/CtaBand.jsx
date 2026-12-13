import Link from 'next/link';
import { site } from '../lib/site';

export default function CtaBand({ title, text }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band__inner">
        <div>
          <h2 className="display cta-band__t" data-reveal>{title}</h2>
          <p className="lede" style={{ marginTop: '1rem' }} data-reveal>{text}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem' }} data-reveal>
          <Link href="/contact" className="btn btn--solid">احجز مكالمة ٢٠ دقيقة <span className="arr">←</span></Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn">واتساب</a>
        </div>
      </div>
    </section>
  );
}
