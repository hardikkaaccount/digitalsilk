
import os

target_files = [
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

header_content = """<header class="site-header" role="banner" data-sticky="sticky">

		<div class="site-header__main">

			<div class="site-header__row container-fluid">
				<div class="site-header__col -left">
																<a href="#" class="site-header__logo" aria-label="company logo that leads to home page">
							<img src="assets/logo.png" alt="RNSINONE PRIVATE LIMITED" width="233" height="31" class="logo-img">
						</a>
									</div>

				<div class="site-header__col -right">

																<a href="#" class="c-btn -primary-v1 -opacity -desktop">
							<span>Get A Proposal</span>
						</a>
						
					

					<button type="button" class="nav-main__btn js-toggleNav" name="Menu" aria-expanded="false"> <!-- burger navigation icon -->
						<span class="a11y-text">Menu</span>
						<div class="burger-icon">
							<span class="burger-line"></span>
							<span class="burger-line"></span>
							<span class="burger-line"></span>
						</div>
						<div class="nav-cross"></div>
					</button>
				</div>
			</div>
		</div>
	</header>
<div class="nav-main__wrap">
	<!-- <img src="assets/placeholder.png" loading=lazy alt="menu-bg" class="menu-bg"> -->


	<div class="menu-logo-wrapper">
		<img src="assets/placeholder.png" alt="menu-logo" class="menu-logo" fetchpriority="high">

		<img src="assets/placeholder.png" alt="menu-logo" class="menu-logo-m" fetchpriority="high">
	</div>

	<div class="nav-main">
		<ul id="menu-header" class="nav-main__links">
			<!-- Home -->
			<li id="nav-menu-item-1" class="menu-col-1 menu-item-even menu-item-depth-0 menu-item menu-item-type-custom menu-item-object-custom">
				<a href="#" class="menu-link main-menu-link">
					<span class="menu-item-title"><span>H</span><span>o</span><span>m</span><span>e</span></span>
					<span class="menu-item-title double"><span>H</span><span>o</span><span>m</span><span>e</span></span>
				</a>
			</li>
			
			<!-- About Us -->
			<li id="nav-menu-item-2" class="menu-col-2 menu-item-even menu-item-depth-0 menu-item menu-item-type-post_type menu-item-object-page">
				<a href="#" class="menu-link main-menu-link">
					<span class="menu-item-title"><span>A</span><span>b</span><span>o</span><span>u</span><span>t</span><span class="space"> </span><span>U</span><span>s</span></span>
					<span class="menu-item-title double"><span>A</span><span>b</span><span>o</span><span>u</span><span>t</span><span class="space"> </span><span>U</span><span>s</span></span>
					<span class="menu-item-description">Vision & Mission</span>
				</a>
			</li>
			
			<!-- Product: RNS MARCON -->
			<li id="nav-menu-item-3" class="menu-col-3 menu-item-even menu-item-depth-0 menu-item menu-item-type-post_type menu-item-object-page">
				<a href="#" class="menu-link main-menu-link">
					<span class="menu-item-title"><span>P</span><span>r</span><span>o</span><span>d</span><span>u</span><span>c</span><span>t</span><span>:</span><span class="space"> </span><span>R</span><span>N</span><span>S</span><span class="space"> </span><span>M</span><span>A</span><span>R</span><span>C</span><span>O</span><span>N</span></span>
					<span class="menu-item-title double"><span>P</span><span>r</span><span>o</span><span>d</span><span>u</span><span>c</span><span>t</span><span>:</span><span class="space"> </span><span>R</span><span>N</span><span>S</span><span class="space"> </span><span>M</span><span>A</span><span>R</span><span>C</span><span>O</span><span>N</span></span>
					<span class="menu-item-description">AI Engine Powering Growth</span>
				</a>
			</li>
			
			<!-- Services with Dropdown -->
			<li id="nav-menu-item-4" class="menu-col-4 menu-item-even menu-item-depth-0 js-menu-dropdown-toggle menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children">
				<a class="menu-link main-menu-link">
					<span class="menu-item-title"><span>S</span><span>e</span><span>r</span><span>v</span><span>i</span><span>c</span><span>e</span><span>s</span></span>
					<span class="menu-item-title double"><span>S</span><span>e</span><span>r</span><span>v</span><span>i</span><span>c</span><span>e</span><span>s</span></span>
				</a>
				<button class="sub-menu-toggle js-dropdown-toggle">
					<span class="c-btn__ico"><svg class="icon" aria-hidden="true" role="img"><use xlink:href="#lib-icon-arrow3"></use></svg></span>
				</button>
				<div class="dropdown-menu-holder js-dropdown-menu-holder">
					<ul class="sub-menu">
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 main-sub-item menu-item menu-item-type-custom menu-item-object-custom">
							<div class="menu-link sub-menu-link" style="color: #00e5cc; font-size: 2.4rem; text-transform: uppercase; pointer-events: none;"><span class="menu-item-title">Digital Marketing & Performance</span></div>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">Meta Advertising (VORTEX, AI MATRIX)</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">Social Media Management (VIZORA, PULSE)</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">SEO (HYPERAIM, DATASPHERE)</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">PPC & Paid Advertising</span></a>
						</li>
                        <li></li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 main-sub-item menu-item menu-item-type-custom menu-item-object-custom">
							<div class="menu-link sub-menu-link" style="color: #00e5cc; font-size: 2.4rem; text-transform: uppercase; pointer-events: none;"><span class="menu-item-title">Web Design & Custom Development</span></div>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">Custom Web Design</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">UX/UI Design</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">eCommerce Development</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">AI Agents & Custom Software</span></a>
						</li>
                        <li></li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 main-sub-item menu-item menu-item-type-custom menu-item-object-custom">
							<div class="menu-link sub-menu-link" style="color: #00e5cc; font-size: 2.4rem; text-transform: uppercase; pointer-events: none;"><span class="menu-item-title">Branding & Influencer/UGC</span></div>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">Brand Strategy</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">Logo Design & Identity</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">Influencer Marketing</span></a>
						</li>
						<li class="menu-col-2 menu-item-odd menu-item-depth-1 menu-item menu-item-type-custom menu-item-object-custom">
							<a href="#" class="menu-link sub-menu-link"><span class="menu-item-title">UGC Content Strategy</span></a>
						</li>
					</ul>
				</div>
			</li>
			
			<!-- Technology -->
			<li id="nav-menu-item-5" class="menu-col-5 menu-item-even menu-item-depth-0 menu-item menu-item-type-post_type menu-item-object-page">
				<a href="#" class="menu-link main-menu-link">
					<span class="menu-item-title"><span>T</span><span>e</span><span>c</span><span>h</span><span>n</span><span>o</span><span>l</span><span>o</span><span>g</span><span>y</span></span>
					<span class="menu-item-title double"><span>T</span><span>e</span><span>c</span><span>h</span><span>n</span><span>o</span><span>l</span><span>o</span><span>g</span><span>y</span></span>
					<span class="menu-item-description">The Nithin Ram Stack</span>
				</a>
			</li>
			
			<!-- Industries -->
			<li id="nav-menu-item-6" class="menu-col-6 menu-item-even menu-item-depth-0 menu-item menu-item-type-post_type menu-item-object-page">
				<a href="#" class="menu-link main-menu-link">
					<span class="menu-item-title"><span>I</span><span>n</span><span>d</span><span>u</span><span>s</span><span>t</span><span>r</span><span>i</span><span>e</span><span>s</span></span>
					<span class="menu-item-title double"><span>I</span><span>n</span><span>d</span><span>u</span><span>s</span><span>t</span><span>r</span><span>i</span><span>e</span><span>s</span></span>
					<span class="menu-item-description">Automotive, IT, Education, Beauty, Food & More</span>
				</a>
			</li>
			
			<!-- The Neural Blog -->
			<li id="nav-menu-item-7" class="menu-col-7 menu-item-even menu-item-depth-0 menu-item menu-item-type-post_type menu-item-object-page">
				<a href="#" class="menu-link main-menu-link">
					<span class="menu-item-title"><span>T</span><span>h</span><span>e</span><span class="space"> </span><span>N</span><span>e</span><span>u</span><span>r</span><span>a</span><span>l</span><span class="space"> </span><span>B</span><span>l</span><span>o</span><span>g</span></span>
					<span class="menu-item-title double"><span>T</span><span>h</span><span>e</span><span class="space"> </span><span>N</span><span>e</span><span>u</span><span>r</span><span>a</span><span>l</span><span class="space"> </span><span>B</span><span>l</span><span>o</span><span>g</span></span>
					<span class="menu-item-description">Insights & Digital Trends</span>
				</a>
			</li>
		</ul>
		<div class="btn-bar">
<a class="c-btn -glow -negative" href="#"><span>GET A PROPOSAL</span> <span class="c-btn__ico"><svg class="icon icon-btn-arrow " aria-hidden="true" role="img"><use xlink:href="#lib-icon-arrow3"></use></svg></span></a>
</div>	</div>
</div>"""

css_to_add = """
/* Hide Home menu item on mobile screens */
@media (max-width: 699px) {
  #nav-menu-item-1 {
    display: none !important;
  }
}

/* Remove background images from menu and use solid dark purple (all screen sizes) */
.nav-main__wrap {
  background-image: none !important;
  background-color: #1a0a2e !important;
}

.nav-main__wrap:before,
.nav-main__wrap:after {
  display: none !important;
}
"""

def process_file(file_path):
    print(f"Processing {file_path}")
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        start_index = -1
        end_index = -1
        
        for i, line in enumerate(lines):
            if '<header class="site-header"' in line:
                start_index = i
            if '<!-- <div class="menu-outside"> -->' in line:
                end_index = i
                break
        
        if start_index != -1 and end_index != -1:
            print(f"Found header at {start_index} and end at {end_index}")
            new_lines = lines[:start_index] + [header_content + "\n"] + lines[end_index:]
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.writelines(new_lines)
            print(f"Updated HTML: {file_path}")
            
            # Now update CSS
            css_path = os.path.join(os.path.dirname(file_path), 'css', 'style.css')
            if os.path.exists(css_path):
                with open(css_path, 'r', encoding='utf-8') as f:
                    css_content = f.read()
                
                if ".nav-main__wrap:before," not in css_content: # Simple check to avoid double add
                    with open(css_path, 'a', encoding='utf-8') as f:
                        f.write(css_to_add)
                    print(f"Updated CSS: {css_path}")
                else:
                    print(f"CSS already present in: {css_path}")
            else:
                 print(f"CSS file not found: {css_path}")

        else:
            print(f"Could not find start/end markers in {file_path}")
            
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

for file in target_files:
    process_file(file)

