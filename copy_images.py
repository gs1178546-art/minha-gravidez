import shutil
import glob
import os

source_dir = r"C:\Users\gs117\.gemini\antigravity\brain\bdd7c8d1-f819-436d-8929-10f3ca6bb994"
dest_dir = r"c:\Users\gs117\.antigravity\projeto gravides izabelly\assets"

files = [
    ("baby_week_04*.png", "baby_week_04.png"),
    ("baby_week_08*.png", "baby_week_08.png"),
    ("baby_week_16*.png", "baby_week_16.png"),
    ("baby_week_24*.png", "baby_week_24.png"),
    ("baby_week_32*.png", "baby_week_32.png"),
    ("baby_week_38*.png", "baby_week_38.png"),
]

for pattern, new_name in files:
    matches = glob.glob(os.path.join(source_dir, pattern))
    if matches:
        # Take the first match
        src_file = matches[0]
        dst_file = os.path.join(dest_dir, new_name)
        shutil.copy2(src_file, dst_file)
        print(f"Copied {src_file} to {dst_file}")
    else:
        print(f"Pattern {pattern} not found in {source_dir}")
