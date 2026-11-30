import os

dataset_dir = r'C:\Users\12rub\Desktop\dataset\archive\PlantVillage'
target_classes = [
    'Pepper__bell___Bacterial_spot',
    'Pepper__bell___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Tomato_Bacterial_spot',
    'Tomato_Early_blight',
    'Tomato_Late_blight',
    'Tomato_Leaf_Mold',
    'Tomato_Septoria_leaf_spot',
    'Tomato_Spider_mites_Two_spotted_spider_mite',
    'Tomato__Target_Spot',
    'Tomato__Tomato_YellowLeaf__Curl_Virus',
    'Tomato__Tomato_mosaic_virus',
    'Tomato_healthy'
]

total = 0
if os.path.exists(dataset_dir):
    print("--- DATASET IMAGE COUNTS PER CLASS ---")
    for c in target_classes:
        path = os.path.join(dataset_dir, c)
        if os.path.exists(path):
            files = [f for f in os.listdir(path) if os.path.isfile(os.path.join(path, f))]
            cnt = len(files)
            total += cnt
            print(f"{c}: {cnt}")
        else:
            print(f"{c}: NOT FOUND")
    print(f"\nGRAND TOTAL IMAGES: {total}")
else:
    print("Dataset directory not found at archive path:", dataset_dir)
