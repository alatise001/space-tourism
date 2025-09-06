"use client";
import React from "react";
import data from "../../../public/data.json";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function Destinations() {
  const [isCurrent, setIsCurrent] = React.useState("Moon");

  console.log(data.destinations[0].name.toLowerCase());

  const currentDestination = data.destinations.filter(
    (item) => item.name === isCurrent
  );

  console.log(currentDestination);

  return (
    <div className="flex flex-col gap-8 items-center justify-center md:flex-row md:justify-around">
      <Image
        className="md:w-[480px] md:h-[480px]"
        src={currentDestination[0]?.images?.webp}
        alt={currentDestination[0]?.name}
        width={150}
        height={250}
      />

      <div className=" md:w-[40%]">
        <Tabs defaultValue="moon">
          <TabsList className="flex gap-6 md:self-start">
            {data?.destinations?.map((item) => (
              <TabsTrigger
                key={item?.name}
                value={item?.name?.toLowerCase()}
                onClick={() => setIsCurrent(item?.name)}
                className="font-mono text-[14px] md:text-base uppercase leading-[2.1px] data-[state=active]:text-white data-[state=active]:border-b-3 data-[state=active]:rounded-none pb-4 text-base-blue-300"
              >
                {item?.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {data.destinations.map((item) => (
            <TabsContent key={item?.name} value={item?.name?.toLowerCase()}>
              <div className="flex flex-col gap-6 items-center">
                <div className=" text-center md:text-left">
                  <h1 className="text-white text-[56px] md:text-[96px] font-serif">
                    {currentDestination[0]?.name}
                  </h1>

                  <p className="text-base-blue-300 text-[15px] md:text-[18px] font-sans md:w-[80%]">
                    {currentDestination[0]?.description}
                  </p>
                </div>

                <Separator className="bg-base-blue-300 opacity-25" />
                <div className="flex flex-col gap-6 md:flex-row md:self-start md:gap-20">
                  <div className="flex flex-col gap-3 text-center ">
                    <h2 className="text-base-blue-300 text-[14px] font-sans uppercase">
                      Avg. Distance
                    </h2>
                    <p className="text-white text-[28px] font-serif uppercase">
                      {currentDestination[0]?.distance}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 text-center ">
                    <h2 className="text-base-blue-300 text-[14px] font-sans uppercase">
                      est. Travel Time
                    </h2>
                    <p className="text-white text-[28px] font-serif uppercase">
                      {currentDestination[0]?.travel}
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
