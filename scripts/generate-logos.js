const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const { Buffer } = require("buffer");

// Polyfill __dirname if not available (e.g., in ES modules)
const __dirname =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(require.main.filename);

// SVG content for the icon version
const iconSvg = `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3D5AFE;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#64B5F6;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="secondaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FFD54F;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFB74D;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <circle cx="60" cy="60" r="55" fill="url(#primaryGradient)" opacity="0.1"/>
  
  <path d="M 20 70 Q 30 60 40 70 Q 50 80 60 70 Q 70 60 80 70 Q 90 80 100 70" 
        stroke="url(#primaryGradient)" 
        stroke-width="5" 
        fill="none" 
        stroke-linecap="round"/>
  
  <rect x="38" y="70" width="4" height="25" fill="url(#primaryGradient)" rx="2"/>
  <rect x="74" y="70" width="4" height="25" fill="url(#primaryGradient)" rx="2"/>
  
  <rect x="50" y="45" width="20" height="12" fill="url(#secondaryGradient)" rx="2"/>
  <rect x="54" y="42" width="12" height="5" fill="url(#secondaryGradient)" rx="1"/>
  
  <line x1="40" y1="70" x2="50" y2="57" stroke="url(#primaryGradient)" stroke-width="2" opacity="0.6"/>
  <line x1="80" y1="70" x2="70" y2="57" stroke="url(#primaryGradient)" stroke-width="2" opacity="0.6"/>
  
  <g transform="translate(25, 35)">
    <path d="M 0 -5 L 1 -1 L 5 0 L 1 1 L 0 5 L -1 1 L -5 0 L -1 -1 Z" fill="url(#secondaryGradient)"/>
  </g>
  <g transform="translate(95, 35)">
    <path d="M 0 -5 L 1 -1 L 5 0 L 1 1 L 0 5 L -1 1 L -5 0 L -1 -1 Z" fill="url(#secondaryGradient)"/>
  </g>
</svg>`;

// SVG content for the adaptive icon
const adaptiveIconSvg = `<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3D5AFE;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#64B5F6;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="secondaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FFD54F;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFB74D;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <circle cx="512" cy="512" r="480" fill="url(#primaryGradient)" opacity="0.1"/>
  
  <path d="M 170 597 Q 256 512 341 597 Q 427 683 512 597 Q 597 512 683 597 Q 768 683 854 597" 
        stroke="url(#primaryGradient)" 
        stroke-width="40" 
        fill="none" 
        stroke-linecap="round"/>
  
  <rect x="325" y="597" width="32" height="200" fill="url(#primaryGradient)" rx="16"/>
  <rect x="667" y="597" width="32" height="200" fill="url(#primaryGradient)" rx="16"/>
  
  <rect x="427" y="384" width="170" height="102" fill="url(#secondaryGradient)" rx="16"/>
  <rect x="461" y="342" width="102" height="42" fill="url(#secondaryGradient)" rx="8"/>
  
  <line x1="341" y1="597" x2="427" y2="465" stroke="url(#primaryGradient)" stroke-width="16" opacity="0.6"/>
  <line x1="683" y1="597" x2="597" y2="465" stroke="url(#primaryGradient)" stroke-width="16" opacity="0.6"/>
  
  <g transform="translate(213, 298)">
    <path d="M 0 -42 L 10 -8 L 42 0 L 10 8 L 0 42 L -10 8 L -42 0 L -10 -8 Z" fill="url(#secondaryGradient)"/>
  </g>
  <g transform="translate(811, 298)">
    <path d="M 0 -42 L 10 -8 L 42 0 L 10 8 L 0 42 L -10 8 L -42 0 L -10 -8 Z" fill="url(#secondaryGradient)"/>
  </g>
</svg>`;

// SVG content for the favicon
const faviconSvg = `<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3D5AFE;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#64B5F6;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="secondaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FFD54F;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFB74D;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <circle cx="16" cy="16" r="14" fill="url(#primaryGradient)" opacity="0.1"/>
  
  <path d="M 5 19 Q 8 16 11 19 Q 14 22 16 19 Q 19 16 22 19 Q 25 22 27 19" 
        stroke="url(#primaryGradient)" 
        stroke-width="1.5" 
        fill="none" 
        stroke-linecap="round"/>
  
  <rect x="10" y="19" width="1" height="6" fill="url(#primaryGradient)" rx="0.5"/>
  <rect x="21" y="19" width="1" height="6" fill="url(#primaryGradient)" rx="0.5"/>
  
  <rect x="13" y="12" width="5" height="3" fill="url(#secondaryGradient)" rx="0.5"/>
  <rect x="14" y="11" width="3" height="1" fill="url(#secondaryGradient)" rx="0.25"/>
  
  <line x1="11" y1="19" x2="13" y2="15" stroke="url(#primaryGradient)" stroke-width="0.5" opacity="0.6"/>
  <line x1="22" y1="19" x2="20" y2="15" stroke="url(#primaryGradient)" stroke-width="0.5" opacity="0.6"/>
  
  <g transform="translate(7, 9)">
    <path d="M 0 -2.5 L 0.6 -0.5 L 2.5 0 L 0.6 0.5 L 0 2.5 L -0.6 0.5 L -2.5 0 L -0.6 -0.5 Z" fill="url(#secondaryGradient)"/>
  </g>
  <g transform="translate(25, 9)">
    <path d="M 0 -2.5 L 0.6 -0.5 L 2.5 0 L 0.6 0.5 L 0 2.5 L -0.6 0.5 L -2.5 0 L -0.6 -0.5 Z" fill="url(#secondaryGradient)"/>
  </g>
</svg>`;

async function generateLogos() {
  const assetsDir = path.join(__dirname, "../assets/images");

  try {
    // Generate icon.png (1024x1024)
    await sharp(Buffer.from(iconSvg))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, "icon.png"));

    console.log("✅ Generated icon.png");

    // Generate adaptive-icon.png (1024x1024)
    await sharp(Buffer.from(adaptiveIconSvg))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, "adaptive-icon.png"));

    console.log("✅ Generated adaptive-icon.png");

    // Generate favicon.png (32x32)
    await sharp(Buffer.from(faviconSvg))
      .resize(32, 32)
      .png()
      .toFile(path.join(assetsDir, "favicon.png"));

    console.log("✅ Generated favicon.png");

    // Generate splash-icon.png (200x200)
    await sharp(Buffer.from(iconSvg))
      .resize(200, 200)
      .png()
      .toFile(path.join(assetsDir, "splash-icon.png"));

    console.log("✅ Generated splash-icon.png");

    console.log("🎉 All logos generated successfully!");
  } catch (error) {
    console.error("❌ Error generating logos:", error);
  }
}

generateLogos();
