import React from "react";

export default function TechnologyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[url('../../public/assets/technology/background-technology-tablet.jpg')] md:bg-[url('../../public/assets/technology/background-technology-desktop.jpg')]  flex flex-col md:justify-center min-h-screen bg-cover bg-no-repeat bg-center pt-25">
      <div className="md:w-[90%] md:mt-15 md:mx-auto md:text-[32px] p-6 md:self-start flex gap-6 text-center self-center font-mono text-base mb-15 text-white uppercase">
        <h2 className="text-white/25">03</h2>
        <h2>space launch 101</h2>
      </div>
      {children}
    </div>
  );
}
