import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Home from "./components/Home/Home.jsx";
import About from "./components/About/about.jsx";
import User from "./components/User/User.jsx";
import Github from "./components/Github/Github.jsx"

// ✅ Create the router
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    Childrens:[
      {path:"",
        element:<Home/>
      },
      {path:"about",
        element:<About />
      },
      {path:"Contact",
        element:<Contact />
      },
      {
        path:"User/:Userid",
        element: <User />
      },
      {
        path:"Github",
        element: <Github />
      }
    ]
  },
]);

// ✅ Render to root
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
