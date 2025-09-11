
import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

function Layout() {
   useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      mirror: false,
      
    });
  }, []);
const [showTopBtn, setShowTopBtn] = useState(false);
const [lastScrollY, setLastScrollY] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 300 && currentScrollY > lastScrollY) {
      setShowTopBtn(true); // Scrolling down
    } else {
      setShowTopBtn(false); // Scrolling up or not far enough
    }

    setLastScrollY(currentScrollY);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, [lastScrollY]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <>

      <NavBar />
      <Outlet />
      <Footer />
      {showTopBtn && (
          <div
            onClick={scrollToTop}
            className="fixed right-10 bottom-50 cursor-pointer !grid items-center transform -rotate-90 origin-bottom-right group z-50"
          >
            <span className="text-xs text-[#8c8c8c] tracking-widest font-medium uppercase mb-2">
              <span className="w-14 h-0.5 bg-[#8c8c8c] transition-all duration-500 group-hover:w-0 group-hover:opacity-0"></span>
              Back to Top
            </span>
          </div>
        )}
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
