# -*- coding: utf-8 -*-
import os

base = os.path.dirname(os.path.abspath(__file__))

# logo.svg
logo = '''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#52B788"/>
      <stop offset="100%" style="stop-color:#2D6A4F"/>
    </linearGradient>
    <linearGradient id="boxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#40916C"/>
      <stop offset="100%" style="stop-color:#2D6A4F"/>
    </linearGradient>
  </defs>
  <rect x="20" y="55" width="60" height="30" rx="4" fill="url(#boxGrad)" opacity="0.9"/>
  <rect x="25" y="50" width="50" height="8" rx="2" fill="#40916C"/>
  <rect x="30" y="38" width="40" height="6" rx="3" fill="#95D5B2"/>
  <circle cx="38" cy="41" r="2" fill="#D8F3DC"/>
  <circle cx="50" cy="41" r="2" fill="#D8F3DC"/>
  <circle cx="62" cy="41" r="2" fill="#D8F3DC"/>
  <line x1="38" y1="44" x2="35" y2="50" stroke="#D8F3DC" stroke-width="1" opacity="0.6"/>
  <line x1="50" y1="44" x2="50" y2="50" stroke="#D8F3DC" stroke-width="1" opacity="0.6"/>
  <line x1="62" y1="44" x2="65" y2="50" stroke="#D8F3DC" stroke-width="1" opacity="0.6"/>
  <line x1="50" y1="55" x2="50" y2="28" stroke="#40916C" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="42" cy="35" rx="10" ry="6" fill="url(#leafGrad)" transform="rotate(-25 42 35)"/>
  <ellipse cx="58" cy="30" rx="10" ry="6" fill="url(#leafGrad)" transform="rotate(25 58 30)"/>
  <ellipse cx="45" cy="25" rx="8" ry="5" fill="url(#leafGrad)" transform="rotate(-15 45 25)"/>
  <ellipse cx="55" cy="22" rx="7" ry="4.5" fill="url(#leafGrad)" transform="rotate(15 55 22)"/>
  <circle cx="35" cy="70" r="2" fill="#6B705C" opacity="0.6"/>
  <circle cx="45" cy="73" r="1.5" fill="#6B705C" opacity="0.6"/>
  <circle cx="55" cy="71" r="2" fill="#6B705C" opacity="0.6"/>
  <circle cx="65" cy="74" r="1.5" fill="#6B705C" opacity="0.6"/>
  <circle cx="72" cy="62" r="3" fill="#52B788" opacity="0.8"/>
  <circle cx="72" cy="62" r="1.5" fill="#D8F3DC"/>
</svg>'''

with open(os.path.join(base, 'logo.svg'), 'w', encoding='utf-8') as f:
    f.write(logo)
print('Created logo.svg')

# hero-illustration.svg
hero = '''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
<defs>
<linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
<stop offset="0%" style="stop-color:#EDFAF0"/>
<stop offset="100%" style="stop-color:#D8F3DC"/>
</linearGradient>
<linearGradient id="boxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
<stop offset="0%" style="stop-color:#40916C"/>
<stop offset="100%" style="stop-color:#2D6A4F"/>
</linearGradient>
<linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#52B788"/>
<stop offset="100%" style="stop-color:#2D6A4F"/>
</linearGradient>
<linearGradient id="lightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
<stop offset="0%" style="stop-color:#F4E285"/>
<stop offset="100%" style="stop-color:#F9DC5C"/>
</linearGradient>
<filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
<feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#2D6A4F" flood-opacity="0.15"/>
</filter>
</defs>
<rect width="800" height="500" fill="url(#skyGrad)" rx="20"/>
<g opacity="0.15" stroke="#2D6A4F" stroke-width="0.5">
<line x1="0" y1="50" x2="800" y2="50"/><line x1="0" y1="100" x2="800" y2="100"/>
<line x1="0" y1="150" x2="800" y2="150"/><line x1="0" y1="200" x2="800" y2="200"/>
<line x1="0" y1="250" x2="800" y2="250"/><line x1="0" y1="300" x2="800" y2="300"/>
<line x1="0" y1="350" x2="800" y2="350"/><line x1="0" y1="400" x2="800" y2="400"/>
<line x1="0" y1="450" x2="800" y2="450"/>
<line x1="50" y1="0" x2="50" y2="500"/><line x1="100" y1="0" x2="100" y2="500"/>
<line x1="150" y1="0" x2="150" y2="500"/><line x1="200" y1="0" x2="200" y2="500"/>
<line x1="250" y1="0" x2="250" y2="500"/><line x1="300" y1="0" x2="300" y2="500"/>
<line x1="350" y1="0" x2="350" y2="500"/><line x1="400" y1="0" x2="400" y2="500"/>
<line x1="450" y1="0" x2="450" y2="500"/><line x1="500" y1="0" x2="500" y2="500"/>
<line x1="550" y1="0" x2="550" y2="500"/><line x1="600" y1="0" x2="600" y2="500"/>
<line x1="650" y1="0" x2="650" y2="500"/><line x1="700" y1="0" x2="700" y2="500"/>
<line x1="750" y1="0" x2="750" y2="500"/>
</g>
<g filter="url(#shadow)">
<rect x="250" y="180" width="300" height="220" rx="16" fill="url(#boxGrad)"/>
<rect x="270" y="200" width="260" height="180" rx="8" fill="#1B4332"/>
<rect x="290" y="210" width="220" height="12" rx="6" fill="url(#lightGrad)"/>
<g opacity="0.4">
<line x1="320" y1="225" x2="300" y2="280" stroke="#F9DC5C" stroke-width="2"/>
<line x1="360" y1="225" x2="350" y2="280" stroke="#F9DC5C" stroke-width="2"/>
<line x1="400" y1="225" x2="400" y2="280" stroke="#F9DC5C" stroke-width="2"/>
<line x1="440" y1="225" x2="450" y2="280" stroke="#F9DC5C" stroke-width="2"/>
<line x1="480" y1="225" x2="500" y2="280" stroke="#F9DC5C" stroke-width="2"/>
</g>
</g>
<line x1="340" y1="380" x2="340" y2="260" stroke="#40916C" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="325" cy="290" rx="22" ry="12" fill="url(#leafGrad)" transform="rotate(-20 325 290)"/>
<ellipse cx="355" cy="275" rx="20" ry="11" fill="url(#leafGrad)" transform="rotate(15 355 275)"/>
<ellipse cx="330" cy="265" rx="18" ry="10" fill="url(#leafGrad)" transform="rotate(-10 330 265)"/>
<ellipse cx="350" cy="255" rx="15" ry="8" fill="url(#leafGrad)" transform="rotate(10 350 255)"/>
<line x1="400" y1="380" x2="400" y2="280" stroke="#40916C" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="388" cy="310" rx="18" ry="10" fill="url(#leafGrad)" transform="rotate(-15 388 310)"/>
<ellipse cx="412" cy="295" rx="16" ry="9" fill="url(#leafGrad)" transform="rotate(20 412 295)"/>
<ellipse cx="392" cy="285" rx="14" ry="8" fill="url(#leafGrad)" transform="rotate(-5 392 285)"/>
<line x1="460" y1="380" x2="460" y2="310" stroke="#40916C" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="450" cy="330" rx="15" ry="8" fill="url(#leafGrad)" transform="rotate(-20 450 330)"/>
<ellipse cx="470" cy="320" rx="14" ry="7" fill="url(#leafGrad)" transform="rotate(15 470 320)"/>
<ellipse cx="455" cy="315" rx="12" ry="6" fill="url(#leafGrad)" transform="rotate(-5 455 315)"/>
<ellipse cx="400" cy="385" rx="120" ry="12" fill="#6B705C" opacity="0.6"/>
<circle cx="280" cy="250" r="8" fill="#52B788" opacity="0.9"/>
<circle cx="280" cy="250" r="4" fill="#D8F3DC"/>
<circle cx="520" cy="250" r="8" fill="#52B788" opacity="0.9"/>
<circle cx="520" cy="250" r="4" fill="#D8F3DC"/>
<rect x="370" y="195" width="60" height="20" rx="4" fill="#1B4332"/>
<text x="400" y="210" text-anchor="middle" fill="#52B788" font-size="11" font-family="monospace">22 C</text>
<g opacity="0.3">
<ellipse cx="150" cy="120" rx="25" ry="12" fill="#52B788" transform="rotate(-30 150 120)"/>
<ellipse cx="650" cy="100" rx="20" ry="10" fill="#52B788" transform="rotate(20 650 100)"/>
<ellipse cx="100" cy="350" rx="18" ry="9" fill="#52B788" transform="rotate(-15 100 350)"/>
<ellipse cx="700" cy="380" rx="22" ry="11" fill="#52B788" transform="rotate(25 700 380)"/>
</g>
<g transform="translate(120, 280)" opacity="0.5">
<rect x="0" y="0" width="40" height="50" rx="3" fill="#40916C"/>
<rect x="5" y="-5" width="40" height="50" rx="3" fill="#52B788"/>
<line x1="10" y1="10" x2="35" y2="10" stroke="#fff" stroke-width="1.5"/>
<line x1="10" y1="18" x2="30" y2="18" stroke="#fff" stroke-width="1.5"/>
<line x1="10" y1="26" x2="35" y2="26" stroke="#fff" stroke-width="1.5"/>
</g>
<g transform="translate(620, 250)" opacity="0.5">
<circle cx="20" cy="20" r="18" fill="none" stroke="#40916C" stroke-width="4"/>
<line x1="33" y1="33" x2="50" y2="50" stroke="#40916C" stroke-width="5" stroke-linecap="round"/>
<circle cx="20" cy="20" r="14" fill="#D8F3DC" opacity="0.3"/>
</g>
<g transform="translate(600, 350)" opacity="0.4">
<rect x="0" y="0" width="80" height="15" rx="2" fill="#40916C"/>
<line x1="10" y1="0" x2="10" y2="8" stroke="#fff" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="8" stroke="#fff" stroke-width="1"/>
<line x1="30" y1="0" x2="30" y2="8" stroke="#fff" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="8" stroke="#fff" stroke-width="1"/>
<line x1="50" y1="0" x2="50" y2="8" stroke="#fff" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="8" stroke="#fff" stroke-width="1"/>
<line x1="70" y1="0" x2="70" y2="8" stroke="#fff" stroke-width="1"/>
</g>
</svg>'''

with open(os.path.join(base, 'hero-illustration.svg'), 'w', encoding='utf-8') as f:
    f.write(hero)
print('Created hero-illustration.svg')

# methodics-1.svg
m1 = '''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
<defs>
<linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#EDFAF0"/>
<stop offset="100%" style="stop-color:#D8F3DC"/>
</linearGradient>
<linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#52B788"/>
<stop offset="100%" style="stop-color:#2D6A4F"/>
</linearGradient>
</defs>
<rect width="600" height="400" fill="url(#bgGrad)" rx="16"/>
<rect x="50" y="280" width="200" height="80" rx="8" fill="#84A98C" opacity="0.6"/>
<rect x="60" y="260" width="180" height="25" rx="4" fill="#6B705C" opacity="0.5"/>
<rect x="80" y="240" width="30" height="25" rx="2" fill="#40916C"/>
<rect x="115" y="245" width="25" height="20" rx="2" fill="#52B788"/>
<rect x="145" y="238" width="35" height="27" rx="2" fill="#2D6A4F"/>
<rect x="180" y="250" width="50" height="35" rx="2" fill="#fff" opacity="0.9"/>
<line x1="188" y1="258" x2="222" y2="258" stroke="#2D6A4F" stroke-width="1" opacity="0.4"/>
<line x1="188" y1="264" x2="218" y2="264" stroke="#2D6A4F" stroke-width="1" opacity="0.4"/>
<line x1="188" y1="270" x2="220" y2="270" stroke="#2D6A4F" stroke-width="1" opacity="0.4"/>
<line x1="188" y1="276" x2="215" y2="276" stroke="#2D6A4F" stroke-width="1" opacity="0.4"/>
<line x1="100" y1="260" x2="100" y2="220" stroke="#40916C" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="90" cy="235" rx="14" ry="8" fill="url(#greenGrad)" transform="rotate(-15 90 235)"/>
<ellipse cx="110" cy="228" rx="12" ry="7" fill="url(#greenGrad)" transform="rotate(15 110 228)"/>
<ellipse cx="95" cy="222" rx="10" ry="6" fill="url(#greenGrad)" transform="rotate(-5 95 222)"/>
<rect x="350" y="150" width="180" height="200" rx="12" fill="#2D6A4F"/>
<rect x="365" y="165" width="150" height="170" rx="6" fill="#1B4332"/>
<rect x="380" y="175" width="120" height="8" rx="4" fill="#F9DC5C" opacity="0.8"/>
<g opacity="0.3">
<line x1="400" y1="185" x2="390" y2="220" stroke="#F9DC5C" stroke-width="1.5"/>
<line x1="440" y1="185" x2="440" y2="220" stroke="#F9DC5C" stroke-width="1.5"/>
<line x1="480" y1="185" x2="490" y2="220" stroke="#F9DC5C" stroke-width="1.5"/>
</g>
<line x1="400" y1="320" x2="400" y2="230" stroke="#40916C" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="388" cy="260" rx="16" ry="9" fill="url(#greenGrad)" transform="rotate(-20 388 260)"/>
<ellipse cx="412" cy="245" rx="14" ry="8" fill="url(#greenGrad)" transform="rotate(15 412 245)"/>
<ellipse cx="395" cy="235" rx="12" ry="7" fill="url(#greenGrad)" transform="rotate(-5 395 235)"/>
<line x1="460" y1="320" x2="460" y2="250" stroke="#40916C" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="450" cy="275" rx="13" ry="7" fill="url(#greenGrad)" transform="rotate(-15 450 275)"/>
<ellipse cx="470" cy="262" rx="11" ry="6" fill="url(#greenGrad)" transform="rotate(10 470 262)"/>
<ellipse cx="440" cy="325" rx="65" ry="8" fill="#6B705C" opacity="0.5"/>
<g opacity="0.6">
<path d="M260 270 Q300 250 340 260" fill="none" stroke="#40916C" stroke-width="2" stroke-dasharray="6,4"/>
<polygon points="340,260 332,254 334,264" fill="#40916C"/>
</g>
<circle cx="520" cy="80" r="30" fill="#52B788" opacity="0.15"/>
<circle cx="80" cy="100" r="25" fill="#40916C" opacity="0.1"/>
<circle cx="300" cy="60" r="20" fill="#2D6A4F" opacity="0.1"/>
<rect x="150" y="40" width="300" height="50" rx="8" fill="#fff" opacity="0.7"/>
<text x="300" y="72" text-anchor="middle" fill="#2D6A4F" font-size="18" font-weight="bold" font-family="sans-serif">Методика урока</text>
</svg>'''

with open(os.path.join(base, 'methodics-1.svg'), 'w', encoding='utf-8') as f:
    f.write(m1)
print('Created methodics-1.svg')

# methodics-2.svg
m2 = '''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
<defs>
<linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#EDFAF0"/>
<stop offset="100%" style="stop-color:#D8F3DC"/>
</linearGradient>
<linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#52B788"/>
<stop offset="100%" style="stop-color:#2D6A4F"/>
</linearGradient>
</defs>
<rect width="600" height="400" fill="url(#bgGrad)" rx="16"/>
<rect x="50" y="60" width="140" height="100" rx="8" fill="#fff" opacity="0.9"/>
<rect x="60" y="70" width="120" height="15" rx="3" fill="#D8F3DC"/>
<text x="120" y="82" text-anchor="middle" fill="#2D6A4F" font-size="10" font-weight="bold" font-family="sans-serif">Наблюдение 1</text>
<line x1="65" y1="95" x2="165" y2="95" stroke="#84A98C" stroke-width="1"/>
<line x1="65" y1="105" x2="150" y2="105" stroke="#84A98C" stroke-width="1"/>
<line x1="65" y1="115" x2="160" y2="115" stroke="#84A98C" stroke-width="1"/>
<line x1="65" y1="125" x2="140" y2="125" stroke="#84A98C" stroke-width="1"/>
<line x1="65" y1="135" x2="155" y2="135" stroke="#84A98C" stroke-width="1"/>
<line x1="65" y1="145" x2="145" y2="145" stroke="#84A98C" stroke-width="1"/>
<rect x="220" y="80" width="140" height="100" rx="8" fill="#fff" opacity="0.9"/>
<rect x="230" y="90" width="120" height="15" rx="3" fill="#D8F3DC"/>
<text x="290" y="102" text-anchor="middle" fill="#2D6A4F" font-size="10" font-weight="bold" font-family="sans-serif">Наблюдение 2</text>
<line x1="235" y1="115" x2="335" y2="115" stroke="#84A98C" stroke-width="1"/>
<line x1="235" y1="125" x2="320" y2="125" stroke="#84A98C" stroke-width="1"/>
<line x1="235" y1="135" x2="330" y2="135" stroke="#84A98C" stroke-width="1"/>
<line x1="235" y1="145" x2="310" y2="145" stroke="#84A98C" stroke-width="1"/>
<line x1="235" y1="155" x2="325" y2="155" stroke="#84A98C" stroke-width="1"/>
<line x1="235" y1="165" x2="315" y2="165" stroke="#84A98C" stroke-width="1"/>
<rect x="400" y="50" width="160" height="130" rx="8" fill="#fff" opacity="0.9"/>
<text x="480" y="70" text-anchor="middle" fill="#2D6A4F" font-size="11" font-weight="bold" font-family="sans-serif">График роста</text>
<line x1="420" y1="160" x2="540" y2="160" stroke="#6B705C" stroke-width="1.5"/>
<line x1="420" y1="85" x2="420" y2="160" stroke="#6B705C" stroke-width="1.5"/>
<rect x="430" y="140" width="18" height="20" rx="2" fill="#52B788"/>
<rect x="455" y="125" width="18" height="35" rx="2" fill="#40916C"/>
<rect x="480" y="105" width="18" height="55" rx="2" fill="#2D6A4F"/>
<rect x="505" y="90" width="18" height="70" rx="2" fill="#1B4332"/>
<g transform="translate(80, 220)">
<circle cx="30" cy="80" r="8" fill="#6B705C"/>
<text x="30" y="105" text-anchor="middle" fill="#2D6A4F" font-size="9" font-family="sans-serif">Семя</text>
<path d="M50 80 L70 80" stroke="#40916C" stroke-width="2"/>
<line x1="110" y1="80" x2="110" y2="55" stroke="#40916C" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="105" cy="60" rx="8" ry="4" fill="#52B788" transform="rotate(-15 105 60)"/>
<text x="110" y="105" text-anchor="middle" fill="#2D6A4F" font-size="9" font-family="sans-serif">Росток</text>
<path d="M130 80 L150 80" stroke="#40916C" stroke-width="2"/>
<line x1="190" y1="80" x2="190" y2="40" stroke="#40916C" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="180" cy="55" rx="12" ry="6" fill="#52B788" transform="rotate(-20 180 55)"/>
<ellipse cx="200" cy="48" rx="10" ry="5" fill="#52B788" transform="rotate(15 200 48)"/>
<text x="190" y="105" text-anchor="middle" fill="#2D6A4F" font-size="9" font-family="sans-serif">Росток+</text>
<path d="M210 80 L230 80" stroke="#40916C" stroke-width="2"/>
<line x1="270" y1="80" x2="270" y2="25" stroke="#40916C" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="255" cy="45" rx="15" ry="8" fill="#52B788" transform="rotate(-25 255 45)"/>
<ellipse cx="285" cy="38" rx="14" ry="7" fill="#52B788" transform="rotate(20 285 38)"/>
<ellipse cx="260" cy="30" rx="12" ry="6" fill="#52B788" transform="rotate(-10 260 30)"/>
<ellipse cx="280" cy="25" rx="10" ry="5" fill="#52B788" transform="rotate(10 280 25)"/>
<text x="270" y="105" text-anchor="middle" fill="#2D6A4F" font-size="9" font-family="sans-serif">Взрослое</text>
</g>
<g transform="translate(420, 240)">
<rect x="0" y="0" width="120" height="20" rx="3" fill="#84A98C" opacity="0.7"/>
<line x1="10" y1="0" x2="10" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="30" y1="0" x2="30" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="50" y1="0" x2="50" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="70" y1="0" x2="70" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="90" y1="0" x2="90" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="10" stroke="#fff" stroke-width="1"/>
<line x1="110" y1="0" x2="110" y2="10" stroke="#fff" stroke-width="1"/>
<rect x="20" y="40" width="80" height="8" rx="2" fill="#F4A261"/>
<polygon points="100,40 110,44 100,48" fill="#6B705C"/>
<rect x="15" y="40" width="8" height="8" rx="1" fill="#E63946"/>
</g>
<circle cx="50" cy="350" r="20" fill="#52B788" opacity="0.1"/>
<circle cx="550" cy="350" r="25" fill="#40916C" opacity="0.1"/>
<rect x="150" y="10" width="300" height="35" rx="8" fill="#fff" opacity="0.7"/>
<text x="300" y="33" text-anchor="middle" fill="#2D6A4F" font-size="14" font-weight="bold" font-family="sans-serif">Наблюдения и измерения</text>
</svg>'''

with open(os.path.join(base, 'methodics-2.svg'), 'w', encoding='utf-8') as f:
    f.write(m2)
print('Created methodics-2.svg')

# game-visual.svg
game = '''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
<defs>
<linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#EDFAF0"/>
<stop offset="100%" style="stop-color:#D8F3DC"/>
</linearGradient>
<linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#52B788"/>
<stop offset="100%" style="stop-color:#2D6A4F"/>
</linearGradient>
<linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#F4E285"/>
<stop offset="100%" style="stop-color:#F9DC5C"/>
</linearGradient>
</defs>
<rect width="600" height="400" fill="url(#bgGrad)" rx="16"/>
<rect x="50" y="40" width="500" height="320" rx="16" fill="#fff" opacity="0.95"/>
<rect x="50" y="40" width="500" height="50" rx="16" fill="#2D6A4F"/>
<rect x="50" y="74" width="500" height="16" fill="#2D6A4F"/>
<text x="300" y="72" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-family="sans-serif">Викторина: Мир растений</text>
<rect x="80" y="110" width="440" height="12" rx="6" fill="#D8F3DC"/>
<rect x="80" y="110" width="220" height="12" rx="6" fill="url(#greenGrad)"/>
<text x="300" y="140" text-anchor="middle" fill="#6B705C" font-size="11" font-family="sans-serif">Вопрос 4 из 8</text>
<rect x="80" y="155" width="440" height="50" rx="8" fill="#EDFAF0"/>
<text x="300" y="185" text-anchor="middle" fill="#2D6A4F" font-size="14" font-weight="bold" font-family="sans-serif">Какой газ выделяют растения при фотосинтезе?</text>
<rect x="80" y="220" width="200" height="35" rx="8" fill="#fff" stroke="#D8F3DC" stroke-width="2"/>
<text x="180" y="242" text-anchor="middle" fill="#2D6A4F" font-size="12" font-family="sans-serif">А) Азот</text>
<rect x="320" y="220" width="200" height="35" rx="8" fill="#fff" stroke="#D8F3DC" stroke-width="2"/>
<text x="420" y="242" text-anchor="middle" fill="#2D6A4F" font-size="12" font-family="sans-serif">Б) Углекислый газ</text>
<rect x="80" y="265" width="200" height="35" rx="8" fill="#52B788" stroke="#40916C" stroke-width="2"/>
<text x="180" y="287" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold" font-family="sans-serif">В) Кислород</text>
<rect x="320" y="265" width="200" height="35" rx="8" fill="#fff" stroke="#D8F3DC" stroke-width="2"/>
<text x="420" y="287" text-anchor="middle" fill="#2D6A4F" font-size="12" font-family="sans-serif">Г) Водород</text>
<circle cx="520" cy="330" r="25" fill="url(#goldGrad)"/>
<text x="520" y="335" text-anchor="middle" fill="#2D6A4F" font-size="14" font-weight="bold" font-family="sans-serif">3/4</text>
<g opacity="0.3">
<polygon points="30,30 33,38 42,38 35,43 38,52 30,47 22,52 25,43 18,38 27,38" fill="#F9DC5C"/>
<polygon points="570,50 572,55 578,55 573,58 575,64 570,60 565,64 567,58 562,55 568,55" fill="#F9DC5C"/>
<polygon points="550,350 552,355 558,355 553,358 555,364 550,360 545,364 547,358 542,355 548,355" fill="#F9DC5C"/>
</g>
<ellipse cx="40" cy="180" rx="15" ry="8" fill="#52B788" opacity="0.2" transform="rotate(-30 40 180)"/>
<ellipse cx="560" cy="200" rx="12" ry="6" fill="#52B788" opacity="0.2" transform="rotate(25 560 200)"/>
<path d="M140 275 L150 285 L170 265" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>'''

with open(os.path.join(base, 'game-visual.svg'), 'w', encoding='utf-8') as f:
    f.write(game)
print('Created game-visual.svg')

print('All SVG files created successfully!')