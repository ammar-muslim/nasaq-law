import ServiceFilter from '../../components/ServiceFilter';

export const metadata = { title: 'الخدمات' };

export default function Services() {
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap py-14">
          <p className="label mb-5">الخدمات</p>
          <h1 className="h1 max-w-2xl mb-6">ست خدمات، كل واحدة بنطاق ووقت معلن.</h1>
          <p className="p max-w-xl">اختر ما يقرب من مسألتك، وستجد في صفحة الخدمة ما نقدمه، وما نحتاجه منك، والمدة التقديرية.</p>
        </div>
      </section>
      <div className="wrap py-14">
        <ServiceFilter />
      </div>
    </>
  );
}
