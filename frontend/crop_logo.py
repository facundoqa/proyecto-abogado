from PIL import Image

def trim_logo():
    in_path = r"c:\Users\faqqu\Desktop\Proyecto Abogado!\frontend\public\logo.png"
    img = Image.open(in_path)
    
    # get bounding box of non-zero alpha
    # if the image has an alpha channel
    if img.mode in ('RGBA', 'LA') or (img.mode == 'P' and 'transparency' in img.info):
        alpha = img.convert('RGBA').split()[-1]
        bbox = alpha.getbbox()
        if bbox:
            img = img.crop(bbox)
            img.save(in_path)
            print("Logo cropped and saved.", bbox)
        else:
            print("No bounding box found.")
    else:
        print("Image doesn't have an alpha channel or is not transparent.")

if __name__ == "__main__":
    trim_logo()
