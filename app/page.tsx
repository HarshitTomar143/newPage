"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [showVerified, setShowVerified] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Hide verified message after 1 second
    const timer = setTimeout(() => {
      setShowVerified(false);
      setShowContent(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Banarasi Saree shop data with neutral theme
  const shopData = {
    name: "Banarasi Silk Emporium",
    owner: "Rajesh Kumar Singh",
    address: "123, Chowk, Varanasi, Uttar Pradesh, India - 221001",
    openedSince: "1985",
    contact: "+91 98765 43210",
    email: "info@banarasishop.com",
    specialties: ["Pure Katan Silk Sarees", "Zari Work Sarees", "Handloom Collections", "Bridal Collection"],
    imageUrl: "/shop.png"
  };

  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('/20251113_2229_Banaras Ghats Painting_simple_compose_01k9z2e1bpeb2rqc28fe4t3g59.png')" }}>
      {/* Neutral overlay to improve text readability */}
      <div className="min-h-screen bg-black/20 dark:bg-black/30">
      
        {/* Verified Message Animation */}
        {showVerified && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50 backdrop-blur-md">
            <div className="text-4xl font-bold text-white animate-bounce drop-shadow-xl text-center px-4">
              <div className="inline-block bg-linear-to-r from-gray-300 to-white text-transparent bg-clip-text">
                &#10004; Verified
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        {showContent && (
          <div className="container mx-auto px-4 py-6 max-w-6xl">
            {/* Website Header with Glassmorphism */}
            <header className="mb-8 text-center relative py-6">
              <h1 className="text-6xl font-bold bg-linear-to-r from-white via-gray-200 to-white bg-clip-text text-transparent py-4 relative drop-shadow-2xl">
                True Origin
              </h1>
            </header>

            {/* Sold By Section with Modern Glassmorphism */}
            <section className="bg-white/10 dark:bg-gray-900/10 backdrop-blur-lg rounded-2xl shadow-xl p-5 border border-white/20 dark:border-gray-700/30 relative overflow-hidden my-6">
              <h2 className="text-2xl font-bold mb-5 text-center text-white dark:text-gray-200 relative">
                <span className="border-b border-gray-300 pb-1">Sold By</span>
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 relative">
                {/* Image Column with Glassmorphism - Fills completely */}
                <div className="flex items-center justify-center">
                  <div className="relative w-full h-full">
                    <div className="absolute -inset-2 bg-white/20 dark:bg-gray-300/20 rounded-xl blur-sm opacity-75"></div>
                    <div className="relative bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 rounded-lg w-full h-full flex items-center justify-center shadow-lg backdrop-blur-sm p-4">
                      <Image 
                        src={shopData.imageUrl} 
                        alt={shopData.name} 
                        width={200} 
                        height={200}
                        className="rounded-md object-contain w-full h-full"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Details Column with Glassmorphism */}
                <div className="lg:col-span-2">
                  <div className="space-y-4 bg-white/10 dark:bg-gray-900/10 p-4 rounded-xl shadow-inner border border-white/20 dark:border-gray-700/30 backdrop-blur-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white/20 dark:bg-gray-800/20 p-3 rounded-lg shadow border-l border-gray-400 backdrop-blur-xs">
                        <h3 className="text-sm font-semibold text-gray-100 dark:text-gray-300 flex items-center">
                          <span className="mr-2 text-gray-300">&#9679;</span> Shop Name
                        </h3>
                        <p className="text-base font-medium text-white dark:text-gray-100 mt-1">{shopData.name}</p>
                      </div>
                      
                      <div className="bg-white/20 dark:bg-gray-800/20 p-3 rounded-lg shadow border-l border-gray-400 backdrop-blur-xs">
                        <h3 className="text-sm font-semibold text-gray-100 dark:text-gray-300 flex items-center">
                          <span className="mr-2 text-gray-300">&#9679;</span> Owner
                        </h3>
                        <p className="text-base font-medium text-white dark:text-gray-100 mt-1">{shopData.owner}</p>
                      </div>
                      
                      <div className="bg-white/20 dark:bg-gray-800/20 p-3 rounded-lg shadow border-l border-gray-400 backdrop-blur-xs md:col-span-2">
                        <h3 className="text-sm font-semibold text-gray-100 dark:text-gray-300 flex items-center">
                          <span className="mr-2 text-gray-300">&#9679;</span> Address
                        </h3>
                        <p className="text-base font-medium text-white dark:text-gray-100 mt-1">{shopData.address}</p>
                      </div>
                      
                      <div className="bg-white/20 dark:bg-gray-800/20 p-3 rounded-lg shadow border-l border-gray-400 backdrop-blur-xs">
                        <h3 className="text-sm font-semibold text-gray-100 dark:text-gray-300 flex items-center">
                          <span className="mr-2 text-gray-300">&#9679;</span> Opened Since
                        </h3>
                        <p className="text-base font-medium text-white dark:text-gray-100 mt-1">{shopData.openedSince}</p>
                      </div>
                      
                      <div className="bg-white/20 dark:bg-gray-800/20 p-3 rounded-lg shadow border-l border-gray-400 backdrop-blur-xs">
                        <h3 className="text-sm font-semibold text-gray-100 dark:text-gray-300 flex items-center">
                          <span className="mr-2 text-gray-300">&#9679;</span> Contact
                        </h3>
                        <p className="text-base font-medium text-white dark:text-gray-100 mt-1">{shopData.contact}</p>
                      </div>
                    </div>
                    
                    {/* Specialties Section */}
                    <div className="mt-4 bg-white/20 dark:bg-gray-800/20 p-3 rounded-lg shadow border-l border-gray-400 backdrop-blur-xs">
                      <h3 className="text-sm font-semibold text-gray-100 dark:text-gray-300 flex items-center">
                        <span className="mr-2 text-gray-300">&#9679;</span> Our Specialties
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {shopData.specialties.map((specialty, index) => (
                          <span 
                            key={index} 
                            className="px-2 py-1 bg-white/20 dark:bg-gray-800/20 text-white text-xs border border-white/30 dark:border-gray-700/30 rounded-full font-medium shadow backdrop-blur-xs"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            
            {/* Footer with Glassmorphism */}
            <footer className="mt-4 mb-4 text-center">
              <div className="inline-block px-4 py-2 bg-white/10 dark:bg-gray-900/10 backdrop-blur-lg rounded-full text-white font-medium text-sm shadow border border-white/20 dark:border-gray-700/30">
                &copy; {new Date().getFullYear()} True Origin - Authentic Banarasi Sarees
              </div>
            </footer>
          </div>
        )}
      </div>
    </div>
  );
}