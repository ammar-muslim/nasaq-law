import { site } from '../../lib/site';

export const metadata = { title: 'تواصل' };

export default function Contact() {
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap py-14">
          <p className="label mb-5">تواصل</p>
          <h1 className="h1 max-w-2xl mb-6">اكتب المسألة في سطرين.</h1>
          <p className="p max-w-xl">نرد خلال يوم عمل. المكالمة الأولى ٢٠ دقيقة بلا مقابل.</p>
        </div>
      </section>
      <section className="wrap grid gap-12 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block"><span className="label mb-2 block">الاسم</span><input required className="w-full rounded-full border-2 border-carbon bg-paper px-5 py-3 text-sm outline-none focus:border-flame" /></label>
              <label className="block"><span className="label mb-2 block">الجوال</span><input required type="tel" dir="ltr" className="w-full rounded-full border-2 border-carbon bg-paper px-5 py-3 text-sm outline-none focus:border-flame" /></label>
            </div>
            <label className="block"><span className="label mb-2 block">نوع المسألة</span>
              <select className="w-full rounded-full border-2 border-carbon bg-paper px-5 py-3 text-sm outline-none focus:border-flame">
                <option>تأسيس أو هيكلة</option><option>عقد تجاري</option><option>عقد عمل أو لائحة</option><option>علامة تجارية</option><option>مطالبة سداد</option><option>امتثال وبيانات</option>
              </select>
            </label>
            <label className="block"><span className="label mb-2 block">المسألة في سطرين</span><textarea required rows={5} className="w-full rounded-xl2 border-2 border-carbon bg-paper px-5 py-3 text-sm outline-none focus:border-flame" /></label>
            <button type="submit" className="btn-dark">أرسل</button>
            <p className="text-[11px] text-smoke">نموذج تجريبي لا يُرسل بيانات إلى أي جهة.</p>
          </form>
        </div>
        <div className="lg:col-span-5">
          <div className="box p-6">
            <p className="label mb-3">مباشرة</p>
            <a href={site.whatsapp} className="btn-flame w-full">واتساب</a>
            <ul className="mt-6 space-y-2 text-[13px] text-carbon/75">
              <li dir="ltr" className="text-right">{site.phone}</li>
              <li>{site.email}</li>
              <li>{site.hours}</li>
              <li>{site.city} · {site.founded}</li>
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-[11px] leading-[1.9] text-smoke">بيانات الترخيص تُضاف عند التسليم.</p>
          </div>
        </div>
      </section>
    </>
  );
}
