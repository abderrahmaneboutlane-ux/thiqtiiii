export default function HeroCar() {
  return (
    <div className="hero-car">
      <svg viewBox="0 0 800 520" fill="none" xmlns="http://www.w3.org/2000/svg" className="car-3d-svg">
        <defs>
          <linearGradient id="bodyGrad" x1="100" y1="200" x2="700" y2="400">
            <stop offset="0%" stopColor="rgba(180,210,255,0.15)" />
            <stop offset="50%" stopColor="rgba(200,220,255,0.08)" />
            <stop offset="100%" stopColor="rgba(160,190,240,0.12)" />
          </linearGradient>
          <linearGradient id="glassGrad" x1="300" y1="140" x2="520" y2="190">
            <stop offset="0%" stopColor="rgba(180,220,255,0.3)" />
            <stop offset="100%" stopColor="rgba(200,230,255,0.1)" />
          </linearGradient>
          <linearGradient id="groundGrad" x1="100" y1="430" x2="700" y2="430">
            <stop offset="0%" stopColor="rgba(109,93,252,0)" />
            <stop offset="50%" stopColor="rgba(109,93,252,0.12)" />
            <stop offset="100%" stopColor="rgba(109,93,252,0)" />
          </linearGradient>
          <linearGradient id="wheelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(60,80,120,0.5)" />
            <stop offset="100%" stopColor="rgba(40,60,100,0.3)" />
          </linearGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <rect width="800" height="520" fill="transparent" />
        <ellipse cx="400" cy="420" rx="300" ry="14" fill="url(#groundGrad)" opacity=".4" />
        <path d="M130 320 Q130 270 190 250 L250 230 Q290 210 340 195 L420 180 Q480 175 530 180 L580 195 Q630 210 670 240 L700 270 Q715 290 715 320 L715 345 Q715 365 700 370 L660 375 Q640 375 630 385 L615 405 Q608 412 600 412 L545 412 Q535 412 530 402 L518 385 Q510 375 500 375 L350 375 Q340 375 330 385 L318 402 Q313 412 305 412 L250 412 Q240 412 232 402 L220 385 Q213 375 205 375 L150 375 Q130 375 130 355 Z" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
        <path d="M190 265 Q320 200 530 192 Q660 200 700 265" stroke="rgba(120,180,255,0.25)" strokeWidth=".8" fill="none" />
        <path d="M160 300 Q340 230 540 225 Q670 235 705 290" stroke="rgba(120,180,255,0.15)" strokeWidth=".6" fill="none" />
        <path d="M145 340 Q360 310 560 312 Q690 320 710 345" stroke="rgba(120,180,255,0.1)" strokeWidth=".6" fill="none" />
        <path d="M320 195 Q360 160 420 152 Q480 148 530 158 L550 175" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" fill="url(#glassGrad)" />
        <path d="M345 192 Q385 165 430 156 Q470 150 510 162" stroke="rgba(100,180,255,0.35)" strokeWidth=".6" fill="none" />
        <path d="M550 175 L550 250 Q550 260 540 265 L340 265 Q330 260 330 250 L320 195" stroke="rgba(255,255,255,0.5)" strokeWidth="1" fill="url(#glassGrad)" opacity=".6" />
        <path d="M400 195 L400 265" stroke="rgba(255,255,255,0.3)" strokeWidth=".8" />
        <path d="M460 185 L460 265" stroke="rgba(255,255,255,0.2)" strokeWidth=".6" />
        <ellipse cx="260" cy="405" rx="38" ry="38" fill="url(#wheelGrad)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <ellipse cx="260" cy="405" rx="22" ry="22" fill="rgba(30,40,60,0.4)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <ellipse cx="260" cy="405" rx="10" ry="10" fill="rgba(100,140,220,0.3)" stroke="rgba(255,255,255,0.3)" strokeWidth=".8" />
        <ellipse cx="590" cy="405" rx="38" ry="38" fill="url(#wheelGrad)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <ellipse cx="590" cy="405" rx="22" ry="22" fill="rgba(30,40,60,0.4)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <ellipse cx="590" cy="405" rx="10" ry="10" fill="rgba(100,140,220,0.3)" stroke="rgba(255,255,255,0.3)" strokeWidth=".8" />
        <path d="M150 300 Q145 295 140 290 Q135 300 140 310 L148 308 Z" fill="rgba(200,230,255,0.5)" stroke="rgba(255,255,255,0.6)" strokeWidth=".8" />
        <path d="M700 300 Q710 295 718 298 Q715 310 708 315 L702 310 Z" fill="rgba(255,100,80,0.4)" stroke="rgba(255,150,130,0.5)" strokeWidth=".8" />
        <rect x="160" y="355" width="8" height="4" rx="2" fill="rgba(200,230,255,0.4)" />
        <rect x="680" y="355" width="8" height="4" rx="2" fill="rgba(255,120,100,0.3)" />
        <circle cx="140" cy="300" r="4" fill="rgba(200,230,255,0.6)" filter="url(#softGlow)" />
        <circle cx="710" cy="305" r="3" fill="rgba(255,120,100,0.5)" filter="url(#softGlow)" />
      </svg>
      <div className="car-platform" />
      <div className="hfloat hf-1">
        <span className="hf-ico b">
          <svg viewBox="0 0 24 24">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
          </svg>
        </span>
        <span>
          <span className="hf-t">PRIX MOYEN</span>
          <br />
          <span className="hf-v">245 000 DH</span>
        </span>
      </div>
      <div className="hfloat hf-2">
        <span className="hf-ico p">
          <svg viewBox="0 0 24 24">
            <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
          </svg>
        </span>
        <span>
          <span className="hf-t">SCORE IA MOYEN</span>
          <br />
          <span className="hf-v">8.2 / 10</span>
        </span>
      </div>
    </div>
  );
}