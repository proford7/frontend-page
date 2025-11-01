import React from "react";


export default function Hero() {
return (
<section className="bg-[#dadbf1] text-center py-20 px-4">
<h1 className="text-4xl md:text-5xl font-bold mb-6">How can we help?</h1>
<div className="max-w-xl mx-auto">
<div className="relative">
<input className="w-full border border-gray-900 rounded-lg py-3 px-4 pr-10" placeholder="Search" />
<i className="bx bx-right-arrow-alt text-2xl absolute right-3 top-2.5 text-gray-500"></i>
</div>
</div>
</section>
);
}