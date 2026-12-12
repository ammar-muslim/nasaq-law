import Link from 'next/link';
import { site } from '../../lib/site';
import { principles, steps } from '../../lib/data';

export const metadata = { title: 'من نحن' };

export default function About() {
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap py-14 lg:py-16">
          <p className="label mb-5">تأسست {site.founded} · {site.city}</p>
          <h1 className="h1 max-w-3xl mb-6">بدأنا لأن التكليف القانوني كان غامضًا أكثر من اللازم.</h1>
          <p className="p max-w-2xl">
            {site.name} شركة محاماة حديثة. لا نعمل بنموذج «الساعة» ولا بفاتورة مفتوحة. نعمل بورقة
            نطاق: العمل، المدة، السعر، وما نحتاجه منك.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="prose max-w-2xl">
            <h2>ما نفعله فعلًا</h2>
            <p>نتعامل مع المسائل التي تتكرر في حياة المنشآت الصغيرة: عقد مع عميل، عقد عمل، شراكة، علامة تجارية، مطالبة سداد. هذه المسائل ليست معقدة، لكنها مكلفة حين تُترك بلا صياغة.</p>
            <h2>ما لا نفعله</h2>
            <p>لا نتعامل مع القضايا الجنائية أو الأسرية، ولا ندّعي خبرة في قطاعات لا نعرفها. إذا كانت مسألتك خارج نطاقنا، نحيلك إلى زميل متخصص ونقول ذلك من أول مكالمة.</p>
            <h2>اللغات والترخيص</h2>
            <p>نعمل بالعربية والإنجليزية. المحامون المرافعون في الشركة مقيّدون في جدول المحامين المشتغلين، وبيانات الترخيص تُضاف عند التسليم.</p>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="box p-6">
            <p className="label mb-4">أربعة التزامات</p>
            <ul className="divide-y divide-line">
              {principles.map((p) => (
                <li key={p.n} className="py-3">
                  <p className="text-[14px] font-medium">{p.t}</p>
                  <p className="mt-0.5 text-[12px] text-smoke">{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/contact" className="btn-dark mt-5 w-full">احجز مكالمة</Link>
        </div>
      </section>

      <section className="border-y-2 border-carbon bg-paper2">
        <div className="wrap py-16">
          <h2 className="h2 mb-10">كيف تسير المكالمة الأولى</h2>
          <div className="grid gap-px bg-carbon md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="bg-paper2 p-6">
                <p className="font-mono text-[11px] text-flame">{s.n}</p>
                <h3 className="mt-2 text-[15px] font-medium">{s.t}</h3>
                <p className="mt-1 text-[12px] leading-[1.9] text-smoke">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
