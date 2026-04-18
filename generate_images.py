import os

assets_dir = r"c:\Users\gs117\.antigravity\projeto gravides izabelly\assets"
os.makedirs(assets_dir, exist_ok=True)

images = {
    "baby_week_04.png": "Semana 4-5",
    "baby_week_08.png": "Semana 6-9",
    "baby_week_16.png": "Semana 10-16",
    "baby_week_24.png": "Semana 17-24",
    "baby_week_32.png": "Semana 25-32",
    "baby_week_38.png": "Semana 33-40"
}

svg_template = """<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
      <stop offset="0%" style="stop-color:#ff9a9e;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#fecfef;stop-opacity:1" />
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad1)" />
  <circle cx="400" cy="400" r="250" fill="#ffffff" opacity="0.3" />
  <circle cx="400" cy="400" r="200" fill="#ffffff" opacity="0.5" />
  <text x="400" y="420" font-family="Arial, sans-serif" font-size="60" font-weight="bold" fill="#ff4d6d" text-anchor="middle">{text}</text>
  <text x="400" y="480" font-family="Arial, sans-serif" font-size="30" fill="#ff4d6d" text-anchor="middle">Imagem Fetal Ilustrativa</text>
</svg>"""

for filename, text in images.items():
    path = os.path.join(assets_dir, filename.replace('.png', '.svg')) # We'll use .svg for now, but save as .svg
    with open(path, "w", encoding="utf-8") as f:
        f.write(svg_template.format(text=text))
    # Also create a dummy PNG just so the files exist
    # A simple 1x1 transparent PNG base64
    png_path = os.path.join(assets_dir, filename)
    with open(png_path, "wb") as f:
        f.write(bytes.fromhex("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000b49444154789c636000020000050001e9fa2c180000000049454e44ae426082"))
    print(f"Created {filename} and {filename.replace('.png', '.svg')}")
