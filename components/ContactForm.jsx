'use client';

import { useState } from 'react';
import { site } from '../lib/site';

const topics = ['تأسيس شركة', 'مراجعة عقد', 'علاقات عمل', 'امتثال وحماية بيانات', 'علامة تجارية', 'مطالبة أو نزاع', 'أمر آخر'];

export default function ContactForm() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [body, setBody] = useState('');

  const href = `${site.emailHref}?subject=${encodeURIComponent('استفسار — ' + topic)}&body=${encodeURIComponent(
    `الاسم: ${name}\nالموضوع: ${topic}\n\n${body}`
  )}`;

  return (
    <form
      className="contact-form card"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = href;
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
          placeholder="اكتب ثلاث نقاط: ما حدث، وما المستندات الموجودة، وما تريد أن يحدث."
        />
      </div>
      <button type="submit" className="btn btn--solid" style={{ width: '100%', justifyContent: 'center' }}>
        افتح البريد وأرسل <span className="arr">←</span>
      </button>
      <p className="small" style={{ margin: 0 }}>
        يفتح هذا الزر برنامج البريد لديك برسالة جاهزة. لا يُرسل شيء تلقائيًا.
      </p>
    </form>
  );
}
