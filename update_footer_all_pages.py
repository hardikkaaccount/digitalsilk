
import os

source_file = r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\home\index.html"
target_files = [
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\home\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\about\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\branding-agency\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\contact\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\custom-software\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\custom-web-design\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\digital-marketing\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\ecommerce\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\ppc\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\request-a-quote\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\seo\index.html",
    r"c:\Users\hardi\Downloads\digitalsilkclone\digitalsilkclone\site-mirror\puppeteer_dump\site-mirror\RNSINONE\social\index.html"
]

footer_css = """
/* RNSINONE Footer Styles */
.menu-footer-container ul.menu li a {
    transition: all 0.3s ease;
    position: relative;
    padding-left: 0;
    display: inline-block;
}
.menu-footer-container ul.menu li a:hover {
    color: #00e5cc !important; /* Cyan accent */
    padding-left: 10px;
    opacity: 1 !important;
}
.widgettitle {
    position: relative;
    padding-bottom: 10px;
    display: inline-block;
}
.widgettitle:after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 40px;
    height: 3px;
    background: linear-gradient(90deg, #00e5cc, #9536E5); /* Gradient accent */
    border-radius: 2px;
}
.footer-services {
    border-bottom: 1px solid rgba(255,255,255,0.1);
    padding-bottom: 40px;
}
"""

def get_footer_content(path):
    with open(path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    start_idx = -1
    end_idx = -1
    # Look for <footer id="site-footer"
    for i, line in enumerate(lines):
        if '<footer' in line and 'id="site-footer"' in line:
            start_idx = i
            break
            
    if start_idx == -1:
        print(f"Error: Could not find footer start in {path}")
        return None
        
    # Find matching closing tag. 
    for i in range(start_idx, len(lines)):
        if '</footer>' in lines[i]:
            end_idx = i
            break 
            
    if end_idx == -1:
        print(f"Error: Could not find footer end in {path}")
        return None
        
    return lines[start_idx:end_idx+1]

footer_lines = get_footer_content(source_file)
if footer_lines:
    print(f"Extracted {len(footer_lines)} lines for footer.")
    
    for target in target_files:
        print(f"Processing {target}...")
        # 1. Update HTML
        try:
            with open(target, 'r', encoding='utf-8') as f:
                lines = f.readlines()
            
            start_idx = -1
            end_idx = -1
            for i, line in enumerate(lines):
                if '<footer' in line and 'id="site-footer"' in line:
                    start_idx = i
                    break
            
            if start_idx != -1:
                # Find closing tag
                for i in range(start_idx, len(lines)):
                    if '</footer>' in lines[i]:
                        end_idx = i
                        break
                
                if end_idx != -1:
                    new_content = lines[:start_idx] + footer_lines + lines[end_idx+1:]
                    with open(target, 'w', encoding='utf-8') as f:
                        f.writelines(new_content)
                    print(f"  [HTML] Updated footer")
                else:
                    print(f"  [HTML] Skipping: Could not find closing </footer>")
            else:
                print(f"  [HTML] Skipping: Could not find opening <footer id='site-footer'>")
        except Exception as e:
            print(f"  [HTML] Error: {e}")

        # 2. Update CSS
        try:
            css_path = os.path.join(os.path.dirname(target), 'css', 'style.css')
            if os.path.exists(css_path):
                with open(css_path, 'r', encoding='utf-8') as f:
                    curr_css = f.read()
                if "/* RNSINONE Footer Styles */" not in curr_css:
                    with open(css_path, 'a', encoding='utf-8') as f:
                        f.write(footer_css)
                    print(f"  [CSS]  Appended styles to {css_path}")
                else:
                    print(f"  [CSS]  Styles already present")
            else:
                print(f"  [CSS]  File not found: {css_path}")
        except Exception as e:
            print(f"  [CSS]  Error: {e}")

else:
    print("Aborting: Could not extract footer from source.")
