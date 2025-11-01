import React from "react";
import logo from '../assets/arch.png';


export default function Navbar() {
return (
<header className="bg-black text-white py-4 px-8 flex justify-between items-center">
<div className="flex items-center gap-2 text-lg font-semibold">

<button className="bg-black text-white hover:bg-gray-900 px-4 py-2 rounded">Abstract</button>
<button className="bg-black text-white hover:bg-gray-900 px-4 py-2 rounded">Help Centre</button>
</div>
<div className="flex items-center gap-4">
<button className="bg-[#4C5FD5] hover:opacity-90 text-white px-4 py-2 rounded">Submit a request</button>
<button className="bg-white text-black hover:bg-gray-200 px-4 py-2 rounded">Sign in</button>
</div>
</header>
);
}