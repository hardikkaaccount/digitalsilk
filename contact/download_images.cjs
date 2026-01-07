const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// Configuration
const htmlFile = 'index.html';
const outputDir = 'downloaded_assets';

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Read HTML content
const htmlContent = fs.readFileSync(htmlFile, 'utf8');

// Regex to find image URLs
// extracting from src, srcset, data-src, content (for meta tags)
// looking for http/https urls ending in image extensions
// Improved regex to capture urls inside srcset (comma separated) and url()
const urlRegex = /(https?:\/\/[^"'\s\),]+(?:\.(?:png|jpg|jpeg|gif|svg|webp|ico)))/gi;
const matches = htmlContent.match(urlRegex) || [];

// Manual list from browser scraping
const manualUrls = [
    "https://www.digitalsilk.com/wp-content/themes/digitalsilk/assets/_dist/images/award_Awwwadrs.svg",
    "https://www.digitalsilk.com/wp-content/themes/digitalsilk/assets/_dist/images/award_Horizon.svg",
    "https://www.digitalsilk.com/wp-content/themes/digitalsilk/assets/_dist/images/award_IMA.png",
    "https://www.digitalsilk.com/wp-content/themes/digitalsilk/assets/_dist/images/award_Marcom-Awards.png",
    "https://www.digitalsilk.com/wp-content/themes/digitalsilk/assets/_dist/images/gradient-bg-sm.png",
    "https://www.digitalsilk.com/wp-content/themes/digitalsilk/assets/_dist/images/gradient-bg.png",
    "https://www.digitalsilk.com/wp-content/themes/digitalsilk/assets/_dist/images/menu-logo-m.svg",
    "https://www.digitalsilk.com/wp-content/themes/digitalsilk/assets/_dist/images/menu-logo.webp",
    "https://www.digitalsilk.com/wp-content/uploads/2022/10/ds-logo.svg"
];

// Filter unique URLs
const uniqueUrls = [...new Set([...matches, ...manualUrls])];

console.log(`Found ${uniqueUrls.length} unique image URLs.`);

const downloadFile = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        const protocol = url.startsWith('https') ? https : http;
        
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        };

        const request = protocol.get(url, options, (response) => {
            if (response.statusCode !== 200) {
                file.close();
                fs.unlink(dest, () => {}); // Delete failed file
                reject(new Error(`Failed to download ${url}: Status Code ${response.statusCode}`));
                return;
            }

            response.pipe(file);

            file.on('finish', () => {
                file.close();
                resolve();
            });

            file.on('error', (err) => {
                fs.unlink(dest, () => {}); // Delete failed file
                reject(err);
            });
        });
        
        request.on('error', (err) => {
             fs.unlink(dest, () => {});
             reject(err);
        });
    });
};

const processDownloads = async () => {
    let successCount = 0;
    let failCount = 0;

    for (const url of uniqueUrls) {
        const filename = path.basename(new URL(url).pathname);
        // Handle query parameters or odd filenames if needed, but basename is usually safe for simple assets
        const cleanFilename = filename.split('?')[0]; 
        const dest = path.join(outputDir, cleanFilename);

        // Avoid overwriting if exists (optional, but good for speed)
        if (fs.existsSync(dest)) {
            // console.log(`Skipping existing: ${cleanFilename}`);
            successCount++; // Count as success
            continue;
        }

        try {
            console.log(`Downloading: ${url} ...`);
            await downloadFile(url, dest);
            console.log(`Saved to: ${dest}`);
            successCount++;
        } catch (error) {
            console.error(`Error downloading ${url}:`, error.message);
            failCount++;
        }
    }

    console.log('\nDownload Summary:');
    console.log(`Success: ${successCount}`);
    console.log(`Failed: ${failCount}`);
};

processDownloads();
