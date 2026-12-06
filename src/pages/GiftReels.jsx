import { useState } from 'react';

const icons = [
  <><circle cx="32" cy="32" r="24" /><circle cx="32" cy="32" r="8" /><path d="M32 15a17 17 0 0 0-17 17m17 17a17 17 0 0 0 17-17" /></>,
  <path d="M8 25h23l19-13v30L31 31H16a5 5 0 0 0 0 10h14a5 5 0 0 0 0-10M8 22v12m12-9v-6m7 6v-6m25-7h4v30h-4" />,
  <path d="M47 15h-8a6 6 0 0 0-6 5l-5 26a5 5 0 0 1-10-1v-8l-9-4v12a14 14 0 0 0 28 2l6-27h4m-15 7 5 1m-7 6 5 1m-6 6 5 1" />,
  <><rect x="23" y="6" width="18" height="32" rx="9" /><path d="M17 28v3a15 15 0 0 0 30 0v-3M32 46v12m-9 0h18M24 20h6m4 0h6m-16 6h6m4 0h6" /></>,
  <><ellipse cx="22" cy="48" rx="9" ry="6" /><ellipse cx="46" cy="43" rx="9" ry="6" /><path d="M31 48V15l24-5v33M31 23l24-5" /></>,
  <><rect className="gift-box" x="12" y="29" width="40" height="27" rx="3" /><path d="M9 23h46v9H9zM32 23v33M20 23c-7-8 5-13 12 0m12 0c7-8-5-13-12 0" /><path className="santa-hat" d="M18 21C21 8 34 3 45 11l-8 10M43 10l6 7M15 22h27" /><circle className="santa-hat" cx="49" cy="18" r="4" /></>
];

function Tile({ image, icon }) {
  const [failed, setFailed] = useState(false);
  const mysterySanta = !image && icon % icons.length === icons.length - 1;
  return <span className={mysterySanta ? 'mystery-santa-symbol' : ''}>{image && !failed
    ? <img src={image} alt="" onError={() => setFailed(true)} />
    : <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{icons[icon % icons.length]}</svg>}
  </span>;
}

export default function GiftReels({ images, spinning, result }) {
  const art = Array.from({ length: Math.max(images.length, icons.length) }, (_, i) => images[i]);
  return <div className={`reels ${spinning ? 'spinning' : ''} ${result ? 'settled' : ''}`} aria-hidden="true">
    {Array.from({ length: 3 }, (_, reel) => <div className="reel" key={reel}>
      <div className="reel-strip">
        {Array.from({ length: 6 }, (_, tile) => {
          const index = (reel * 4 + tile) % art.length;
          return <Tile key={`${tile}-${art[index]}`} image={art[index]} icon={index} />;
        })}
        <Tile key={`result-${result?.image_url}`} image={result?.image_url} icon={reel} />
      </div>
    </div>)}
  </div>;
}


