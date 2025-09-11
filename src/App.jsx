
import { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";




function Layout() {
  return (
    <>

      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
}
import { Outlet } from "react-router-dom";
import Homepage from "./pages/homepage";
import Contactus from "./pages/contactus";
import AboutUs from "./pages/aboutus";
import Gallery from "./pages/gallery";
import Service from "./pages/servicepage";
import Appointment from "./pages/appointment";
import Terms from "./pages/terms";
import Privacy from "./pages/privacy";
import NavBar from "./components/navbar";
import Footer from "./components/footer";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Homepage />,
      },
      {
        path: "/Contactus",
        element: <Contactus />,
      },
      {
        path: "/AboutUs",
        element: <AboutUs />,
      },
      {
        path: "/gallery",
        element: <Gallery />,
      },
      {
        path: "/Service",
        element: <Service />,
      },
      {
        path: "/Appointment",
        element: <Appointment />,
      },
      {
        path: "/terms",
        element: <Terms />,
      },
      {
        path: "/privacy",
        element: <Privacy />,
      }
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
