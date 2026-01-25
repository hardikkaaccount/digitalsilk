
import os
import shutil

source_logo = r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\home\assets\logo-below-hero.png"

target_dirs = [
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\about",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\branding-agency",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\contact",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\custom-software",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\custom-web-design",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\digital-marketing",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\ecommerce",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\ppc",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\request-a-quote",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\seo",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\social"
]

if os.path.exists(source_logo):
    for d in target_dirs:
        assets_dir = os.path.join(d, 'assets')
        if not os.path.exists(assets_dir):
            try:
                os.makedirs(assets_dir)
                print(f"Created {assets_dir}")
            except OSError as e:
                print(f"Error creating {assets_dir}: {e}")
                continue
        
        target_path = os.path.join(assets_dir, 'logo-below-hero.png')
        try:
            shutil.copy2(source_logo, target_path)
            print(f"Copied logo to {target_path}")
        except Exception as e:
             print(f"Error copying to {target_path}: {e}")

else:
    print(f"Source logo not found: {source_logo}")
