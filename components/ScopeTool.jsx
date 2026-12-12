'use client';
import { useState } from 'react';
import Link from 'next/link';

const kinds = {
  'مراجعة عقد': { scope: 'مراجعة عقد قائم مع مذكرة مخاطر وعلامات تغيير.', need: 'ملف العقد + سياق التعامل التجاري.', time: '٣ – ٥ أيام عمل' },
  'صياغة عقد': { scope: 'مسودة عقد جديدة مبنية على احتياجك، مع ملحق شروط الدفع.', need: 'وصف الخدمة أو المنتج + شروط الدفع المتفق عليها.', time: '٤ – ٧ أيام عمل' },
  'تأسيس شركة': { scope: 'مذكرة شكل نظامي + مسودات التأسيس + اتفاقية شركاء.', need: 'بيانات الشركاء والحصص والنشاط المخطط.', time: '٥ – ١٠ أيام عمل' },
  'مطالبة سداد': { scope: 'تقييم مركز + مسودة إنذار + خطة تحصيل.', need: 'العقد والفواتير وإثبات التسليم والمراسلات.', time: '٢ – ٥ أيام عمل' },
  'استشارة محددة': { scope: 'مذكرة رأي قصيرة تجيب عن سؤال واحد محدد.', need: 'الوقائع والوثائق المرتبطة بالسؤال.', time: '٢ – ٤ أيام عمل' },
};
const sizes = { 'صغير': 'نطاق ضيق، مراجعة واحدة', 'متوسط': 'نطاق معتاد، جولتان مراجعة', 'كبير': 'نطاق موسع، ثلاث جولات واجتماعان' };

export default function ScopeTool() {
  const [kind, setKind] = useState('مراجعة عقد');
  const [size, setSize] = useState('متوسط');
  const k = kinds[kind];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5">
        <label className="block">
          <span className="label mb-2 block">نوع العمل</span>
          <select value={kind} onChange={(e) => setKind(e.target.value)} className="w-full rounded-full border-2 border-carbon bg-paper px-5 py-3 text-[13.5px] outline-none focus:border-flame">
            {Object.keys(kinds).map((x) => <option key={x}>{x}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="label mb-2 block">حجم الملف</span>
          <select value={size} onChange={(e) => setSize(e.target.value)} className="w-full rounded-full border-2 border-carbon bg-paper px-5 py-3 text-[13.5px] outline-none focus:border-flame">
            {Object.keys(sizes).map((x) => <option key={x}>{x}</option>)}
          </select>
        </label>
        <p className="muted">الأداة تعرض شكل النطاق فقط. السعر يُحدد بعد المكالمة الأولى ويُرسل في ورقة واحدة.</p>
      </div>
      <div className="box bg-carbon p-6 text-paper">
        <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-flame">SCOPE PREVIEW</p>
        <dl className="space-y-4 text-[13px] leading-[1.9]">
          <div><dt className="text-paper/40">النطاق المقترح</dt><dd>{k.scope}</dd></div>
          <div><dt className="text-paper/40">حجم العمل</dt><dd>{sizes[size]}</dd></div>
          <div><dt className="text-paper/40">ما نحتاجه منك</dt><dd>{k.need}</dd></div>
          <div><dt className="text-paper/40">المدة التقديرية</dt><dd>{k.time}</dd></div>
        </dl>
        <Link href="/contact" className="btn-flame mt-6 w-full">اطلب ورقة نطاق</Link>
        <p className="mt-3 text-[10.5px] leading-[1.8] text-paper/40">تقدير توضيحي، وليس عرض سعر ولا موافقة على التكليف.</p>
      </div>
    </div>
  );
}
