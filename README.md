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
├── client/                 # Frontend React application
│   ├── public/            # Static files
│   │   └── media/        # Image assets
│   ├── src/              # Source code
│   │   ├── atoms/        # Recoil atoms
│   │   ├── components/   # React components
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
├── server/                # Backend Node.js application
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

### 🚀 Advanced Features

- Chat with Buyers: Sellers can interact with potential buyers in real-time.
- Chat with Sellers: Buyers can discuss details directly with sellers.
- Create New Gigs: Easily create and publish new gigs.
- Seller-Exclusive Deletion: Only sellers can delete their gigs.
- Buyer Reviews: Buyers can leave comments and rate gigs with stars.
- Price Range Filtering: Filter gigs based on your budget.
- Sort Gigs: Organize gigs based on various criteria.
- My Orders Section: View details of all the gigs you've purchased.
- Review and Rate Gigs: Provide feedback and star ratings for gigs you've ordered.
- Cryptocurrency Integration: 
  - Multiple cryptocurrency support (ETH, and other ERC-20 tokens)
  - Real-time crypto price conversion
  - Transaction history tracking
  - Smart contract integration for secure payments
  - Automated payment verification
- Crypto Wallet Features:
  - Easy wallet connection
  - Transaction status tracking
  - Gas fee estimation
  - Network switching support
  - Transaction confirmation notifications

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
