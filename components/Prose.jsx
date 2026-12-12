export default function Prose({ items }) {
  const out = [];
  let list = [];

  const flush = (key) => {
    if (list.length) {
      out.push(
        <ul key={`ul-${key}`}>
          {list.map((li, i) => (
            <li key={i}>{li}</li>
          ))}
        </ul>
      );
      list = [];
    }
  };

  items.forEach((raw, i) => {
    if (raw.startsWith('## ')) {
      flush(i);
      out.push(<h2 key={i}>{raw.slice(3)}</h2>);
    } else if (raw.startsWith('### ')) {
      flush(i);
      out.push(<h3 key={i}>{raw.slice(4)}</h3>);
    } else if (raw.startsWith('- ')) {
      list.push(raw.slice(2));
    } else {
      flush(i);
      out.push(<p key={i}>{raw}</p>);
    }
  });
  flush('end');

  return <div className="prose">{out}</div>;
}
