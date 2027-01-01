# PUWork - Freelance Marketplace

> PUWork revolutionizes the freelancing landscape by combining traditional freelance services with Web3 technology. Unlike conventional platforms, PUWork empowers college students to monetize their skills while offering secure, decentralized cryptocurrency payments. This unique approach eliminates traditional payment barriers, reduces fees, and provides instant global transactions.

## What Makes PUWork Different?

- 🎓 **Student-Focused**: Tailored specifically for college students, making it easier to start their freelancing journey
- 💰 **Crypto-First**: Native cryptocurrency payment integration for instant, global transactions
- 🔒 **Smart Contract Security**: Automated escrow and payment release through smart contracts
- 💼 **Academic Verification**: Special verification system for student profiles
- 🌐 **Web3 Integration**: Modern blockchain technology meets traditional freelancing
- 💸 **Lower Fees**: Significantly reduced transaction fees compared to traditional payment methods

## Project Structure

```
PUWork/
├── client/              # Frontend React application
│   ├── public/          # Static files
│   │   └── media/       # Image assets
│   ├── src/             # Source code
│   │   ├── atoms/       # Recoil atoms
│   │   ├── components/  # React components
│   │   ├── data/        # Static data files
│   │   ├── pages/       # Page components
│   │   ├── reducers/    # State management
│   │   ├── scripts/     # Utility scripts
│   │   ├── utils/       # Helper functions
│   │   ├── App.jsx      # Main App component
│   │   ├── main.jsx     # Entry point
│   │   ├── index.css    # Global styles
│   │   └── app.scss     # SCSS styles
│   ├── index.html       # HTML template
│   ├── vite.config.js   # Vite configuration
│   └── package.json     # Frontend dependencies
│
├── server/              # Backend Node.js application
│   ├── src/             # Source code
│   │   ├── configs/     # Configuration files
│   │   ├── controllers/ # Route controllers
│   │   ├── middlewares/ # Express middlewares
│   │   ├── models/      # Database models
│   │   ├── routes/      # API routes
│   │   ├── utils/       # Helper functions
│   │   └── server.js    # Server entry point
│   ├── uploads/         # File uploads directory
│   └── package.json     # Backend dependencies
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager
- MetaMask wallet (for cryptocurrency payments)

### Installation Steps

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd PUWork
   ```

2. Install Dependencies:
   ```bash
   # Install client dependencies
   cd client
   npm install

   # Install server dependencies
   cd ../server
   npm install
   ```

3. Environment Setup:

   Create `.env` files in both client and server directories:

   **Client (.env):**
   ```
   VITE_API_URL=http://localhost:8800/api
   VITE_UPLOAD_URL=http://localhost:8800/uploads
   VITE_CONTRACT_ADDRESS=your_smart_contract_address
   VITE_NETWORK_ID=your_network_id  # e.g., 1 for Ethereum Mainnet, 5 for Goerli
   ```

   **Server (.env):**
   ```
   PORT=8800
   MONGO_URL=your_mongodb_connection_string
   JWT_KEY=your_jwt_secret_key
   ```

4. Start Development Servers:

   **Start Client:**
   ```bash
   cd client
   npm run dev
   ```
   The client will run on `http://localhost:5173`

   **Start Server:**
   ```bash
   cd server
   npm start
   ```
   The server will run on `http://localhost:8800`

### Dependencies

**Client Dependencies:**
- React 18.x
- Vite 4.x
- SASS
- Axios
- Web3.js
- Ethers.js
- React Router DOM
- Recoil (for state management)

**Server Dependencies:**
- Express 4.x
- MongoDB/Mongoose
- JWT for authentication
- Multer (for file uploads)
- Cors
- Dotenv

### Available Scripts

**Client:**
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

**Server:**
```bash
npm start        # Start server
npm run dev      # Start server with nodemon
```

### Production Deployment

1. Build the client:
   ```bash
   cd client
   npm run build
   ```

2. Set up production environment variables
3. Deploy the server and client to your hosting platform
4. Ensure all environment variables are properly configured in your hosting environment

<h1 align="center">PUWORK</h1>
<p align="center">
<img alt="Logo" width="142px" src="client/public/media/logo2.png"/>
</p>

<h3 align="center">A freelancing website for college students using the toolset from the MERN stack.</h3>

<br />

<h2 align="center">🖥️ Tech Stack</h2>

<h4 align="center">Frontend:</h4>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="reactjs" />
  <img src="https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="javascript" />
  <img src="https://img.shields.io/badge/Rest_API-02303A?style=for-the-badge&logo=react-router&logoColor=white" alt="restAPI" />
  <img src="https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="sass" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="html5" />
</p>

<h4 align="center">Backend:</h4>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="nodejs" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="expressjs" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="mongodb" />

</p>

  </em>
</p>
<br />

## Table of Contents:

1) [Features](#fet)
2) [Getting Started](#install)
3) [Website Link](#projectLink)
4) [Tech-Stack Used](#depend) 
5) [APIs Used](#apis)
6) [Contributors](#contri)

<a name="fet"></a>
## Features

### 🚀 Essential Features

- Registration Form: Sign up quickly and securely.
- Login Form: Access your account with ease.
- Gig Organize Form: Simplified form to help you create and manage your gigs.
- Sliding Menu: Navigate through different sections effortlessly.
- All Categories Displayed: Browse gigs across various categories.
- Detailed View: See comprehensive details of each gig.
- Manage Your Gigs: Easily create, update, or delete your gigs.
- One-to-One Chat: Communicate directly with sellers or buyers.
- Detailed Gig Information: All you need to know about a gig in one place.
- Keyword-Based Search: Find gigs using keywords relevant to your needs.
- Cloudinary Integration: Manage and upload images seamlessly.
- Cryptocurrency Payments: Pay for services using various cryptocurrencies.
- Web3 Wallet Integration: Connect your MetaMask wallet seamlessly.


<br />

<a name="install"></a> 
## Getting Started

This project was built using React, Redux, Sass, HTML, JavaScript, Rest API, Node JS, Express and MongoDB with JWT and Stripe integration. It is an freelance outsourcing web application 

## Website Link

* [PUWork]( )


<a name="depend"></a>
## Tech-Stack Used

* NodeJS(ExpressJS) 
* React JS
* SASS
* Vite-JS Template
* JavaScript
* MongoDB (as Database)

<a name="apis"></a>
## APIs Used

* Web3 Provider (MetaMask)
* Ethereum Network APIs
* Token Price Feeds
* Postman


## Feedback
Feel free to file an issue if you come across any bugs

<!-- UB-MONEY-PLAN-2027 -->
## 25 Money-Making Improvements (2027)

*Tailored to `Final-Year-Capstone-Project-25` from its repository inventory (node, static_html, vite). Static hosting via Freebuff + Cloudflare Pages; payments via Stripe/Lemon Squeezy + Cloudflare Workers.*

1. **Positioning** - Write a single paid-grade positioning line for `Final-Year-Capstone-Project-25` that names the buyer, the exact outcome, and why the JavaScript implementation beats a generic alternative; put it in the README hero and the Freebuff landing page above the fold. **Specific angle:** JavaScript codebase with 163 tracked files (.js (55), .jsx (36), .scss (33)) on `master`.
2. **Offer ladder** - Define a free tier plus a paid Pro tier for `Final-Year-Capstone-Project-25` using its existing 163-file scope: free = core local use, Pro = exports/cloud sync/team seats; document the exact boundary in a pricing table. **Specific angle:** entry/config files already present: README.md, client/.env.example, client/index.html.
3. **Pricing page** - Ship a static `/pricing.html` on Freebuff/Cloudflare with 3 plans (Free, Pro, Team) and annual discount, linked from the `Final-Year-Capstone-Project-25` README and app menu; use real numbers, not 'contact us'. **Specific angle:** npm scripts defined: build, dev, preview.
4. **Payments** - Connect Stripe Checkout or Lemon Squeezy to `Final-Year-Capstone-Project-25` and sell a single `Pro` product + a yearly subscription; keep all payment logic serverless (Cloudflare Worker) so there is no server to maintain. **Specific angle:** dependencies include @fortawesome/fontawesome-svg-core, @fortawesome/free-brands-svg-icons, @fortawesome/free-regular-svg-icons, @fortawesome/free-solid-svg-icons.
5. **License keys** - Add offline-friendly license key validation for `Final-Year-Capstone-Project-25` using signed tokens in a Worker + KV, with a 7-day trial and clear restore-purchase flow by email. **Specific angle:** 26 image asset(s) ready for product shots/OG cards.
6. **Freebuff + Cloudflare** - Deploy the static front end of `Final-Year-Capstone-Project-25` via Freebuff with Cloudflare Pages DNS, enable HTTPS/HTTP3, set `_redirects` for SPA routes, and put the live URL in the GitHub homepage field. **Specific angle:** README exists and can host the offer + install path.
7. **Serverless backend** - Move any stateful feature of `Final-Year-Capstone-Project-25` to Cloudflare Workers + KV/D1/R2 (or Supabase free tier) so sync, history, and uploads work without renting a VPS. **Specific angle:** no GitHub Actions workflow detected yet.
8. **SEO** - Add unique `<title>`, meta description, Open Graph image, canonical URL, `sitemap.xml`, `robots.txt`, and JSON-LD SoftwareApplication schema to `Final-Year-Capstone-Project-25`'s hosted page. **Specific angle:** no dedicated test folder detected yet.
9. **Lead capture** - Place an email waitlist / 'get the Pro update' form on `Final-Year-Capstone-Project-25`'s landing page backed by a Cloudflare Worker + Resend (or Buttondown), and confirm opt-in in the README. **Specific angle:** 31 external URL reference(s) to audit for privacy/telemetry.
10. **Analytics** - Add privacy-first Cloudflare Web Analytics or Plausible to `Final-Year-Capstone-Project-25` (no cookie banner, no GA), and track only 3 events: landing view, signup, checkout start. **Specific angle:** none license, public visibility, ~1.8 KB repo size.
11. **First-60-seconds win** - Build an interactive or one-click demo for `Final-Year-Capstone-Project-25` that shows the core payoff within 60 seconds, reusing existing 26 asset(s)/config instead of a README-only description. **Specific angle:** JavaScript codebase with 163 tracked files (.js (55), .jsx (36), .scss (33)) on `master`.
12. **Visual proof** - Record a 30-45 second silent screen capture of `Final-Year-Capstone-Project-25` in action, convert to WebP/GIF, and embed it in the README and Freebuff hero; add 3 annotated screenshots of the paid feature. **Specific angle:** entry/config files already present: README.md, client/.env.example, client/index.html.
13. **Docs & quickstart** - Add `docs/quickstart.md`, `docs/features.md`, and `docs/faq.md` for `Final-Year-Capstone-Project-25` with copy-paste commands for JavaScript; answer the top 5 pre-purchase objections inside the FAQ. **Specific angle:** npm scripts defined: build, dev, preview.
14. **Trust & legal** - Publish `PRIVACY.md`, `TERMS.md`, and a 14-day refund note for `Final-Year-Capstone-Project-25`; state explicitly what data stays local (important for public repos) and what, if anything, leaves the browser. **Specific angle:** dependencies include @fortawesome/fontawesome-svg-core, @fortawesome/free-brands-svg-icons, @fortawesome/free-regular-svg-icons, @fortawesome/free-solid-svg-icons.
15. **Accessibility** - Audit `Final-Year-Capstone-Project-25` for keyboard navigation, focus rings, contrast, ARIA labels, and reduced-motion support; fix the top 5 issues and claim WCAG 2.1 AA readiness on the landing page. **Specific angle:** 26 image asset(s) ready for product shots/OG cards.
16. **Performance** - Set a budget for `Final-Year-Capstone-Project-25`: <150 KB initial JS/CSS, WebP images, lazy-loaded routes, Cloudflare cache rules; measure with Lighthouse and publish the score in the README. **Specific angle:** README exists and can host the offer + install path.
17. **Reliability** - Add explicit empty/error/offline states to `Final-Year-Capstone-Project-25` (especially around failed third-party requests), plus a 'reset to defaults' action so a bad config never strands a paying user. **Specific angle:** no GitHub Actions workflow detected yet.
18. **Security hygiene** - Audit `Final-Year-Capstone-Project-25` for hardcoded secrets, unsafe external URLs (31 URL reference(s) found), CSP headers on Cloudflare, and `npm audit`/`pip-audit`; add `.env.example` if missing. **Specific angle:** no dedicated test folder detected yet.
19. **CI/CD** - Add `.github/workflows/deploy.yml` for `Final-Year-Capstone-Project-25` that lints/tests on PR and deploys the static build to Freebuff/Cloudflare Pages on push to `master`. **Specific angle:** 31 external URL reference(s) to audit for privacy/telemetry.
20. **Tests** - Add an automated smoke test for the money path of `Final-Year-Capstone-Project-25`: app loads, core action succeeds, pricing/CTA renders, checkout link resolves; gate releases on it. **Specific angle:** none license, public visibility, ~1.8 KB repo size.
21. **Changelog** - Maintain `CHANGELOG.md` for `Final-Year-Capstone-Project-25` with dated 'Pro feature shipped' entries; turn the 0 open issue(s) into public roadmap cards so buyers see momentum. **Specific angle:** JavaScript codebase with 163 tracked files (.js (55), .jsx (36), .scss (33)) on `master`.
22. **Support** - Add GitHub issue templates (bug / feature / billing) and a support email/FAQ link for `Final-Year-Capstone-Project-25`; publish an SLA expectation ('reply within 48h') to justify a paid tier. **Specific angle:** entry/config files already present: README.md, client/.env.example, client/index.html.
23. **Upsell** - Design one high-margin add-on for `Final-Year-Capstone-Project-25`: paid templates, team seats, priority support, or a done-for-you setup call; surface it only after the user's first successful result. **Specific angle:** npm scripts defined: build, dev, preview.
24. **Distribution** - List `Final-Year-Capstone-Project-25` on Product Hunt, GitHub Topics, Indie Hackers, AlternativeTo, and relevant niche directories; write one launch post tied to the Freebuff live URL and the JavaScript stack. **Specific angle:** dependencies include @fortawesome/fontawesome-svg-core, @fortawesome/free-brands-svg-icons, @fortawesome/free-regular-svg-icons, @fortawesome/free-solid-svg-icons.
25. **30-day revenue test** - Run a 30-day experiment for `Final-Year-Capstone-Project-25`: target 100 landing visits, 10 email signups, 3 paid checkouts; publish the numbers in `docs/revenue-log.md` and double down on the highest-converting channel. **Specific angle:** 26 image asset(s) ready for product shots/OG cards.
<!-- /UB-MONEY-PLAN-2027 -->
