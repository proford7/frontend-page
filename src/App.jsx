import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HelpGrid from "./components/HelpGrid";
import Footer from "./components/Footer";


export default function App() {
return (
<div className="min-h-screen flex flex-col font-sans">
<Navbar />
<Hero />
<HelpGrid />
<Footer />
</div>
);
}