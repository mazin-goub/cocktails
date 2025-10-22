import React from "react";
import { ScrollTrigger , SplitText } from "gsap/all";
import gsap from "gsap";
import Navbar from "./componants/Navbar.jsx";
import Hero from "./componants/Hero.jsx";

gsap.registerPlugin(ScrollTrigger, SplitText);


export default function App() {

    return (
        <main>
            <Navbar></Navbar>
            <Hero></Hero>
            
        </main>
    );
}