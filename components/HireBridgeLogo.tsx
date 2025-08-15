import React from "react";
import { StyleSheet, View } from "react-native";
import { SvgXml } from "react-native-svg";

interface HireBridgeLogoProps {
  variant?: "full" | "icon" | "text" | "dark";
  size?: number;
  style?: any;
}

const logoVariants = {
  full: `<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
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
    
    <circle cx="100" cy="100" r="90" fill="url(#primaryGradient)" opacity="0.1"/>
    
    <path d="M 30 120 Q 50 100 70 120 Q 90 140 110 120 Q 130 100 150 120 Q 170 140 190 120" 
          stroke="url(#primaryGradient)" 
          stroke-width="8" 
          fill="none" 
          stroke-linecap="round"/>
    
    <rect x="65" y="120" width="6" height="40" fill="url(#primaryGradient)" rx="3"/>
    <rect x="125" y="120" width="6" height="40" fill="url(#primaryGradient)" rx="3"/>
    
    <rect x="85" y="80" width="30" height="20" fill="url(#secondaryGradient)" rx="3"/>
    <rect x="90" y="75" width="20" height="8" fill="url(#secondaryGradient)" rx="2"/>
    
    <line x1="70" y1="120" x2="85" y2="100" stroke="url(#primaryGradient)" stroke-width="3" opacity="0.6"/>
    <line x1="130" y1="120" x2="115" y2="100" stroke="url(#primaryGradient)" stroke-width="3" opacity="0.6"/>
    
    <g transform="translate(40, 60)">
      <path d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z" fill="url(#secondaryGradient)"/>
    </g>
    <g transform="translate(160, 60)">
      <path d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z" fill="url(#secondaryGradient)"/>
    </g>
    
    <text x="100" y="180" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#3D5AFE">
      HireBridge
    </text>
  </svg>`,

  icon: `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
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
  </svg>`,

  text: `<svg width="300" height="60" viewBox="0 0 300 60" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#3D5AFE;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#64B5F6;stop-opacity:1" />
      </linearGradient>
      <linearGradient id="secondaryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#FFD54F;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#FFB74D;stop-opacity:1" />
      </linearGradient>
    </defs>
    
    <rect x="10" y="15" width="20" height="12" fill="url(#secondaryGradient)" rx="2"/>
    <rect x="12" y="12" width="16" height="5" fill="url(#secondaryGradient)" rx="1"/>
    
    <path d="M 35 30 Q 45 25 55 30 Q 65 35 75 30" 
          stroke="url(#primaryGradient)" 
          stroke-width="3" 
          fill="none" 
          stroke-linecap="round"/>
    
    <text x="90" y="35" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="url(#primaryGradient)">
      Hire
    </text>
    
    <text x="140" y="35" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="url(#secondaryGradient)">
      Bridge
    </text>
    
    <g transform="translate(220, 20)">
      <path d="M 0 -6 L 1.5 -1.5 L 6 0 L 1.5 1.5 L 0 6 L -1.5 1.5 L -6 0 L -1.5 -1.5 Z" fill="url(#secondaryGradient)"/>
    </g>
  </svg>`,

  dark: `<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#64B5F6;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#81C784;stop-opacity:1" />
      </linearGradient>
      <linearGradient id="secondaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#FFB74D;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#FFD54F;stop-opacity:1" />
      </linearGradient>
    </defs>
    
    <circle cx="100" cy="100" r="90" fill="url(#primaryGradient)" opacity="0.15"/>
    
    <path d="M 30 120 Q 50 100 70 120 Q 90 140 110 120 Q 130 100 150 120 Q 170 140 190 120" 
          stroke="url(#primaryGradient)" 
          stroke-width="8" 
          fill="none" 
          stroke-linecap="round"/>
    
    <rect x="65" y="120" width="6" height="40" fill="url(#primaryGradient)" rx="3"/>
    <rect x="125" y="120" width="6" height="40" fill="url(#primaryGradient)" rx="3"/>
    
    <rect x="85" y="80" width="30" height="20" fill="url(#secondaryGradient)" rx="3"/>
    <rect x="90" y="75" width="20" height="8" fill="url(#secondaryGradient)" rx="2"/>
    
    <line x1="70" y1="120" x2="85" y2="100" stroke="url(#primaryGradient)" stroke-width="3" opacity="0.7"/>
    <line x1="130" y1="120" x2="115" y2="100" stroke="url(#primaryGradient)" stroke-width="3" opacity="0.7"/>
    
    <g transform="translate(40, 60)">
      <path d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z" fill="url(#secondaryGradient)"/>
    </g>
    <g transform="translate(160, 60)">
      <path d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z" fill="url(#secondaryGradient)"/>
    </g>
    
    <text x="100" y="180" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF">
      HireBridge
    </text>
  </svg>`,
};

export default function HireBridgeLogo({
  variant = "full",
  size = 200,
  style,
}: HireBridgeLogoProps) {
  const svgXml = logoVariants[variant];

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <SvgXml xml={svgXml} width="100%" height="100%" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
