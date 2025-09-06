"use client";
import React from "react";
import data from "../../../public/data.json";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function Crew() {
  console.log(data);
  const [isCurrent, setIsCurrent] = React.useState("Douglas Hurley");

  const currentCrew = data.crew.filter((item) => item.name === isCurrent);
  console.log(currentCrew);

  return (
    <div className="flex flex-col gap-8 items-center justify-center md:flex-row md:justify-around">
      <Tabs
        className="md:w-[50%] md:justify-between"
        defaultValue="Douglas Hurley"
      >
        {data.crew.map((member) => (
          <TabsContent key={member.name} value={member.name}>
            <div className="text-center flex flex-col gap-6 items-center mb-10 md:text-left md:items-start">
              <div className="text-center md:text-left flex flex-col gap-2">
                <h2 className="text-white text-lg md:text-[32px] font-serif opacity-50 uppercase">
                  {currentCrew[0].role}
                </h2>
                <h2 className="text-white text-2xl md:text-[56px] font-serif uppercase">
                  {currentCrew[0].name}
                </h2>
              </div>
              <p className="text-base-blue-300 text-[15px] md:text-[18px] font-sans md:max-w-[80%]">
                {currentCrew[0].bio}
              </p>
            </div>
          </TabsContent>
        ))}
        <TabsList className="gap-4 md:self-start">
          {data.crew.map((member) => (
            <TabsTrigger
              key={member.name}
              value={member.name}
              onClick={() => setIsCurrent(member.name)}
              className="data-[state=active]:bg-white data-[state=active]:opacity-100 h-3 md:h-[15px] aspect-square p-0 bg-white opacity-25 rounded-full"
            ></TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <Image
        className="md:h-[476px] md:w-[400px]"
        src={currentCrew[0]?.images?.webp}
        alt={currentCrew[0]?.name}
        width={270}
        height={340}
      />
    </div>
  );
}
