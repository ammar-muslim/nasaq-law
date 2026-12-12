import Link from 'next/link';
import { site } from '../lib/site';

export default function CtaBand({
  eyebrow = 'ابدأ من هنا',
  title = (
    <>
      مكالمة عشرون دقيقة،
      <br />
      وقرار تعرفه بعدها.
    </>
  ),
  text = 'نسمع المسألة، ونقول بصراحة إن كنا مناسبين لها. لا يبدأ أي عمل قبل ورقة نطاق وسعر موقعة منك.',
}) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display d2" style={{ margin: '1.1rem 0 1.2rem' }}>
            {title}
          </h2>
          <p className="lede" style={{ maxWidth: '54ch' }}>
            {text}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '2.1rem' }}>
            <Link href="/contact" className="btn btn--solid">
              احجز مكالمة <span className="arr">←</span>
            </Link>
            <a href={site.whatsapp} className="btn" target="_blank" rel="noopener noreferrer">
              واتساب
            </a>
            <a href={site.phoneHref} className="btn">
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
