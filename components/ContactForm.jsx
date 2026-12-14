'use client';

import { useState } from 'react';
import { site } from '../lib/site';

const topics = ['تأسيس شركة', 'مراجعة عقد', 'علاقات عمل', 'امتثال وحماية بيانات', 'علامة تجارية', 'مطالبة أو نزاع', 'أمر آخر'];

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [body, setBody] = useState('');
  const [fallbackUrl, setFallbackUrl] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const message = [
      'استفسار من موقع نَسَق للمحاماة',
      `الاسم: ${name || 'غير مذكور'}`,
      `البريد: ${email || 'غير مذكور'}`,
      `الموضوع: ${topic}`,
      `التفاصيل: ${body || 'لا توجد تفاصيل إضافية'}`,
    ].join('\n');
    const whatsappUrl = `${site.whatsapp.split('?')[0]}?text=${encodeURIComponent(message)}`;
    setFallbackUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="contact-form card" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">الاسم</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك أو اسم المنشأة" autoComplete="name" required minLength={2} />
      </div>
      <div className="field">
        <label htmlFor="email">البريد الإلكتروني (اختياري)</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الذي يمكن الرد عليه" autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="topic">الموضوع</label>
        <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="msg">وصف قصير</label>
        <textarea id="msg" rows={5} value={body} onChange={(e) => setBody(e.target.value)} placeholder="ما الذي حدث، وما الذي تحتاجه، وما المستندات المتوفرة." required minLength={20} maxLength={2000} />
      </div>
      <button type="submit" className="btn btn--solid" style={{ width: '100%', justifyContent: 'center' }}>
        متابعة عبر واتساب <span className="arr">←</span>
      </button>
      <p className="small" style={{ margin: 0, lineHeight: 1.8 }}>
        لن تُرسل البيانات إلى خادم الموقع؛ ستُفتح رسالة واتساب لتراجعها بنفسك قبل إرسالها.
      </p>
      {fallbackUrl ? <p className="small" role="status" style={{ margin: 0 }}>إذا لم تُفتح واتساب تلقائيًا، <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="link-u">افتح الرسالة من هنا</a>.</p> : null}
    </form>
  );
}
