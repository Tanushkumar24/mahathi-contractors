import React from 'react';
const items = ['THOUGHTFULLY DESIGNED', 'CAREFULLY CONSTRUCTED', 'PERSONALLY SUPERVISED', 'BUILT AROUND YOU'];
export default function MarqueeBanner() {
  return <div className="studio-marquee" aria-label={items.join('. ')}><div className="marquee-track" aria-hidden="true">{[0,1].map(copy => <div className="marquee-group" key={copy}>{items.map(item => <span key={item}>{item}<span className="marquee-star">✳</span></span>)}</div>)}</div></div>;
}
