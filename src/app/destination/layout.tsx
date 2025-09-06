import React from "react";

export default function DestinationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[url('../../public/assets/destination/background-destination-tablet.jpg')] md:bg-[url('../../public/assets/destination/background-destination-desktop.jpg')] flex flex-col items-center md:justify-center min-h-screen bg-cover bg-no-repeat bg-center pt-20 p-6">
      <div className=" md:w-[80%] md:mx-auto flex gap-6 text-center font-mono text-base md:text-[28px] mb-6 text-base-blue-300 uppercase md:self-start">
        <h2 className="text-white/25">01</h2>
        <h2>Pick your destination</h2>
      </div>
      {children}
    </div>
  );
}
