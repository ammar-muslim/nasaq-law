import Link from 'next/link';
import FaqList from '../../components/FaqList';
import { faqs } from '../../lib/data';

export const metadata = { title: 'أسئلة' };

export default function Faq() {
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap py-14">
          <p className="label mb-5">أسئلة</p>
          <h1 className="h1 max-w-2xl mb-6">أسئلة قبل المكالمة.</h1>
          <p className="p max-w-xl">الأتعاب، المدة، وطريقة العمل. ما لم تجده هنا، اسأله على واتساب.</p>
        </div>
      </section>
      <section className="wrap py-14 lg:max-w-3xl">
        <FaqList items={faqs} />
        <div className="box mt-10 bg-carbon p-7 text-paper">
          <p className="text-[16px] font-medium">سؤالك غير موجود؟</p>
          <p className="mt-2 mb-5 text-[13px] leading-[2] text-paper/65">اكتبه على واتساب، ونرد خلال يوم عمل.</p>
          <Link href="/contact" className="btn-flame">تواصل</Link>
        </div>
      </section>
    </>
  );
}
