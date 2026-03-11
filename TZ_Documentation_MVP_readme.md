1. General information
Project
Sentra Retail OS is a mobile application for theft prevention and store management
Platform
Android (React Native)
Target Audience
• • Owners/managers of retail stores
• • Security personnel
• • Sales floor consultants
Interface language
Russian (basic), English (optional)

2. Branding and design system
2.1 The color palette

Name HEX Usage
Primary #7C3AED Buttons, Accents, Icons
Primary Dark #5B21B6 Pressed states, gradients
Secondary #1E1B4B Headings, texts
Background #FFFFFF Main Background
Surface #F8F8FC Cards, input fields
Success (GREEN) #10B981 GREEN risk, successful actions
Warning (YELLOW) #F59E0B YELLOW risk, warnings
Orange #F97316 ORANGE risk, requires attention
Danger (RED) #EF4444 RED risk, critical alerts
Text Primary #1E1B4B Main Text
Text Secondary #6B7280 Secondary text, captions

2.2 Typography

Element Font Size Weight
H1 (screen headers) Inter 28px Bold (700)
H2 (Section headers) Inter 20px SemiBold (600)
H3 (Card headers)	Inter	16px	SemiBold (600)
Body	Inter	14px	Regular (400)
Caption	Inter	12px	Regular (400)
Button	Inter	14px	Medium (500)

2.3 Components

The Radius Shadow component
There are no 16px 0 2px 8px rgba cards(0,0,0,0.08)
12px buttons
There is no 12px input field
Badges 8px no
Bottom Sheet	24px (top)	0 -4px 20px rgba(0,0,0,0.1)

2.4 Icons
• • Style: Lucide Icons or Phosphor Icons
• • Size: 24px (standard), 20px (in cards), 28px (in tab bar)
• • Stroke width: 1.5px

3. Navigation structure
Bottom Navigation Bar with 5 elements:
• • 🏠 Home — main dashboard
• • 🚨 Alerts — alert feed
• • Scanner — FAB in the center, raised above the rest
• • 📦 Inventory — products and expiration dates
• • 👁️ Monitor — monitoring of zones

Tab states:
• • Active tab: Primary color (#7C3AED) + signature
• • Inactive: Grey (#9CA3AF)

4. Description of screens
4.1 Splash Screen
Purpose: Branding at app launch

Elements:
• • Background: Gradient #7C3AED → #5B21B6
• • The Sentra logo is in the center of the screen
• • Animation: smooth appearance (fade in + scale 0.8 → 1.0)
• • Duration: 2 seconds

Note: Take the logo from the app/src/desing/

4.2 Home folder (Home)
Purpose: A quick overview of the store's status for today
4.2.1 Header
• • On the left: "Hello, [Name]" + current date (caption style)
• • On the right: bell icon with badge (number of unread alerts)
4.2.2 Store Status Card
• • Large card that covers the entire width of the screen
• • Store name: "Shop on Abaya"
• • Status: Green badge "Online" or red "Offline"
• • "System is working properly" / "Check connection"
4.2.3 Stats Row (3 cards in a row)
• • Card 1: 🚨 [number] — Alerts today
• • Card 2: ⏳ [number] — In processing
• • Card 3: ✅ [number] — Solved
4.2.4 Risk Distribution
• • Horizontal progress bar with 4 segments
• • Colors: GREEN / YELLOW / ORANGE / RED
• • Under the bar: legend with numbers
4.2.5 Recent Activity 
• • Header: "Last events" 
• • A list of 5 recent developments (mixed styles) 
• • Each item: icon type + description + time ("5 min ago") 
• • Button down: "Show all →" 
4.2.6 Quick Actions (mesh 2x2) 
• • Scan goods 📷
• • Check deadlines *
• * Store Zones
* * • Report for the day 📊

4.3 Alerts
Purpose: Suspicious activity notification feed
4.3.1 Header
• • Heading: "Alerts"
• • On the right: filter icon
4.3.2 Filter Tabs (horizontal scroll)
• • [ All (15) ] — total number
• • [ 🟡 Yellow (8) ] — warnings
• • [ 🟠 Orange (5) ] — requires attention
• • [ 🔴 Red (2) ] — critical

Tab styles:
• • Active: Primary fill, white text
• • Inactive: border, gray text
4.3.3 Alert Card
Each card contains:
• • Risk badge (color) — top left
• • Confidence % — top right ("94% confidence")
• • Event title ("Suspicious activity")
• • Zone + Time ("📍 Electronics · 🕐 5 minutes ago")
• • Status: New / Under review / Resolved / False

Actions:
• • Tap → opens the Detail Screen
• • Swipe left → "Reject"
• • Swipe right → "Solved"
4.3.4 FAB (for demo)
• • The "+" button to simulate a new alert
• • Needed to demonstrate to clients
 
4.4 Alert Detail
Goal: Complete information about the incident
4.4.1 Header
• • "← Back"
• • Header: "Alert details"
4.4.2 Risk Badge (large)
• • In the center, a large badge with a risk level
• • Example: a large orange circle with "ORANGE" inside
4.4.3 Camera Preview
• • Placeholder image (16:9 gray rectangle)
• • Camera icon in the center
• • "Camera 3 — Electronics"
4.4.4 Info Cards (2x2 grid)
• • 🕐 Time — "14:32"
• • 📍 Zone — "Electronics"
• • 📊 Confidence — "94%"
• • ⏱️ Time in the zone - —3:42"
4.4.5 Timeline
Vertical timeline:
• • 🟢 14:30 — A man entered the zone
• • 🟡 14:32 — Exceeded the time spent (>2 minutes)
• • 🟠 14:33 — Suspicious behavior
• • 🚨 14:33 — Alert sent
4.4.6 Action Buttons (sticky at the bottom)
• • "False" — outlined, gray
• • "Solved" — filled, green (#10B981)
• • "Escalation" — filled, red (#EF4444)

4.5 Scanner (Scanner)
Purpose: Scanning product barcodes
4.5.1 Camera View (fullscreen)
• • Full-screen camera preview
• • Edge darkening (vignette effect)
• • Scan frame in the center
4.5.2 Scan Frame
• • White corners of the frame (not the full frame)
• • Animation: the scan line moves up and down
• • Caption under the frame: "Point the camera at the barcode"
4.5.3 Bottom Controls
• • "Flashlight" (toggle)
• • "Gallery" (photo selection)
• • "Close" (×)
4.5.4 Result Bottom Sheet
Exits from the bottom after a successful scan:
• • Drag handle (━━━) from the top
• • Product image + name + Volume
• • Barcode: number
• • Price: in tenge
• • In stock: quantity
• • Warning block with expiration date (if <7 days)
• • "Add to list" / "Close"

4.6 Inventory (Warehouse/Expiration dates)
Purpose: Tracking expiration dates and availability of goods
4.6.1 Header
• • Heading: "Products"
• • Search bar
• • Filter icon
4.6.2 Filter Tabs
•	• [ Everything ]
• • [ Urgent ] — <3 days
• • [ 🟡 Coming soon ] — 3-7 days
• • [ 🟢 Normal ] — >7 days
•	• [ ⚫ Overdue ]
4.6.3 Summary Cards (horizontal scroll)
• • 🔴 [date] — <3 days
• • 🟡 [date] — 3-7 days
• • 🟢 [number] — >7 days
• • ⚫ [date] — Overdue
4.6.4 Product Card
• • Product image (square)
• • Name + description
• • Badge with expiration date color
• • 📅 Left: X days
• • 📦 In stock: X pcs

Badge color coding:
• • 🔴 Red: < 3 days
• • 🟡 Yellow: 3-7 days
• • 🟢 Green: > 7 days
• • ⚫ Grey/Black: overdue
4.6.5 Sort Options (bottom sheet)
• • By expiration date (urgent first)
• • By name (A-Z)
• • By quantity (few → many)
• • By category

4.7 Monitor (Zone Monitoring)
Purpose: Store map and loitering tracking
4.7.1 Header
• • Title: "Monitoring"
• • Badge: "X active alerts"
4.7.2 Store Map (simplified diagram)
3x2 grid of zones:
• • ENTRANCE — ELECTRONICS — TICKET OFFICE
• • GROCERIES — PHARMACY — WAREHOUSE

Interactive elements:
• • The zones are clickable
• • People icons (👤) show activity
• • ⚠️ - zone with loitering alert
• • 🔒 — closed area (warehouse)
• • Tap on area → shows details
4.7.3 Active Alerts Section
Active loitering card:
• • ⚠️ Zone: [name]
• • Time spent: X:XX ⏱️ (timer)
* • •Call a consultant" (Primary color)

When the button is pressed:
• • "Notify consultant?" (confirmation dialog)
• • "Consultant notified" (success toast)
4.7.4 Zone Detail Bottom Sheet
When tapping on a zone:
• • 📍 Zone name
• • 👥 Currently in the zone: X people
• • ⏱️ Average. time: X:XX
• • 🚨 Alerts today: X
• • History for today (list of events)

4.8 Settings (Settings)
Purpose: Basic application settings
4.8.1 Profile Section
• • Avatar (round)
• • Username
• • Position
• • Store Name
4.8.2 Settings List
• • 🔔 Notifications — Toggle
• • 🔊 Sound of alerts — Toggle
• • 🌙 Dark Theme — Toggle
• • 🌐 Language — Selector (RU/EN)
• • 📱 About the app — Navigation
• • Exit — Button (red text)

5. UI
5.1 Loading States
• • Skeleton screens for all lists
• • Shimmer effect (light gray → white gradient)
• • Use for: Alert list, Product list, Activity feed
5.2 Empty States
• • Centered illustration + text
• • "No alerts" with a checkmark icon
• • Primary action button (if applicable)
5.3 Error States
• • Red card with ⚠️ icon
* • Short error text
* • •Repeat"
5.4 Pull-to-Refresh
• • On all lists
• • Spinner in Sentra purple (#7C3AED)

6. Animations and micro-interactions

The Animation element
Splash logo	Fade in + scale (0.8 → 1.0)
Cards	Subtle lift on press
Tabs	Smooth indicator slide
Bottom sheet	Spring animation
Risk badges	Pulse animation for RED
Scanner line	Continuous up-down scan
Refresh	Bounce + rotate
Success actions	Checkmark with confetti (subtle)
 
7. Deliverables
The designer is expected to:

• • Figma file with all screens
• • UI Kit — components, colors, icons
• • Prototype — a clickable prototype of the main flows
• • Assets — exported icons (SVG), illustrations

8. Screen priority

Screen Priority Why
1 Splash + Home First Impression
2 Alerts + Alert Detail Core function for SAT
3	Scanner + Result "Wow" feature for demo
4 Inventory Practical use
5 Monitor is a unique feature
6 Settings Can be minimal


— End of the document —