# HireBridge App Wireframes

## 🎯 Overview

This document outlines the modern, mobile-first wireframes for the **HireBridge** app — a job application organizer built with React Native. The design focuses on professional aesthetics, smooth animations, and an intuitive user experience for job seekers and developers.

## 📱 Screen Architecture

### 1. Splash Screen (`splash.tsx`)

**Purpose**: Initial app loading experience with brand introduction

**Key Features**:

- **Gradient Background**: Blue gradient (#4F8EF7 to #AEDFF7) for light mode, deep navy (#0D1B2A to #1B263B) for dark mode
- **Animated Logo**: Briefcase icon with glowing ring animation
- **App Name**: "HireBridge" in bold Inter/Poppins font
- **Loading Animation**: Simple dots animation at bottom
- **Auto Navigation**: Transitions to welcome screen after 2.5 seconds

**Design Elements**:

- Clean gradient background with smooth transitions
- Pulsing glow effect around logo
- Professional typography with proper spacing
- Minimal loading indicator
- Smooth entrance animations

### 2. Welcome Screen (`welcome.tsx`)

**Purpose**: First-time user experience with app introduction

**Key Features**:

- **Gradient Background**: Sky blue to indigo blue gradient
- **Logo Design**: Briefcase with paper plane overlay
- **Welcome Message**: Large title and descriptive subtitle
- **Authentication Buttons**: Login and Sign Up options
- **Terms Footer**: Links to Terms of Service and Privacy Policy
- **Animations**: Floating logo and fade-in elements

**Design Elements**:

- Professional gradient background
- Centered logo with floating animation
- Clean typography with proper hierarchy
- Rounded buttons with shadows
- Smooth transitions and animations

### 3. Authentication Screens (`auth/login.tsx`, `auth/signup.tsx`)

**Purpose**: User authentication with clean, professional design

**Key Features**:

- **Login Screen**: Email, password, forgot password link
- **Signup Screen**: Full name, email, password, confirm password
- **Form Validation**: Input validation and error handling
- **Loading States**: Animated loading indicators
- **Navigation**: Seamless flow between login and signup
- **Keyboard Handling**: Proper keyboard avoidance

**Design Elements**:

- Clean form layout with rounded inputs
- Professional color scheme with shadows
- Smooth animations and transitions
- Touch-friendly button interactions
- Consistent spacing and typography

### 4. Dashboard Tab (`index.tsx`)

**Purpose**: Overview and quick insights into job search progress

**Key Features**:

- **Welcome Banner**: Personalized greeting with user avatar
- **Summary Cards**: Quick stats (Applications Sent, Interviews, Offers)
- **Recent Jobs**: Horizontal scroll with status badges
- **Progress Chart**: Bar chart showing application funnel
- **Animations**: Fade-in and slide-up animations on load

**Design Elements**:

- Neumorphic cards with soft shadows
- Professional color scheme with status indicators
- Responsive layout with proper spacing
- Smooth transitions between states

### 5. Tracker Tab (`tracker.tsx`)

**Purpose**: Kanban-style job management with drag-and-drop functionality

**Key Features**:

- **Kanban Board**: Four columns (Applied, Interviewing, Offer, Rejected)
- **Job Cards**: Compact cards with job details and status
- **Floating Action Button**: Quick add job functionality
- **Status Indicators**: Color-coded status badges
- **Pull-to-refresh**: Smooth refresh animations

**Design Elements**:

- Horizontal scrolling columns
- Card-based layout with shadows
- Status-specific color coding
- Interactive elements with haptic feedback

### 6. Notes Tab (`notes.tsx`)

**Purpose**: Job-specific note-taking and organization

**Key Features**:

- **Note Cards**: List of jobs with note previews
- **Search Functionality**: Filter notes by content
- **Note Editor**: Full-screen modal with rich text support
- **Tagging System**: Categorize notes (Company Culture, Salary, etc.)
- **Quick Actions**: Edit, share, and organize notes

**Design Elements**:

- Clean list layout with search bar
- Modal-based editing interface
- Tag system with color coding
- Smooth transitions and animations

### 7. Insights Tab (`insights.tsx`)

**Purpose**: Analytics and progress tracking

**Key Features**:

- **Weekly Chart**: Bar chart showing application trends
- **Timeline Chart**: Application funnel visualization
- **Pie Chart**: Success rate breakdown
- **Filter Options**: Date range and status filters
- **Share Functionality**: Export insights

**Design Elements**:

- Professional chart styling
- Interactive data visualization
- Filter buttons with active states
- Smooth chart animations

### 8. Profile Tab (`profile.tsx`)

**Purpose**: User settings and account management

**Key Features**:

- **Profile Header**: User info with avatar and stats
- **Dark Mode Toggle**: Theme switching functionality
- **Notification Settings**: Granular notification controls
- **Data Management**: Export and cache controls
- **Account Actions**: Profile editing and logout

**Design Elements**:

- Clean settings layout
- Toggle switches with custom styling
- Organized sections with icons
- Professional profile presentation

## 🎨 Design System

### Color Palette

```
Primary: #3D5AFE (Indigo Blue)
Secondary: #64B5F6 (Sky Blue)
Accent: #FFD54F (Golden Yellow)
Background: #F4F6FC (Off-White)
Text: #1A1A1A (Dark Grey)

Status Colors:
- Success (Offers): #4CAF50
- Info (Interviews): #2196F3
- Warning (Applied): #FF9800
- Error (Rejected): #F44336
```

### Dark Mode Support

```
Background: #121212
Cards: #1E1E1E
Text: #FFFFFF
Accent: Soft Blue/Cyan variants
```

### Typography

- **Primary Font**: Inter, Poppins, or SF Pro Display
- **Corner Radius**: 16px to 24px (rounded)
- **Card Shadows**: Very soft neumorphic shadows
- **Animations**: Framer-motion style transitions

## 🧩 Navigation

### Bottom Tab Navigator

1. **Dashboard** 🏠 - Overview and insights
2. **Tracker** 📋 - Job management
3. **Notes** 📝 - Note-taking
4. **Insights** 📊 - Analytics
5. **Profile** ⚙️ - Settings

### Animation Guidelines

- **Tab Transitions**: Soft scale/pulse effects
- **Screen Transitions**: Slide and fade animations
- **Button Interactions**: Ripple and scale effects
- **Loading States**: Smooth progress indicators

## 🔧 Components

### Reusable Components

#### 1. EmptyState (`components/EmptyState.tsx`)

**Features**:

- Reusable empty state component
- Friendly illustrations and messages
- Customizable action buttons
- Consistent styling across app sections
- Support for different empty state types

#### 2. AddJobModal (`components/AddJobModal.tsx`)

**Features**:

- Slide-up modal with form fields
- Job title, company, link, deadline inputs
- Status selection with visual feedback
- File upload for resume/cover letter
- Notes field with multiline support
- Loading animation on submit

#### 3. NotificationOverlay (`components/NotificationOverlay.tsx`)

**Features**:

- Push notification UI mock
- Bounce animation from top
- Auto-dismiss after 4 seconds
- Multiple notification types (info, success, warning, error)
- Touch interaction support

### Animation Patterns

- **Fade-in**: `opacity: 0 → 1` with easing
- **Slide-up**: `translateY: 50 → 0` with spring
- **Scale**: `scale: 0.8 → 1` with bounce
- **Bounce**: Spring animations for emphasis

## 📊 Data Visualization

### Chart Types

1. **Bar Charts**: Weekly application counts
2. **Progress Bars**: Application funnel stages
3. **Pie Charts**: Success rate breakdown
4. **Timeline Charts**: Application journey

### Interactive Elements

- **Filter Buttons**: Date range and status filters
- **Chart Interactions**: Tap to view details
- **Data Export**: Share insights functionality

## 🎯 User Experience

### Key UX Principles

1. **Mobile-First**: Optimized for touch interactions
2. **Progressive Disclosure**: Information revealed as needed
3. **Consistent Navigation**: Predictable tab structure
4. **Visual Feedback**: Clear status indicators
5. **Accessibility**: High contrast and readable text

### Performance Considerations

- **Lazy Loading**: Components load as needed
- **Smooth Animations**: 60fps transitions
- **Optimized Images**: Proper sizing and compression
- **Efficient Rendering**: Minimal re-renders

## 🚀 Implementation Notes

### Technical Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router with bottom tabs
- **Animations**: React Native Animated API
- **Icons**: SF Symbols via IconSymbol component
- **Styling**: StyleSheet with dynamic theming

### State Management

- **Local State**: useState for component state
- **Theme Management**: useColorScheme hook
- **Form Handling**: Controlled components
- **Modal States**: Boolean flags for visibility

### Future Enhancements

1. **Real-time Sync**: Cloud data synchronization
2. **Push Notifications**: Interview reminders
3. **Data Export**: PDF/CSV export functionality
4. **Advanced Analytics**: Machine learning insights
5. **Collaboration**: Share job boards with team

## 📱 Responsive Design

### Screen Adaptations

- **iPhone SE**: Compact layout with smaller cards
- **iPhone 12/13**: Standard layout
- **iPhone 12/13 Pro Max**: Enhanced spacing
- **Android**: Material Design adaptations

### Accessibility Features

- **VoiceOver Support**: Proper accessibility labels
- **High Contrast**: Dark mode support
- **Large Text**: Dynamic type scaling
- **Touch Targets**: Minimum 44pt touch areas

## 🎨 Design Tokens

### Spacing System

```css
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
xxl: 48px
```

### Border Radius

```css
sm: 8px
md: 12px
lg: 16px
xl: 20px
xxl: 24px
```

### Shadows

```css
light: rgba(0, 0, 0, 0.1)
medium: rgba(0, 0, 0, 0.15)
heavy: rgba(0, 0, 0, 0.2)
```

This comprehensive wireframe system provides a solid foundation for building a professional, user-friendly job application organizer that appeals to modern job seekers and developers.
