# NADIN S — Futuristic Interactive Portfolio

An ultra-premium, interactive 3D personal portfolio built for **NADIN S**, a **Computer Science and Business Systems Engineering Student**.

## Profile & Social Links
- **GitHub**: [github.com/Nadin-S-08](https://github.com/Nadin-S-08)
- **LinkedIn**: [linkedin.com/in/nadin-s-8058003a4](https://www.linkedin.com/in/nadin-s-8058003a4/)
- **Gmail**: `nadinsaravanan@gmail.com`

## Tech Stack
- **HTML5 & CSS3** (Custom properties, 3D transforms, glassmorphism, responsive grids)
- **Vanilla JavaScript (ES6+)**
- **Three.js** (Floating metallic 3D geometry + interactive particle starfield + mouse parallax)
- **GSAP + ScrollTrigger** (Cinematic hero reveal, scroll-driven timeline & card choreography)
- **GitHub REST API** (Live public repository fetching for `@Nadin-S-08`)
- **EmailJS** (Secure client-side Gmail contact delivery)
- **Lucide Icons** & **Google Fonts** (`Syne`, `Space Grotesk`, `JetBrains Mono`)

## Key Features
1. **Real Profile Photo Slot (`assets/images/nadin-profile.png`)**:
   - Displays your uploaded portrait in the **Hero**, **3D Profile Card**, and **About** sections inside animated neon cyan/violet frames.
   - Until `assets/images/nadin-profile.png` is uploaded, an explicit placeholder badge is shown (no stock photos or generated faces).
2. **Interactive Skill Modals**:
   - Click or tap any of the 8 skill cards (`C Programming`, `HTML`, `CSS`, `JavaScript`, `Python`, `Excel`, `Data Analytics`, `Git & GitHub`) to open an animated modal with description, real-world applications, key concepts, beginner-friendly examples, practical usage, and software development impact.
3. **Live GitHub Projects (`@Nadin-S-08`)**:
   - Dynamically fetches public repositories from `https://api.github.com/users/Nadin-S-08/repos`.
   - Displays real repository name, description, language, stars, forks, README preview, and optional Live Demo link (no fake projects).
4. **Secure Gmail Contact Integration (`nadinsaravanan@gmail.com`)**:
   - Validates Full Name, Email Address, Subject, and Message, prevents duplicate submissions, and never fakes email delivery.

## Adding Your Profile Photo
1. Save your real portrait image as:
   ```text
   assets/images/nadin-profile.png
   ```
2. Reload the page—your photo will automatically appear in the Hero, Profile Card, and About sections.

## Configuring EmailJS for Gmail Delivery
1. Create a free account at [EmailJS](https://www.emailjs.com/) and connect your Gmail (`nadinsaravanan@gmail.com`) as an **Email Service**.
2. Create an **Email Template** using these variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{reply_to}}`
   - `{{subject}}`
   - `{{message}}`
3. Open `js/config.js` and fill in your **Public Key**, **Service ID**, and **Template ID** under `emailjs`:
   ```js
   emailjs: {
     publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
     serviceId: "YOUR_EMAILJS_SERVICE_ID",
     templateId: "YOUR_EMAILJS_TEMPLATE_ID"
   }
   ```
   *(Never put your Gmail password or private API keys in frontend files.)*

## Running Locally
```bash
node server.js
# or any static server (e.g. python -m http.server 8080)
```
Then open `http://127.0.0.1:8080`.

## Deploying to GitHub & Vercel
1. Push this repository to GitHub (e.g. `https://github.com/Nadin-S-08/nadin-portfolio`).
2. Log in to [Vercel](https://vercel.com/) with your GitHub account.
3. Click **Add New... > Project**, import your GitHub repository, keep **Framework Preset** as **Other** (static HTML/CSS/JS, no build command needed), and click **Deploy**.
