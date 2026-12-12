import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[55vh] flex-col justify-center py-20">
      <p className="font-mono text-[11px] text-flame">404 / NOT FOUND</p>
      <h1 className="h1 mt-4 mb-4">الصفحة غير موجودة.</h1>
      <p className="p max-w-lg mb-8">قد يكون الرابط قديمًا. ارجع للرئيسية أو اختر خدمة من القائمة.</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn-dark">الرئيسية</Link>
        <Link href="/services" className="btn-ghost">الخدمات</Link>
      </div>
    </section>
  );
}
