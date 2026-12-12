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
          <div className="cta__body">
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
            </div>
          </div>

          <a className="cta__call" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            <span className="cta__call-k">أو راسل على واتساب</span>
            <span className="cta__call-n" dir="ltr">+20 102 916 7957</span>
            <span className="cta__call-h">{site.hours}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
