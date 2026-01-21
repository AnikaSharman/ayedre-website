from PIL import Image
import sys

def remove_background(input_path, output_path):
    try:
        img = Image.open(input_path)
        img = img.convert("RGBA")
        datas = img.getdata()

        newData = []
        for item in datas:
            # Change all white (also shades of whites)
            # to transparent
            if item[0] > 240 and item[1] > 240 and item[2] > 240:
                newData.append((255, 255, 255, 0))
            else:
                newData.append(item)

        img.putdata(newData)
        img.save(output_path, "PNG")
        print(f"Successfully processed logo to {output_path}")
    except Exception as e:
        print(f"Error processing image: {e}")

if __name__ == "__main__":
    input_file = "/Users/anikasharman/.gemini/antigravity/brain/42afaa13-f87d-45e6-9772-f1c110b9cc08/uploaded_image_1768488580560.png"
    output_file = "/Users/anikasharman/.gemini/antigravity/scratch/ayedre-website/public/logo.png"
    remove_background(input_file, output_file)
