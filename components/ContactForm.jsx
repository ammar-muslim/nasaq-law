'use client';

import { useState } from 'react';

const topics = ['تأسيس شركة', 'مراجعة عقد', 'علاقات عمل', 'امتثال وحماية بيانات', 'علامة تجارية', 'مطالبة أو نزاع', 'أمر آخر'];

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [body, setBody] = useState('');
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="contact-form card form-done" role="status">
        <span className="eyebrow eyebrow-ar">تم</span>
        <p className="form-done__t">وصلتنا رسالتك، {name || 'وشكرًا'}.</p>
        <p className="small" style={{ margin: 0, color: 'var(--sand-65)', lineHeight: 1.9 }}>
          نراجعها ونرد على {email || 'بريدك'} خلال يوم عمل واحد. إن كانت المسألة عاجلة، واتساب أسرع من
          البريد.
        </p>
        <button
          type="button"
          className="btn btn--sm"
          style={{ justifySelf: 'start' }}
          onClick={() => {
            setSent(false);
            setName('');
            setEmail('');
            setBody('');
          }}
        >
          إرسال رسالة أخرى
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-form card"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="name">الاسم</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="اسمك أو اسم المنشأة"
          autoComplete="name"
        />
      </div>
      <div className="field">
        <label htmlFor="email">البريد</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="البريد الذي نرد عليه"
          autoComplete="email"
          required
        />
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
          placeholder="ما الذي حدث، وما تحتاجه منا، وما المستندات المتوفرة."
        />
      </div>
      <button type="submit" className="btn btn--solid" style={{ width: '100%', justifyContent: 'center' }}>
        إرسال <span className="arr">←</span>
      </button>
      <p className="small" style={{ margin: 0, color: 'var(--sand-45)', lineHeight: 1.8 }}>
        نستخدم بياناتك للرد على هذا الاستفسار فقط، ولا نشاركها مع أي جهة أخرى.
      </p>
    </form>
  );
}
