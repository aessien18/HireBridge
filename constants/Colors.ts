/**
 * HireBridge App Color Scheme
 * Professional color palette for job application organizer
 */

const primaryColor = '#3D5AFE'; // Indigo Blue
const secondaryColor = '#64B5F6'; // Sky Blue
const accentColor = '#FFD54F'; // Golden Yellow
const backgroundLight = '#F4F6FC'; // Off-White
const textDark = '#1A1A1A'; // Dark Grey
const backgroundDark = '#121212'; // Dark Background
const cardDark = '#1E1E1E'; // Dark Cards

export const Colors = {
  light: {
    text: textDark,
    background: backgroundLight,
    tint: primaryColor,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: primaryColor,
    primary: primaryColor,
    secondary: secondaryColor,
    accent: accentColor,
    card: '#FFFFFF',
    success: '#4CAF50', // Green for Offers
    info: '#2196F3', // Blue for Interviews
    warning: '#FF9800', // Orange for Applied
    error: '#F44336', // Red for Rejected
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  dark: {
    text: '#FFFFFF',
    background: backgroundDark,
    tint: secondaryColor,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: secondaryColor,
    primary: secondaryColor,
    secondary: '#81C784', // Soft Green
    accent: '#FFB74D', // Soft Orange
    card: cardDark,
    success: '#66BB6A', // Soft Green
    info: '#42A5F5', // Soft Blue
    warning: '#FFB74D', // Soft Orange
    error: '#EF5350', // Soft Red
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
};
