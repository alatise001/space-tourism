"use client";
import React from "react";
import data from "../../../public/data.json";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function Technology() {
  console.log(data);
  const [isCurrent, setIsCurrent] = React.useState("Launch vehicle");

  const currentTech = data.technology.filter((item) => item.name === isCurrent);
  console.log(currentTech);

  return (
    <div className="flex flex-col gap-8 items-center justify-center md:flex-row">
      <Image
        className="w-full h-[340px] md:order-2 md:h-[500px] md:w-[450px]"
        src={currentTech[0]?.images?.portrait}
        alt={currentTech[0]?.name}
        width={10000}
        height={376}
        objectFit="cover"
      />

      <Tabs
        className="md:w-[50%] md:flex-row p-6"
        defaultValue="Launch vehicle"
      >
        <TabsList className="gap-6 md:gap-14 md:flex-col md:self-start">
          {data.technology.map((tech, index) => (
            <TabsTrigger
              key={index}
              onClick={() => setIsCurrent(tech.name)}
              className="data-[state=active]:bg-white data-[state=active]:text-base-blue-900 data-[state=active]:opacity-100 h-10 md:h-20 aspect-square outline-1 outline-white/25 p-0 bg-transparent text-white text-lg md:text-[32px] font-serif rounded-full"
              value={tech.name}
            >
              {index + 1}
            </TabsTrigger>
          ))}
          {/* <TabsTrigger
            className="data-[state=active]:bg-white data-[state=active]:text-base-blue-900 data-[state=active]:opacity-100 h-10 aspect-square outline-1 outline-white/25 p-0 bg-transparent text-white text-lg font-serif rounded-full"
            value="Launch vehicle"
          >
            1
          </TabsTrigger> */}
        </TabsList>

        {data.technology.map((tech) => (
          <TabsContent key={tech.name} className="p-6" value={tech.name}>
            <div className="text-center flex flex-col gap-4 items-center md:items-start md:text-left">
              <div className="text-center flex flex-col gap-4">
                <h2 className="text-white text-lg md:text-[32px] font-serif opacity-50 uppercase">
                  The terminology...
                </h2>
                <h2 className="text-white md:text-left text-2xl md:text-[56px] font-serif uppercase">
                  {currentTech[0].name}
                </h2>
              </div>
              <p className="text-base-blue-300 text-[15px] md:text-[18px] font-sans md:max-w-[80%]">
                {currentTech[0].description}
              </p>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
