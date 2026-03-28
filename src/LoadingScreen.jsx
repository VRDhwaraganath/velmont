import { useEffect, useRef } from "react";

export default function LoadingScreen() {
  const hourRef   = useRef();
  const minuteRef = useRef();
  const secondRef = useRef();

  useEffect(() => {
    let raf;
    function tick() {
      const now = new Date();
      const s = now.getSeconds() + now.getMilliseconds() / 1000;
      const m = now.getMinutes() + s / 60;
      const h = (now.getHours() % 12) + m / 60;
      if (secondRef.current) secondRef.current.style.transform = `rotate(${s * 6}deg)`;
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${m * 6}deg)`;
      if (hourRef.current)   hourRef.current.style.transform   = `rotate(${h * 30}deg)`;
      raf = requestAnimationFrame(tick);
    }
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  const markers = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30) * Math.PI / 180;
    const isMain = i % 3 === 0;
    const r1 = isMain ? 58 : 60, r2 = isMain ? 66 : 63;
    return (
      <line key={i}
        x1={80 + r1 * Math.sin(angle)} y1={80 - r1 * Math.cos(angle)}
        x2={80 + r2 * Math.sin(angle)} y2={80 - r2 * Math.cos(angle)}
        stroke="#C9A84C" strokeWidth={isMain ? 1.5 : 0.7} opacity={isMain ? 0.8 : 0.4}
      />
    );
  });

  return (
    <div style={{position:"fixed",inset:0,background:"#0d0905",display:"flex",
      flexDirection:"column",alignItems:"center",justifyContent:"center",gap:28,zIndex:9999}}>
      <div style={{fontFamily:"serif",fontSize:13,letterSpacing:"0.45em",
        color:"rgba(201,168,76,0.55)",textTransform:"uppercase"}}>
        Velmont · Horlogerie
      </div>

      <svg width="160" height="160" viewBox="0 0 160 160"
        style={{filter:"drop-shadow(0 0 18px rgba(201,168,76,0.18))"}}>
        <circle cx="80" cy="80" r="76" fill="none" stroke="#C9A84C" strokeWidth="1.5" opacity=".6"/>
        <circle cx="80" cy="80" r="72" fill="none" stroke="#C9A84C" strokeWidth=".4" opacity=".3"/>
        <circle cx="80" cy="80" r="70" fill="#1a1206"/>
        {markers}
        <circle cx="80" cy="80" r="62" fill="none" stroke="rgba(201,168,76,0.12)" strokeWidth=".5"/>
        <g ref={hourRef} style={{transformOrigin:"80px 80px"}}>
          <rect x="78" y="38" width="4" height="46" rx="2" fill="#C9A84C" opacity=".9"/>
        </g>
        <g ref={minuteRef} style={{transformOrigin:"80px 80px"}}>
          <rect x="79" y="22" width="2.5" height="60" rx="1.5" fill="#E8D4A0" opacity=".95"/>
        </g>
        <g ref={secondRef} style={{transformOrigin:"80px 80px"}}>
          <rect x="79.5" y="20" width="1" height="62" rx=".5" fill="#C9A84C"/>
        </g>
        <circle cx="80" cy="80" r="4" fill="#C9A84C"/>
        <circle cx="80" cy="80" r="2" fill="#0d0905"/>
      </svg>

      <div style={{display:"flex",gap:8}}>
        {[0,1,2].map(i => (
          <div key={i} style={{width:5,height:5,borderRadius:"50%",background:"rgba(201,168,76,0.5)",
            animation:`pulse 1.2s ease-in-out infinite ${i*0.2}s`}}/>
        ))}
      </div>

      <div style={{fontFamily:"serif",fontStyle:"italic",fontSize:13,
        color:"rgba(201,168,76,0.35)",letterSpacing:"0.08em"}}>
        Time, made timeless
      </div>

      <style>{`@keyframes pulse{0%,100%{opacity:.3}50%{opacity:1}}`}</style>
    </div>
  );
}