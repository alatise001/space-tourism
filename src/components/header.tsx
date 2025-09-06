"use client";
import React from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  console.log(pathname);

  return (
    <div className="fixed top-0 w-full h-20 md:h-[96px] flex items-center justify-between px-6 md:mt-10 md:pl-20 md:pr-0">
      <Link href="/">
        <Image
          src="./assets/shared/logo.svg"
          width={40}
          height={40}
          alt="logo"
          className="md:h-[48px] md:w-[48px]"
        />
      </Link>

      <div className="hidden md:flex justify-center items-center w-[90%] h-[100%]">
        <div className="border-1 h-0 w-[50%] border-white/25 -mr-10"></div>

        <div className="w-[60%] h-[100%] bg-[rgba(255,255,255,0.05)] backdrop-blur-3xl px-15">
          <nav className="flex items-center h-[100%] w-full">
            <ul className="flex items-center w-full justify-around text-transparent">
              <Link
                className={` ${pathname === "/" ? "border-b-3 pb-6" : ""}`}
                href={"/"}
              >
                <li className=" text-base font-mono flex gap-3 text-white">
                  <span className="font-bold text-base font-mono">00</span>
                  Home
                </li>
              </Link>

              <Link
                className={` ${
                  pathname === "/destination" ? "border-b-3 pb-6" : ""
                }`}
                href={"/destination"}
              >
                <li className="text-white text-base font-mono flex gap-3">
                  <span className="text-white font-bold text-base font-mono">
                    01
                  </span>
                  Destination
                </li>
              </Link>

              <Link
                className={` ${pathname === "/crew" ? "border-b-3 pb-6" : ""}`}
                href={"/crew"}
              >
                <li className="text-white text-base font-mono flex gap-3">
                  <span className="text-white font-bold text-base font-mono">
                    02
                  </span>
                  Crew
                </li>
              </Link>

              <Link
                className={` ${
                  pathname === "/technology" ? "border-b-3 pb-6" : ""
                }`}
                href={"/technology"}
              >
                <li className="text-white text-base font-mono flex gap-3">
                  <span className="text-white font-bold text-base font-mono">
                    03
                  </span>
                  Technology
                </li>
              </Link>
            </ul>
          </nav>
        </div>
      </div>

      <Sheet>
        <SheetTrigger className="md:hidden" asChild>
          <Image
            src="./assets/shared/icon-hamburger.svg"
            width={24}
            height={24}
            alt="options"
          />
        </SheetTrigger>
        <SheetContent className="pl-8 bg-[rgba(11,13,23,0.15)] backdrop-blur-lg outline-0 border-0">
          <SheetHeader>
            <SheetTitle></SheetTitle>
            <SheetDescription></SheetDescription>
          </SheetHeader>
          <div className=" flex flex-col gap-8 mt-12 text-base-blue-300 font-mono text-base uppercase">
            <SheetClose asChild>
              <Link href="/">
                <div
                  className={`flex gap-3 ${
                    pathname === "/" ? "border-r-3" : ""
                  }`}
                >
                  <p className="font-bold">00</p>
                  <p>Home</p>
                </div>
              </Link>
            </SheetClose>

            <SheetClose asChild>
              <Link href="/destination">
                <div
                  className={`flex gap-3 ${
                    pathname === "/destination" ? "border-r-3" : ""
                  }`}
                >
                  <p className="font-bold">01</p>
                  <p>Destination</p>
                </div>
              </Link>
            </SheetClose>

            <SheetClose asChild>
              <Link href="/crew">
                <div
                  className={`flex gap-3 ${
                    pathname === "/crew" ? "border-r-3" : ""
                  }`}
                >
                  <p className="font-bold">02</p>
                  <p>Crew</p>
                </div>
              </Link>
            </SheetClose>

            <SheetClose asChild>
              <Link href="/technology">
                <div
                  className={`flex gap-3 ${
                    pathname === "/technology" ? "border-r-3" : ""
                  }`}
                >
                  <p className="font-bold">03</p>
                  <p>Technology</p>
                </div>
              </Link>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
