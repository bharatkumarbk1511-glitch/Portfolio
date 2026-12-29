# Bharat Kumar — Personal Developer Portfolio

A modern, editorial developer portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript**—designed for Data Science, Machine Learning, and Software Development internship applications.

## Project Structure

```text
portfolio/
├── index.html                        # Semantic HTML5 markup
├── style.css                         # Editorial styling, animations & responsive queries
├── script.js                         # Navigation, scrollspy, reveal, 3D tilt & copy email
├── assets/
│   ├── profile-placeholder.svg       # Replace with your actual portrait photo
│   ├── project-paisawaisa.svg        # PaisaWaisa project preview visual
│   ├── project-github-explorer.svg   # GitHub Developer Explorer preview visual
│   └── project-ml-upcoming.svg       # Upcoming ML project visual
└── README.md                         # Setup, GitHub upload & deployment guide
```

## Adding Your Profile Photo

1. Save your portrait photograph inside the `assets/` folder (for example, `assets/profile.jpg` or `assets/profile.webp`).
2. Open `index.html` and update the hero `<img>` tag `src`:
   ```html
   <img
     src="assets/profile.jpg"
     alt="Portrait of Bharat Kumar"
     class="portrait-img"
     width="480"
     height="560"
     fetchpriority="high"
   />
   ```

## Local Setup

Because this project uses pure HTML, CSS, and Vanilla JavaScript with no build step:

1. Clone or open the `portfolio` folder.
2. Start a local static server from the project directory:
   ```bash
   python3 -m http.server 8080
   ```
3. Open [http://localhost:8080](http://localhost:8080) in your browser.

## Upload to GitHub

1. Create a new repository on GitHub (for example, `portfolio` or `bharatkumar-portfolio`).
2. In your terminal, navigate to the project folder and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: personal developer portfolio"
   git branch -M main
   git remote add origin https://github.com/bharatkumarbk1511-glitch/YOUR_REPO_NAME.git
   git push -u origin main
   ```

## Deployment

### Option 1: GitHub Pages
1. Push your code to GitHub (see steps above).
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then click **Save**.
5. Your site will be live at `https://bharatkumarbk1511-glitch.github.io/YOUR_REPO_NAME/` within a couple of minutes.

### Option 2: Vercel
1. Go to [vercel.com](https://vercel.com/) and sign in with your GitHub account.
2. Click **Add New → Project** and import your portfolio repository.
3. Leave the **Framework Preset** as **Other** (no build command or output directory needed for static HTML/CSS/JS).
4. Click **Deploy**—Vercel will build and host your portfolio with automatic HTTPS and preview URLs on every push.
# Portfolio
