# VideoSDK Room Switching Demo

This project is a simple React application that demonstrates **room switching** using **VideoSDK.live**.

The demo shows how a participant can:
- Join one room
- Leave the current room
- Switch to another room
- Reconnect media streams cleanly

---
## 🔧 Tech Stack

- React.js
- VideoSDK.live (Web SDK)
- JavaScript
- CSS

---

## 🚀 Features

- Join Room A
- Switch to Room B
- Display current room status
- Local video and audio preview
- Clean room lifecycle handling
- Media Relay section (UI demo only)
---

## 🧠 Demo Flow

1. Click **Join Room A**
   - User joins Room A
   - Local video/audio starts
   - Current room status updates

2. Click **Switch to Room B**
   - User leaves Room A
   - User joins Room B
   - Media reconnects
   - Room status updates
   
# Description

VideoSDK Room Switching Demo
This is a React application built using VideoSDK to demonstrate room switching in two different ways:
Normal Room Switching
Room Switching using Media Relay
Project Setup Steps

Clone the repository:
git clone https://github.com/AnkitaM24/VideoSDK-Room-Switching.git
Go inside the project folder:
cd videosdk-demo
Install dependencies:
npm install
Create a .env file and add your VideoSDK API key:
REACT_APP_VIDEOSDK_TOKEN=your_token_here
Start the project:
npm start
The app will run on http://localhost:3000.

Room Switching Implementation
Normal Room Switching
The user leaves the current room completely.
Audio and video streams are stopped.

A new meeting room is joined with a new connection.

This causes a small delay during switching.

Media Relay Room Switching

Media Relay allows reusing the same audio and video tracks.

The user switches rooms without restarting the camera or microphone.

This provides a smoother and faster room switching experience.

Useful for real-time applications where continuity is important.

📡 Media Relay Usage Explained

Media Relay helps in sharing existing media streams when switching rooms.
Instead of stopping and restarting media:

The same media tracks are relayed to the new room.

Reduces delay and improves user experience.

Camera and microphone stay active during room switching.

⚠️ Limitations & Challenges

Media Relay setup is slightly more complex than normal switching.

Requires careful handling of media tracks.

Normal switching is simpler but less smooth.

Media Relay switching is smoother but needs proper cleanup to avoid memory issues.

📌 Differences Between Normal & Media Relay Switching
Feature	Normal Switching	Media Relay Switching
Camera restart	Yes	No
Switching delay	More	Less
Implementation	Simple	Moderate
User experience	Basic	Smooth

# End
