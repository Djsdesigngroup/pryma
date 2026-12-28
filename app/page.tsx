import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pryma — Identity, on your terms",
  description: "Share the right details for every introduction. Pryma is your context-aware identity, shared by link, QR or NFC.",
};

// Outlined, founder-approved PRYMA wordmark. No external fonts or image requests.
function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 189.181 52" fill="currentColor" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pryma">
      <g transform="translate(0 44) scale(0.024161073825503355 -0.024161073825503355)"><path transform="translate(0 0)" d="M135 0V1490H716Q886 1490 1005.0 1425.5Q1124 1361 1186.5 1247.5Q1249 1134 1249 987Q1249 839 1185.5 726.5Q1122 614 1001.5 550.5Q881 487 709 487H335V733H660Q754 733 814.5 765.5Q875 798 904.5 855.0Q934 912 934 987Q934 1062 904.5 1118.5Q875 1175 814.0 1206.5Q753 1238 659 1238H440V0Z"/><path transform="translate(1383 0)" d="M135 0V1490H716Q886 1490 1005.0 1430.0Q1124 1370 1186.5 1261.0Q1249 1152 1249 1005Q1249 858 1185.5 751.5Q1122 645 1001.5 588.5Q881 532 709 532H315V779H660Q754 779 814.0 804.5Q874 830 904.0 880.5Q934 931 934 1005Q934 1081 904.0 1132.5Q874 1184 813.5 1211.0Q753 1238 659 1238H440V0ZM964 0 601 678H932L1302 0Z"/><path transform="translate(2784 0)" d="M601 0V560L49 1490H406L658 1026Q697 956 727.0 887.0Q757 818 789 722H722Q753 819 782.0 888.0Q811 957 848 1026L1092 1490H1448L905 560V0Z"/><path transform="translate(4337 0)" d="M135 0V1490H603L845 806Q860 758 879.5 682.0Q899 606 919.0 518.0Q939 430 956.5 347.0Q974 264 985 203H926Q937 263 954.5 345.5Q972 428 992.0 516.0Q1012 604 1031.5 681.0Q1051 758 1066 806L1304 1490H1774V0H1467V702Q1467 751 1468.5 824.0Q1470 897 1472.5 981.5Q1475 1066 1477.0 1151.5Q1479 1237 1480 1313H1499Q1480 1230 1457.0 1141.5Q1434 1053 1410.5 970.0Q1387 887 1366.0 817.5Q1345 748 1330 702L1083 0H826L575 702Q560 748 539.0 816.5Q518 885 494.5 968.0Q471 1051 447.0 1139.5Q423 1228 402 1313H425Q426 1241 428.0 1156.0Q430 1071 432.5 985.5Q435 900 436.5 826.5Q438 753 438 702V0Z"/><path transform="translate(6301 0)" d="M49 0 558 1490H958L1480 0H1141L902 719Q859 858 814.5 1023.5Q770 1189 721 1385H788Q740 1188 698.5 1021.5Q657 855 616 719L386 0ZM367 346V585H1162V346Z"/></g>
    </svg>
  );
}
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4d405f]";
const primary = "inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#17151a] px-6 py-3 text-sm font-medium text-[#f7f5f1] hover:bg-[#4d405f] " + focus;
const secondary = "inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#bcb6bf] px-6 py-3 text-sm font-medium text-[#17151a] hover:bg-white " + focus;

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f7f5f1] text-[#17151a]">
      <header className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-14">
        <Link href="/" className={focus}><Wordmark className="w-[104px] sm:w-[124px]" /></Link>
        <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-8">
          <a className={"hidden text-sm font-medium sm:inline " + focus} href="#how">How it works</a>
          <Link href="/auth" className={primary}>Create your Pryma</Link>
        </nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-16 pt-12 sm:px-8 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:px-14 lg:pb-24 lg:pt-24">
          <div>
            <h1 className="text-[clamp(3.25rem,7vw,6.25rem)] font-bold leading-[0.98] tracking-[-0.065em]">Share what<br className="hidden sm:block" /> you choose.</h1>
            <p className="mt-6 max-w-[530px] text-[18px] leading-relaxed text-[#625e66] sm:text-[20px]">Your identity, on your terms. Share the right details for every introduction—without automatically giving away your number.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/auth" className={primary}>Create your Pryma <span aria-hidden="true" className="ml-2">↗</span></Link>
              <Link href="/u/dom" className={secondary}>View demo profile</Link>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#625e66]">Tap, scan or send a link. No app needed to receive.</p>
          </div>
          <figure className="m-0">
            <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden rounded-[24px] bg-[#e8e3ee] px-4 py-9 sm:min-h-[460px]">
              <div aria-hidden="true" className="absolute left-[6%] top-[21%] flex aspect-[1.586] w-[51%] max-w-[282px] -rotate-[13deg] items-end rounded-xl border border-[#4a4051] bg-[#17151a] p-5 text-[#f7f5f1] shadow-[0_20px_38px_#17151a33] sm:p-7">
                <Wordmark className="w-[66%]" />
              </div>
              <div aria-hidden="true" className="relative ml-[29%] flex min-h-[280px] w-[51%] max-w-[245px] rotate-[5deg] flex-col items-center rounded-[30px] border-[6px] border-[#17151a] bg-white px-4 py-5 text-center shadow-[0_18px_36px_#17151a33] sm:min-h-[380px] sm:rounded-[36px] sm:px-5 sm:py-7">
                <Wordmark className="mx-auto w-[72px] sm:w-[94px]" />
                <span className="mt-5 grid h-[42px] w-[42px] place-items-center rounded-full bg-[#e8e3ee] text-xs font-medium text-[#4d405f] sm:mt-8 sm:h-[58px] sm:w-[58px] sm:text-base">AL</span>
                <p className="mt-3 text-lg font-bold tracking-tight sm:text-xl">Avery Lin</p>
                <p className="mt-1 text-[11px] text-[#625e66] sm:text-xs">Independent designer</p>
                <div className="mt-5 w-full space-y-2 text-left text-[11px] sm:mt-7 sm:text-xs">
                  <div className="flex justify-between border-b border-[#d8d3d7] pb-2">Portfolio <span>↗</span></div>
                  <div className="flex justify-between border-b border-[#d8d3d7] pb-2">Website <span>↗</span></div>
                </div>
                <div className="mt-5 w-full rounded-md bg-[#17151a] px-2 py-3 text-[11px] font-medium text-white sm:mt-7 sm:text-xs">Save contact ↓</div>
                <p className="mt-3 text-[10px] text-[#625e66]">Public profile</p>
              </div>
            </div>
            <figcaption className="mt-3 text-center text-xs leading-relaxed text-[#625e66]">Illustrative card and profile concept. Physical card shown is not offered for sale.</figcaption>
          </figure>
        </section>
        <section id="how" className="border-y border-[#d8d3d7] bg-white">
          <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
            <h2 className="max-w-[700px] text-4xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">One identity.<br />Two ways to share.</h2>
            <p className="mt-5 max-w-[650px] text-lg leading-relaxed text-[#625e66]">Keep Public and Professional details distinct. Choose what belongs in each context.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { title: "Make it yours.", detail: "Start with your name and handle. Add the ways you want people to reach you." },
                { title: "Choose a context.", detail: "Use your Public or Professional profile for the introduction at hand." },
                { title: "Make the connection.", detail: "Share your link, QR or compatible NFC tag. Recipients can save the contact directly." },
              ].map((step) => (
                <article key={step.title} className="rounded-2xl border border-[#d8d3d7] p-6 sm:p-8">
                  <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#625e66]">{step.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
          <h2 className="text-4xl font-bold tracking-[-0.045em] sm:text-5xl">Know what you share.</h2>
          <div className="mt-8 max-w-[860px] divide-y divide-[#d8d3d7] border-y border-[#d8d3d7]">
            {[
              { q: "Does the other person need an app?", a: "No. A shared profile opens in a browser, where the recipient can download a contact file." },
              { q: "Is Professional automatically private?", a: "No. A context selects what you share, not who may view a link. Only include information you are comfortable sharing. Recipients may forward links or keep copies." },
              { q: "Do I need a physical card?", a: "No. You can share a profile link or QR code without buying hardware." },
              { q: "Can I remove information later?", a: "Editing your profile does not remove information a recipient has already saved or copied." },
            ].map((item) => (
              <details key={item.q} className="py-5">
                <summary className={"cursor-pointer font-medium leading-relaxed " + focus}>{item.q}</summary>
                <p className="mt-3 max-w-[700px] leading-relaxed text-[#625e66]">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10"><Link href="/auth" className={primary}>Create your Pryma</Link></div>
        </section>
      </main>
      <footer className="border-t border-[#d8d3d7]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-6 px-5 py-8 sm:px-8 lg:px-14">
          <Link href="/" className={focus}><Wordmark className="w-[105px]" /></Link>
          <p className="text-sm text-[#625e66]">Identity, on your terms.</p>
          <Link href="/auth" className={"text-sm font-medium " + focus}>Sign in</Link>
        </div>
      </footer>
    </div>
  );
}
