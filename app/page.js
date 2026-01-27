import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="text-white h-[44vh] flex flex-col items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-5">
          <div className="flex items-center justify-center gap-0">
            <p className="text-5xl font-bold">BuyMeFunds</p>
            <img width={88} src="tea.gif" alt="" />
          </div>
          <p>A crowdfunding platform for creators. Get funded by your fans and followers. Start now!</p>
          <div>
            <Link href={"/login"}>
              <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Here</button>
            </Link>

            <Link href="/about">
              <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-white opacity-10 h-1"></div>
      <div className="flex flex-col text-white mt-14 mb-10 px-12 py-5 gap-5">
        <div className="text-center text-3xl font-bold">Your Fans can buy you a Chai</div>
        <div className="items flex justify-around mt-6">
          <div className="item flex flex-col items-center justify-center gap-1.5">
            <img className="rounded-full bg-slate-400 p-3" width={88} src="man.gif" alt="" />
            <h1 className="font-bold text-lg">Fans want to help</h1>
            <p>Your fans are available for you to help you</p>
          </div>
          <div className="item flex flex-col items-center justify-center gap-1.5">
            <img className="rounded-full bg-slate-400 p-3" width={88} src="coin.gif" alt="" />
            <h1 className="font-bold text-lg">Fans want to help</h1>
            <p>Your fans are available for you to help you</p>
          </div>
          <div className="item flex flex-col items-center justify-center gap-1.5">
            <img className="rounded-full bg-slate-400 p-3" width={88} src="group.gif" alt="" />
            <h1 className="font-bold text-lg">Fans want to help</h1>
            <p>Your fans are available for you to help you</p>
          </div>
        </div>
      </div>
      <div className="bg-white opacity-10 h-1"></div>
      <div className="flex flex-col text-white mt-9 mb-10 px-4 py-5 items-center gap-10">
        <div className="text-center text-3xl font-bold">Learn More About Us</div>
        <iframe width="560" height="315" src="https://www.youtube.com/embed/qbEt91BU7aI?si=5Z8xpZ74ptXPbibZ" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
      </div>
    </>
  );
}
