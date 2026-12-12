'use client';

import { useState } from 'react';

const topics = ['تأسيس شركة', 'مراجعة عقد', 'علاقات عمل', 'امتثال وحماية بيانات', 'علامة تجارية', 'مطالبة أو نزاع', 'أمر آخر'];

export default function ContactForm() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [body, setBody] = useState('');
  const [tried, setTried] = useState(false);

  return (
    <form
      className="contact-form card"
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
      }}
    >
      <div className="field">
        <label htmlFor="name">الاسم</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك أو اسم المنشأة" />
      </div>
      <div className="field">
        <label htmlFor="topic">الموضوع</label>
        <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="msg">وصف قصير</label>
        <textarea
          id="msg"
          rows={5}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="استفسار عام عن الخدمات أو التصميم. لا تكتب تفاصيل قضية حقيقية."
        />
      </div>
      <button type="submit" className="btn btn--solid" style={{ width: '100%', justifyContent: 'center' }}>
        إرسال <span className="arr">←</span>
      </button>
      {tried ? (
        <p className="small" style={{ margin: 0, color: 'var(--ember)' }}>
          لم يُرسل شيء: هذا نموذج تصميمي ولا يصل إلى أي مكتب. للتواصل الفعلي استخدم واتساب أو البريد في
          العمود المجاور.
        </p>
      ) : (
        <p className="small" style={{ margin: 0 }}>
          نموذج تصميمي: الإرسال هنا لا يخرج من الصفحة ولا يصل إلى أحد.
        </p>
      )}
    </form>
  );
}
