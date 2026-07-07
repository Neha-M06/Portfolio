# Neha M - 3D Developer Portfolio

This is a premium, interactive **3D Developer Portfolio** built using **React**, **Three.js (React Three Fiber & Drei)**, **Tailwind CSS v4**, and **Framer Motion**.

---

## 🗺️ Roadmap & Features

### 🏠 1. Home / Hero
* **Photo**: Showcases your profile picture (`/images/photo.jpeg`) in a glassmorphic frame with glowing border animations.
* **Animated Introduction**: Smooth slide-in animations on load.
* **Typing Effect**: Displays a looping animation cycles through: *Computer Science Engineer*, *MERN Stack Developer*, *Flutter Mobile Developer*, and *AI & ML Enthusiast*.
* **Resume Download**: Interactive button with a download action pointing directly to your resume (`/resume.pdf`).
* **Social Connections**: Floating icon links linking to your GitHub, LinkedIn, and Email.
* **3D Interactive Workspace**: A procedurally generated 3D laptop workspace built using Three.js meshes. Users can drag and rotate it in 360 degrees.

### 👤 2. About Me
* **Biography**: A comprehensive write-up of your background at JSS Science and Technology University, your goals, and your communication/leadership abilities.
* **Contact Stats**: A responsive card detailing your location, email, phone number, and CGPA (8.66).
* **Soft Skills**: Vertical progress indicators illustrating key strengths (Leadership, Quick Learner, Analytical & Problem-Solving, Collaboration).
* **Languages**: Grid cards displaying languages spoken (English, Kannada, Tamil, Hindi) with fluency descriptions.

### ⚡ 3. Skills (Interactive 3D Cards)
* **3D Mouse Parallax**: Each skill card tracks the pointer coordinates to tilt stereoscopically in 3D perspective up to 25 degrees.
* **Featured Tech Stack**:
  * Java
  * C Language
  * HTML5 & CSS3
  * JavaScript
  * MySQL & MongoDB
  * Git & GitHub
  * Flutter & Firebase

### 💻 4. Projects Showcase
* **Visual Cards**: Rendered with customized tech graphics.
* **Project Profiles**:
  * **MERN E-Commerce Platform**: Features authorization, product management grids, order checkout flow, and admin panels.
  * **Real-Time Number Plate Detection**: Built in Python using OpenCV and Tesseract-OCR to detect and translate plates.
  * **Go Lorry – Fleet Management System**: Flutter-based mobile app integrated with Firebase database systems and Google Maps API.
* **Links**: Direct access links to GitHub repositories and Live Demos.

### 📅 5. Education & Leadership Timelines
* **Education Journey**: Vertical tracking showing high school (SSLC: 93.6%), pre-university college (PUC: 93.5%), and university (BE CSE: CGPA 8.66).
* **Leadership Roles**: Documenting your 3-year tenure as Class Representative and student liaison between students and faculty.

### 📧 6. Contact Section
* **Holographic Earth Globe**: Rotates continuously and reacts to drag events.
* **Functional Contact Form**: Built with EmailJS support and triggers interactive **confetti fireworks** on successful email delivery.

---

## 🛠️ Technology Stack
* **Build System**: Vite 8
* **Framework**: React 19 (JavaScript)
* **3D Canvas**: Three.js, `@react-three/fiber`, `@react-three/drei`
* **Animations**: `framer-motion`
* **Styling**: Tailwind CSS v4, custom glassmorphism layers
* **Integrations**: `@emailjs/browser`, `canvas-confetti`, `react-icons`

---

## 🚀 Running the Project

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📧 EmailJS Setup
To receive messages in your inbox:
1. Copy your Service ID, Template ID, and Public Key from your [EmailJS dashboard](https://www.emailjs.com/).
2. Open `src/sections/Contact.jsx`.
3. Locate lines 28–30 and replace the placeholders:
   ```javascript
   const SERVICE_ID = 'YOUR_ACTUAL_SERVICE_ID';
   const TEMPLATE_ID = 'YOUR_ACTUAL_TEMPLATE_ID';
   const PUBLIC_KEY = 'YOUR_ACTUAL_PUBLIC_KEY';
   ```
