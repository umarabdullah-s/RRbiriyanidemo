import React, { Fragmen,useEffect  } from "react";
import "@/styles/global.css";
import WebLayout from "@/layout/WebLayout";
import { Inter, Forum } from "next/font/google";
import AOS from "aos";
import "aos/dist/aos.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const forum = Forum({
  subsets: ["latin"],
  weight: ["400"],
});
const App = ({ Component, pageProps }) => {
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: true,     // run only once
      easing: "ease-in-out",
    });
  }, []);
  return (
    <main className={inter.className}>
      <WebLayout>
        <Component {...pageProps} />
      </WebLayout>
    </main>
  );
};

export default App;
