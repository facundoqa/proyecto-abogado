from PIL import Image

def process():
    in_path = r"C:\Users\faqqu\.gemini\antigravity\brain\ac7f95cc-e9bc-47ee-98a7-3efd90111c20\media__1772825096589.png"
    out_path = r"c:\Users\faqqu\Desktop\Proyecto Abogado!\frontend\public\conference_room.png"
    img = Image.open(in_path)
    
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")
        
    w, h = img.size
    # Crop the bottom 6% to remove the AI watermark
    crop_h = int(h * 0.06)
    box = (0, 0, w, h - crop_h)
    cropped = img.crop(box)
    
    # Save optimized
    cropped.save(out_path, "PNG", optimize=True)

if __name__ == "__main__":
    process()
