import React from "react";

export default function RightAccent() {
  return (
    <>
      <div className="fixed right-0 top-0 h-full w-20 pointer-events-none z-0">
        <div className="h-full flex flex-col items-center justify-between py-16 gap-8">
          <span className="accent a1" />
          <span className="accent a2" />
          <span className="accent a3" />
        </div>
      </div>

      <style>{`
        .accent {
          display:block;
          width:6px;
          border-radius:9999px;
          opacity:0.7;
          transform-origin:center;
          animation: floatY 6s ease-in-out infinite;
        }
        .a1 { height: 28vh; background: linear-gradient(180deg, rgba(99,102,241,0.22), rgba(99,102,241,0.06)); animation-duration: 18s; }
        .a2 { height: 22vh; background: linear-gradient(180deg, rgba(56,189,248,0.18), rgba(56,189,248,0.04)); animation-duration: 14s; }
        .a3 { height: 18vh; background: linear-gradient(180deg, rgba(236,72,153,0.14), rgba(236,72,153,0.03)); animation-duration: 20s; }

        @keyframes floatY {
          0% { transform: translateY(0) scaleY(1); opacity:0.8 }
          50% { transform: translateY(-12px) scaleY(1.02); opacity:1 }
          100% { transform: translateY(0) scaleY(1); opacity:0.8 }
        }

        /* hide on very small screens */
        @media (max-width: 640px) {
          .accent { display: none; }
        }
      `}</style>
    </>
  );
}