import os
from PIL import Image, ImageDraw

assets_dir = r'C:\Users\12rub\Desktop\AgroVision\mobile\assets'
os.makedirs(assets_dir, exist_ok=True)

# 1. Create icon.png (1024x1024)
img = Image.new('RGB', (1024, 1024), color='#15803d')
draw = ImageDraw.Draw(img)
draw.rectangle([100, 100, 924, 924], outline='#22c55e', width=20)
img.save(os.path.join(assets_dir, 'icon.png'))

# 2. Create adaptive-icon.png (1024x1024)
img.save(os.path.join(assets_dir, 'adaptive-icon.png'))

# 3. Create splash.png (1242x2436)
splash = Image.new('RGB', (1242, 2436), color='#15803d')
splash.save(os.path.join(assets_dir, 'splash.png'))

# 4. Create favicon.png (48x48)
fav = Image.new('RGB', (48, 48), color='#15803d')
fav.save(os.path.join(assets_dir, 'favicon.png'))

print('Assets created successfully!')
