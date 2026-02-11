import Image from "next/image";

const creamBg = "#F8F5EF";
const rustOrange = "#C15E38";

function BeeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="16" cy="14" rx="6" ry="7" fill="#F5D547" stroke="#2D2D2D" strokeWidth="1.5" />
      <path d="M10 14h12" stroke="#2D2D2D" strokeWidth="1.5" />
      <path d="M12 11h2v6h-2zM14 11h2v6h-2zM16 11h2v6h-2zM18 11h2v6h-2z" fill="#2D2D2D" />
      <ellipse cx="13" cy="10" rx="2.5" ry="2" fill="white" stroke="#2D2D2D" strokeWidth="1" />
      <ellipse cx="19" cy="10" rx="2.5" ry="2" fill="white" stroke="#2D2D2D" strokeWidth="1" />
    </svg>
  );
}

function BranchTopLeft() {
  return (
    <svg
      className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64 text-black/20"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M0 20 Q20 40 15 60 Q10 75 25 85" strokeLinecap="round" />
      <path d="M15 45 L25 40 M12 55 L22 52 M20 70 L28 68" strokeLinecap="round" />
    </svg>
  );
}

function BranchBottomRight() {
  return (
    <svg
      className="absolute bottom-0 right-0 w-32 h-32 md:w-40 md:h-40 text-black/15"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M80 100 Q60 85 55 60 Q50 40 65 20" strokeLinecap="round" />
      <path d="M60 70 L55 58 M65 50 L60 40 M70 35 L68 25" strokeLinecap="round" />
    </svg>
  );
}

function FlowersBottomLeft() {
  return (
    <svg
      className="absolute bottom-0 left-0 w-24 h-24 md:w-32 md:h-32 text-black/20"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="25" cy="75" r="8" fill="#F5D547" stroke="currentColor" />
      <circle cx="45" cy="80" r="6" fill="#F5D547" stroke="currentColor" />
      <circle cx="35" cy="90" r="5" fill="#F5D547" stroke="currentColor" />
      <path d="M25 83 L25 100 M45 86 L45 100 M35 95 L35 100" strokeLinecap="round" />
    </svg>
  );
}

function FlightPath({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="4 4"
    >
      <path d="M0 5 Q30 15 60 25" strokeLinecap="round" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      className="relative min-h-[90vh] flex flex-col lg:flex-row items-center justify-between gap-12 px-6 py-16 lg:px-12 lg:py-24 overflow-hidden"
      style={{ backgroundColor: creamBg }}
    >
      {/* Decorative elements */}
      <BranchTopLeft />
      <BranchBottomRight />
      <FlowersBottomLeft />

      <div className="absolute top-12 left-24 opacity-60">
        <BeeIcon />
        <FlightPath className="absolute -top-2 -right-8 w-16 h-8 text-black/15 rotate-12" />
      </div>
      <div className="absolute top-1/3 left-16 opacity-50">
        <BeeIcon className="scale-75" />
        <FlightPath className="absolute -top-1 -right-6 w-12 h-6 text-black/15 -rotate-6" />
      </div>
      <div className="absolute top-20 right-1/3 opacity-50">
        <BeeIcon className="scale-75" />
        <FlightPath className="absolute top-0 -left-10 w-14 h-7 text-black/15 rotate-[-20deg]" />
      </div>
      <div className="absolute top-16 right-20 opacity-60">
        <BeeIcon className="scale-90" />
      </div>
      <div className="absolute bottom-24 right-32 opacity-40">
        <BeeIcon className="scale-75" />
        <FlightPath className="absolute -bottom-2 -left-8 w-12 h-6 text-black/15 rotate-45" />
      </div>

      <div className="absolute bottom-8 left-1/4 w-24 h-12 text-black/10">
        <FlightPath className="w-full h-full" />
      </div>
      <div className="absolute bottom-12 right-1/4 w-20 h-10 text-black/10">
        <FlightPath className="w-full h-full scale-x-[-1]" />
      </div>

      {/* Left content */}
      <div className="relative z-10 flex-1 max-w-xl">
        <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-neutral-600 mb-4 font-medium">
          Best & Sweet Home
        </p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black tracking-tight leading-[0.95] mb-6">
          HONEY
          <br />
          BEE
        </h1>
        <p className="text-neutral-600 text-base md:text-lg leading-relaxed mb-8 max-w-md">
          Lorem ipsum dolor sit amet, sint nostrum mea ut, vel semper vidisse eu
          usu temporibus disputationi voluptatibus in ei est possit salutandi
          abhorrea acusa
        </p>
        <button
          type="button"
          className="px-8 py-3 rounded-lg text-white font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
          style={{ backgroundColor: rustOrange }}
        >
          View More
        </button>
      </div>

      {/* Right content - product image */}
      <div className="relative z-10 flex-1 flex justify-center lg:justify-end">
        <div className="relative w-full max-w-md lg:max-w-lg">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
            
          </div>
          <div className="absolute top-4 right-0 md:right-4 text-right">
            <span
              className="block text-4xl md:text-5xl lg:text-6xl font-[cursive] font-normal italic"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Honey
            </span>
            <span
              className="block text-lg md:text-xl text-black/80 font-[cursive] italic mt-0.5"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              100% pure
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
