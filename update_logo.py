import os
from PIL import Image, ImageDraw, ImageFont

assets_dir = r'C:\Users\12rub\Desktop\AgroVision\mobile\assets'
os.makedirs(assets_dir, exist_ok=True)

def create_logo_image(size=(1024, 1024), bg_color=(255, 255, 255, 255)):
    width, height = size
    img = Image.new('RGBA', size, color=bg_color)
    draw = ImageDraw.Draw(img)

    # Draw Green 'A' shape
    # Main 'A' legs and top
    green_color = (103, 194, 44, 255) # #67c22c
    dark_green = (75, 160, 34, 255)   # #4ba022
    white_color = (255, 255, 255, 255)

    scale = width / 1024.0

    # Points for 'A'
    # Left leg, top apex, right leg
    top_apex = (512 * scale, 180 * scale)
    left_bottom_outer = (230 * scale, 840 * scale)
    left_bottom_inner = (360 * scale, 840 * scale)
    right_bottom_inner = (664 * scale, 840 * scale)
    right_bottom_outer = (794 * scale, 840 * scale)

    top_inner = (512 * scale, 340 * scale)

    # Draw Outer A polygon
    a_outer_polygon = [
        top_apex,
        right_bottom_outer,
        (right_bottom_outer[0] - 120 * scale, right_bottom_outer[1]),
        (512 * scale, 600 * scale),
        (left_bottom_outer[0] + 120 * scale, left_bottom_outer[1]),
        left_bottom_outer
    ]

    draw.polygon(a_outer_polygon, fill=green_color)

    # Inner triangle cutout
    inner_triangle = [
        (512 * scale, 360 * scale),
        (410 * scale, 580 * scale),
        (614 * scale, 580 * scale)
    ]
    draw.polygon(inner_triangle, fill=bg_color)

    # Draw Crossbar leaf sweeping through
    leaf_path = [
        (260 * scale, 700 * scale),
        (380 * scale, 540 * scale),
        (580 * scale, 340 * scale),
        (570 * scale, 480 * scale),
        (400 * scale, 620 * scale),
        (280 * scale, 720 * scale)
    ]
    draw.polygon(leaf_path, fill=white_color)

    # Leaf body inside crossbar
    leaf_inner = [
        (390 * scale, 530 * scale),
        (560 * scale, 360 * scale),
        (550 * scale, 470 * scale),
        (410 * scale, 590 * scale)
    ]
    draw.polygon(leaf_inner, fill=dark_green)

    # Small left leaf accent
    accent_leaf = [
        (200 * scale, 520 * scale),
        (270 * scale, 450 * scale),
        (280 * scale, 550 * scale),
        (210 * scale, 580 * scale)
    ]
    draw.polygon(accent_leaf, fill=green_color)

    return img

# 1. Icon (1024x1024)
icon_img = create_logo_image((1024, 1024))
icon_img.convert('RGB').save(os.path.join(assets_dir, 'icon.png'))
icon_img.convert('RGB').save(os.path.join(assets_dir, 'adaptive-icon.png'))

# 2. Splash (1242x2436)
splash_img = Image.new('RGB', (1242, 2436), color='#ffffff')
logo_for_splash = create_logo_image((800, 800))
splash_img.paste(logo_for_splash, (221, 818), logo_for_splash)
splash_img.save(os.path.join(assets_dir, 'splash.png'))

# 3. Favicon (48x48)
fav_img = create_logo_image((48, 48))
fav_img.convert('RGB').save(os.path.join(assets_dir, 'favicon.png'))

print("Updated application icons and splash screen with AgroVision Leaf 'A' logo!")
