import os
from PIL import Image

logo_path = None
possible_paths = [
    r'C:\Users\12rub\Desktop\AgroVision\mobile\assets\logo.png',
    r'C:\Users\12rub\Desktop\AgroVision\mobile\assets\logo.jpg',
    r'C:\Users\12rub\Desktop\AgroVision\mobile\assets\logo.jpeg',
    r'C:\Users\12rub\Desktop\AgroVision\logo.png',
    r'C:\Users\12rub\Desktop\AgroVision\logo.jpg',
]

for p in possible_paths:
    if os.path.exists(p):
        logo_path = p
        break

if logo_path:
    assets_dir = r'C:\Users\12rub\Desktop\AgroVision\mobile\assets'
    img = Image.open(logo_path).convert('RGBA')

    # 1. Save icon.png (1024x1024)
    icon_img = img.resize((1024, 1024), Image.Resampling.LANCZOS)
    icon_img.convert('RGB').save(os.path.join(assets_dir, 'icon.png'))
    icon_img.convert('RGB').save(os.path.join(assets_dir, 'adaptive-icon.png'))

    # 2. Save splash.png (1242x2436)
    splash = Image.new('RGBA', (1242, 2436), (255, 255, 255, 255))
    logo_splash = img.resize((800, 800), Image.Resampling.LANCZOS)
    splash.paste(logo_splash, (221, 818), logo_splash)
    splash.convert('RGB').save(os.path.join(assets_dir, 'splash.png'))

    # 3. Save favicon.png (48x48)
    fav = img.resize((48, 48), Image.Resampling.LANCZOS)
    fav.convert('RGB').save(os.path.join(assets_dir, 'favicon.png'))

    print("Success: Generated exact app icons from " + logo_path)
else:
    print("Please save your logo image file as logo.png inside mobile/assets/")
