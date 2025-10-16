import React from "react";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { RecoilRoot } from "recoil";
import { Navbar, PrivateRoute } from "./components";
import { Footer } from "./components";
import { SolanaWalletProvider } from "./contexts/SolanaWalletContext";
import {
  Home,
  Gig,
  Gigs,
  Orders,
  MyGigs,
  Add,
  Message,
  Messages,
  Login,
  Register,
  NotFound,
  AllGigs,
  AllPortfolios,
  Profile,
  EditProfile,
  CryptoCheckout,
  PaymentSuccess,
} from "./pages";
import "./App.scss";

// Create a new QueryClient instance outside the component
const queryClient = new QueryClient();

// Define the Layout component outside the main App component to prevent re-renders
const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

// Define paths outside the component to prevent recreating on each render
const paths = [
  { path: "/", element: <Home /> },
  { path: "/gig/:_id", element: <Gig /> },
  { path: "/gigs", element: <Gigs /> },
  { path: "/all-gigs", element: <AllGigs /> },
  { path: "/all-portfolios", element: <AllPortfolios /> },
  { path: "/profile/:id", element: <Profile /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  {
    path: "/edit-profile",
    element: (
      <PrivateRoute>
        <EditProfile />
      </PrivateRoute>
    ),
  },
  {
    path: "/orders",
    element: (
      <PrivateRoute>
        <Orders />
      </PrivateRoute>
    ),
  },
  {
    path: "/organize",
    element: (
      <PrivateRoute>
        <Add />
      </PrivateRoute>
    ),
  },
  {
    path: "/my-gigs",
    element: (
      <PrivateRoute>
        <MyGigs />
      </PrivateRoute>
    ),
  },
  {
    path: "/message/:conversationID",
    element: (
      <PrivateRoute>
        <Message />
      </PrivateRoute>
    ),
  },
  {
    path: "/messages",
    element: (
      <PrivateRoute>
        <Messages />
      </PrivateRoute>
    ),
  },
  {
    path: "/checkout/crypto/:gigId",
    element: (
      <PrivateRoute>
        <CryptoCheckout />
      </PrivateRoute>
    ),
  },
  { path: "/payment-success", element: <PaymentSuccess /> },
  { path: "*", element: <NotFound /> },
];

// Create the router configuration once, outside the component
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: paths.map(({ path, element }) => ({ path, element })),
  },
]);

function App() {
  return (
    <div className="App">
      <QueryClientProvider client={queryClient}>
        <RecoilRoot>
          <SolanaWalletProvider>
            <RouterProvider 
              router={router} 
              future={{ 
                v7_startTransition: true,
                v7_relativeSplatPath: true 
              }} 
            />
            <Toaster />
          </SolanaWalletProvider>
        </RecoilRoot>
      </QueryClientProvider>
    </div>
  );
}

export default App;
