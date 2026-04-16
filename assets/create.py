import os
base = r"C:\Users\72519\OneDrive\Рабочий стол\goofish t\assets"

logo = """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
<defs>
<linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" style="stop-color:#52B788"/>
<stop offset="100%" style="stop-color:#2D6A4F"/>
</linearGradient>
</defs>
<rect x="20" y="55" width="60" height="30" rx="4" fill="#2D6A4F"/>
<line x1="50" y1="55" x2="50" y2="28" stroke="#40916C" stroke-width="3"/>
<ellipse cx="42" cy="35" rx="10" ry="6" fill="url(#g1)" transform="rotate(-25 42 35)"/>
<ellipse cx="58" cy="30" rx="10" ry="6" fill="url(#g1)" transform="rotate(25 58 30)"/>
<ellipse cx="50" cy="22" rx="8" ry="5" fill="url(#g1)"/>
</svg>"""

with open(os.path.join(base, "logo.svg"), "w", encoding="utf-8") as f:
    f.write(logo)
print("logo.svg done")