import React from "react";

export default function CrewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="bg-[url('../../public/assets/crew/background-crew-tablet.jpg')] md:bg-[url('../../public/assets/crew/background-crew-desktop.jpg')]  flex flex-col items-center md:justify-center min-h-screen bg-cover bg-no-repeat bg-center pt-20 p-6 "
      // style={{
      //   backgroundImage: "url('/assets/crew/background-crew-tablet.jpg')",
      // }}
    >
      <div className="md:w-[90%] md:mt-15 md:mx-auto md:text-[32px] md:self-start flex gap-6 text-center font-mono text-base mb-15 text-white uppercase">
        <h2 className="text-white/25">02</h2>
        <h2>Meet your crew</h2>
      </div>
      {children}
    </div>
  );
}
