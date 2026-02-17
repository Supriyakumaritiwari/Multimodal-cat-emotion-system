import os

base_dir = "backend"

folders = [
    "models",
    "utils",
    "routes",
]

files = {
    "main.py": "# FastAPI / Flask entry point\n",
    "requirements.txt": "",
    "utils/image_preprocess.py": "# Image preprocessing utilities\n",
    "utils/audio_preprocess.py": "# Audio preprocessing utilities\n",
    "routes/image_routes.py": "# Image prediction routes\n",
    "routes/audio_routes.py": "# Audio prediction routes\n",
    ".env": ""
}

# Create base backend directory
os.makedirs(base_dir, exist_ok=True)

# Create subfolders
for folder in folders:
    os.makedirs(os.path.join(base_dir, folder), exist_ok=True)

# Create files
for file_path, content in files.items():
    full_path = os.path.join(base_dir, file_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w") as f:
        f.write(content)

print("✅ Backend folder structure created successfully!")
