import { useRef, useState } from 'react';

const vinyl = <><circle cx="32" cy="32" r="24" /><circle cx="32" cy="32" r="8" /><path d="M32 15a17 17 0 0 0-17 17m17 17a17 17 0 0 0 17-17" /></>;
const santaGift = <><rect className="gift-box" x="12" y="29" width="40" height="27" rx="3" /><path d="M9 23h46v9H9zM32 23v33M20 23c-7-8 5-13 12 0m12 0c7-8-5-13-12 0" /><path className="santa-hat" d="M18 21C21 8 34 3 45 11l-8 10M43 10l6 7M15 22h27" /><circle className="santa-hat" cx="49" cy="18" r="4" /></>;

function Tile({ image, santa = false }) {
  const [failed, setFailed] = useState(false);
  return <span className={santa ? 'mystery-santa-symbol' : undefined} data-symbol={santa ? 'mystery_santa' : undefined}>
    {image && !failed
      ? <img src={image} alt="" onError={() => setFailed(true)} />
      : <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {santa ? santaGift : vinyl}
      </svg>}
  </span>;
}

export function PullLever({ disabled, onPull }) {
  const pointer = useRef(null);
  const pulled = useRef(false);
  const [distance, setDistance] = useState(0);

  function reset() {
    pointer.current = null;
    setDistance(0);
  }

  return <button
    className="slot-lever"
    type="button"
    aria-label="Pull lever to spin"
    disabled={disabled}
    style={{ '--pull': `${distance}px` }}
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return;
      pulled.current = false;
      pointer.current = { id: event.pointerId, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerMove={event => {
      if (pointer.current?.id === event.pointerId) {
        setDistance(Math.min(65, Math.max(0, event.clientY - pointer.current.y)));
      }
    }}
    onPointerUp={event => {
      if (pointer.current?.id === event.pointerId && event.clientY - pointer.current.y >= 24) {
        pulled.current = true;
        onPull();
      }
      reset();
    }}
    onLostPointerCapture={reset}
    onPointerCancel={reset}
    onClick={event => {
      if (event.detail === 0 || !pulled.current) onPull();
      pulled.current = false;
    }}
  >
    <span className="slot-lever-base" />
    <span className="slot-lever-arm" />
    <span className="slot-lever-knob" />
  </button>;
}

export default function GiftReels({ images, spinning, result }) {
  const symbols = Array.from({ length: 12 }, (_, index) => ({ image: images[index] }));
  symbols.push({ santa: true });
  const state = result ? 'landed' : spinning ? 'rolling' : 'idle';

  return <div className={`slot-reels ${state}`} aria-hidden="true">
    {[0, 1, 2].map(reel => {
      const offset = reel * 5;
      return <div className={`slot-window slot-window-${reel}`} key={reel}>
        <div className="slot-cycle">
          {Array.from({ length: symbols.length + 3 }, (_, index) => {
            const symbol = symbols[(offset + index) % symbols.length];
            return <Tile key={`${index}-${symbol.image ?? ''}`} {...symbol} />;
          })}
        </div>
        {result && <div className="slot-landing">
          <Tile key={`above-${symbols[offset].image ?? ''}`} {...symbols[offset]} />
          <Tile key={`result-${result.spin_log_id}-${result.image_url ?? ''}`} image={result.image_url} />
          <Tile key={`below-${symbols[offset + 2].image ?? ''}`} {...symbols[offset + 2]} />
        </div>}
      </div>;
    })}
    <div className="slot-payline" />
  </div>;
}
