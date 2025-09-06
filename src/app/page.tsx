import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[url('../../public/assets/home/background-home-tablet.jpg')] md:bg-[url('../../public/assets/home/background-home-desktop.jpg')] flex flex-col h-screen bg-cover bg-center pt-20 p-6 md:flex-row md:items-end md:justify-around md:pb-[128px]">
      <div className="flex flex-col gap-6 md:gap-3 text-center h-[70%] md:h-fit md:w-[50%] md:text-left ">
        <h2 className="font-mono text-base md:text-[28px] text-base-blue-300 uppercase ">
          So, You want to travel to
        </h2>

        <h1 className="font-serif text-[80px] md:text-[144px] text-white">
          SPACE
        </h1>

        <p className="font-sans text-[15px] md:text-[18px] text-base-blue-300 md:w-[90%]">
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>

      <div className="flex justify-center items-center h-[30%] md:h-[50%] ">
        <Link href="/destination">
          <button className="bg-white cursor-pointer text-base-blue-900 font-serif text-lg h-[144px] md:h-[272px] md:text-[32px] aspect-square rounded-full">
            Explore
          </button>
        </Link>
      </div>
    </div>
  );
}

// <Image
//   className="dark:invert"
//   src="/next.svg"
//   alt="Next.js logo"
//   width={180}
//   height={38}
//   priority
// />;

// <Image
//   aria-hidden
//   src="/globe.svg"
//   alt="Globe icon"
//   width={16}
//   height={16}
// />;
