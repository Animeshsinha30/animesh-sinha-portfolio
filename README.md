## Animesh Sinha – Personal Portfolio

A modern, responsive portfolio website for **Animesh Sinha**, built with **HTML**, **Tailwind CSS (CDN)**, and **vanilla JavaScript**.  
Designed for fast loading, accessibility, and easy deployment on **Vercel** with GitHub integration.

---

### 1. Tech Stack

- **HTML5** – semantic structure
- **Tailwind CSS (CDN)** – utility‑first styling, mobile‑first layout
- **JavaScript (no frameworks)** – navigation, dark mode, animations
- **Vercel** – hosting and automatic deployments from GitHub

---

### 2. Project Structure

- `index.html` – main page markup and SEO meta tags
- `src/js/main.js` – interactive behavior (nav, dark mode, animations, contact helper)
- `assets/`
  - `profile.jpg` (you add this)
  - `Animesh_Sinha_Resume.pdf` (you add this)
- `favicon.svg` – simple brand icon for the tab
- `vercel.json` – configuration for Vercel static deployment

> Create the `assets` folder yourself if it does not exist yet.

---

### 3. Getting Started Locally

**Prerequisites**

- Any modern browser
- Git (optional, recommended)

**Run locally**

1. Navigate to the project directory:
   - `cd /Users/animeshsinha/Desktop/portfolio`
2. (Optional but recommended) Serve using a local static server so relative paths work perfectly:
   - Using Python:
     - `python3 -m http.server 4173`
     - Open `http://localhost:4173` in your browser.
   - Or use any other static server (VS Code Live Server, `npx serve`, etc.).

> You can also open `index.html` directly in the browser, but a local server better matches production behavior.

---

### 4. Assets Setup

Place your assets in an `assets` folder at the project root:

- `assets/profile.jpg` – your circular profile image used in the hero card.
- `assets/Animesh_Sinha_Resume.pdf` – the resume downloaded via the **Download Resume** button.

You can change filenames and paths in `index.html` if needed.

---

### 5. Features

- **Sticky Navbar** with smooth scrolling and active section highlighting
- **Hero Section** with large circular profile area and clear call‑to‑actions
- **About, Skills, Experience, Projects, Contact** sections based on your resume
- **Dark Mode Toggle** with preference stored in `localStorage`
- **Scroll‑based Animations** using `IntersectionObserver`
- **Mobile‑first Design** with responsive layout for phones, tablets, and desktops
- **Lightweight Contact Form** that opens the default email client with a pre‑filled message

---

### 6. Accessibility & SEO

- Uses semantic HTML (`header`, `main`, `section`, `nav`, `footer`, `aria-labels`)
- Focus styles and skip‑to‑content link included
- High‑contrast color palette and scalable font sizes
- SEO meta tags: description, keywords, author, and basic Open Graph tags

---

### 7. GitHub Setup

1. Initialize a Git repository (if not already):
   - `git init`
2. Add all files:
   - `git add .`
3. Commit:
   - `git commit -m "Initial commit: Animesh portfolio"`
4. Create a GitHub repository (via GitHub UI) – e.g. `animesh-portfolio`.
5. Connect local repo to GitHub:
   - `git remote add origin git@github.com:Animeshsinha30/animesh-portfolio.git`
6. Push:
   - `git branch -M main`
   - `git push -u origin main`

After this, your code is live on GitHub and ready for Vercel.

---

### 8. Vercel Deployment

**One‑time setup**

1. Go to `https://vercel.com` and sign in with GitHub.
2. Click **“New Project”** → **“Import Git Repository”**.
3. Select your `animesh-portfolio` repository.
4. Vercel will auto-detect a static project.
   - **Framework Preset**: `Other`
   - **Build & Output Settings**:
     - Build Command: _leave empty_
     - Output Directory: `.` (root)
5. Click **Deploy**.

Vercel will build and deploy, then give you a production URL like  
`https://animesh-portfolio.vercel.app`.

**Automatic deployments on push**

Once connected:

- Every push to the `main` branch will trigger a new deployment automatically.
- Feature branches on GitHub also receive their own **Preview Deployments**.

No additional configuration is needed for auto-deploy; the repo → Vercel link takes care of it.

---

### 9. Customization Tips

- Update meta tags in `index.html` for final URL, description, and social preview.
- Swap colors or fonts by editing the Tailwind configuration snippet at the top of `index.html`.
- Add more projects, experiences, or skills by duplicating the existing cards/blocks.
- If you buy a custom domain, connect it in Vercel and point it to this project.

---

### 10. Production Checklist

- [ ] Replace `assets/profile.jpg` with your real profile photo.
- [ ] Replace `assets/Animesh_Sinha_Resume.pdf` with your latest resume.
- [ ] Verify all social links (GitHub, LinkedIn, email) are correct.
- [ ] Test on mobile, tablet, and desktop.
- [ ] Push to GitHub → confirm automatic Vercel deployment succeeds.

Your portfolio is now ready to share with recruiters, hackathon organizers, and collaborators.


