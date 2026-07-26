import StatsCard from "../components/StatsCard";
import { stats } from "../data";
import { Icon } from "@iconify/react";
import { useState } from "react";

export default function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <main>
        <section className="grid grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatsCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
            />
          ))}
        </section>


        {/* ai Zone trigger button*/}
        <div className="mt-10">

          <button onClick={() => setIsOpen(true)} className="flex items-center gap-2 rounded-lg bg-pink-600 px-5 py-2.5 cursor-pointer justify-self-end font-medium text-white transition-all duration-200 hover:bg-pink-700 active:scale-95">
            <Icon icon="solar:chat-round-dots-bold-duotone" className="text-xl" />
            <span>Ask Tura</span>
          </button>

        </div>

        {/* the ChatBot area */}



<aside
  className={`fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col
    border-l border-white/10 bg-slate-950/80 backdrop-blur-2xl
    shadow-2xl transition-transform duration-300 ease-in-out
    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
>
  {/* Header */}
  <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-600">
        <Icon
          icon="solar:chat-round-dots-bold-duotone"
          className="text-2xl text-white"
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white">
          Ask Tura
        </h2>
        <p className="text-sm text-green-400">
          ● Online
        </p>
      </div>
    </div>

    <button
      onClick={() => setIsOpen(false)}
      className="rounded-lg p-2 transition hover:bg-white/10"
    >
      <Icon
        icon="solar:close-square-bold"
        className="text-3xl text-gray-300"
      />
    </button>
  </div>

  {/* Chat Area */}
  <div className="flex-1 space-y-5 overflow-y-auto p-6">

    {/* User */}
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-pink-600 px-4 py-3 text-white">
        How many reports were submitted today?
      </div>
    </div>

    {/* AI */}
    <div className="flex">
      <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-gray-200 backdrop-blur-md">
        There are <span className="font-semibold text-white">24 reports</span>
        submitted today.

        <br />
        <br />

        Would you like me to summarize them?
      </div>
    </div>

  </div>

  {/* Input */}
  <div className="border-t border-white/10 p-4">
    <div className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2">

      <input
        type="text"
        placeholder="Ask anything..."
        className="flex-1 bg-transparent text-white placeholder:text-gray-400 outline-none"
      />

      <button className="rounded-lg bg-pink-600 p-2 transition hover:bg-pink-700">
        <Icon
          icon="solar:plain-bold"
          className="text-xl text-white"
        />
      </button>

      <button className="text-white">
        <Icon
          icon="solar:microphone-3-bold-duotone"
          className="text-3xl"
        />
      </button>
    </div>
  </div>
</aside>










      </main>
    </>
  );
}



























































// import { useState } from "react";
// import {
//   FileText,
//   Clock,
//   AlertTriangle,
//   CheckCircle2,
//   TrendingUp,
//   TrendingDown,
//   Sun,
//   Moon,
// } from "lucide-react";

// // Icon chip color = the one accent point per card. Everything else stays
// // neutral so the cards read cleanly on any host background.
// const accentStyles = {
//   indigo:
//     "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
//   amber:
//     "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
//   rose: "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400",
//   emerald:
//     "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
// };

// // Trend color is driven by sentiment, not the raw +/- sign, because a "+"
// // isn't always good news (e.g. more high-priority alerts).
// const sentimentStyles = {
//   positive: "text-emerald-600 dark:text-emerald-400",
//   negative: "text-rose-600 dark:text-rose-400",
//   neutral: "text-slate-500 dark:text-slate-400",
// };

// const stats = [
//   {
//     label: "Total reports",
//     value: "128",
//     icon: FileText,
//     accent: "indigo",
//     trend: { label: "+12%", direction: "up", sentiment: "neutral" },
//   },
//   {
//     label: "Pending reports",
//     value: "128",
//     icon: Clock,
//     accent: "amber",
//     trend: { label: "+6%", direction: "up", sentiment: "negative" },
//   },
//   {
//     label: "High priority alerts",
//     value: "12",
//     icon: AlertTriangle,
//     accent: "rose",
//     trend: { label: "+3", direction: "up", sentiment: "negative" },
//   },
//   {
//     label: "Resolved reports",
//     value: "82",
//     icon: CheckCircle2,
//     accent: "emerald",
//     trend: { label: "+6%", direction: "up", sentiment: "positive" },
//   },
// ];

// function StatCard({ label, value, icon: Icon, accent, trend }) {
//   const TrendIcon = trend.direction === "up" ? TrendingUp : TrendingDown;

//   return (
//     <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-300 dark:hover:border-zinc-700">
//       <div
//         className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${accentStyles[accent]}`}
//       >
//         <Icon size={20} strokeWidth={2} />
//       </div>

//       <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
//         {label}
//       </p>
//       <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
//         {value}
//       </p>

//       <div className="mt-2 flex items-center gap-1 text-sm">
//         <TrendIcon
//           size={14}
//           strokeWidth={2.5}
//           className={sentimentStyles[trend.sentiment]}
//         />
//         <span className={`font-medium ${sentimentStyles[trend.sentiment]}`}>
//           {trend.label}
//         </span>
//         <span className="text-slate-400 dark:text-slate-500">
//           from last week
//         </span>
//       </div>
//     </div>
//   );
// }

// export default function StatsSection() {
//   // isDark just drives this preview's toggle button — in your app, swap
//   // this for whatever already controls dark mode (theme provider, etc).
//   const [isDark, setIsDark] = useState(false);

//   return (
//     <div className={isDark ? "dark" : ""}>
//       <div className="rounded-2xl bg-slate-50 p-8 transition-colors duration-300 dark:bg-zinc-950">
//         <div className="mb-4 flex justify-end">
//           <button
//             onClick={() => setIsDark(!isDark)}
//             className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-slate-300 dark:hover:bg-zinc-800"
//           >
//             {isDark ? <Sun size={14} /> : <Moon size={14} />}
//             {isDark ? "Light" : "Dark"} preview
//           </button>
//         </div>

//         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           {stats.map((stat) => (
//             <StatCard key={stat.label} {...stat} />
//           ))}
//         </section>
//       </div>
//     </div>
//   );
// }





































// import { Statscard } from "../components
// import { Icon } from "@iconify/react";
// import { useState } from "react";






// export default function Dashboard() {

//   const [isOpen, setIsOpen] = useState(false);

//   return (


//     <>
//       <main className="">

// <section className="grid grid-cols-4 gap-6">
//   {stats.map((stat) => (
//     <StatsCard
//       key={stat.id}
//       title={stat.title}
//       value={stat.value}
//       change={stat.change}
//       icon={stat.icon}
//     />
//   ))}
// </section>







//         {/* ai Zone trigger button*/}
//         <div className="mt-10">

//           <button onClick={() => setIsOpen(true)} className="flex items-center gap-2 rounded-lg bg-pink-600 px-5 py-2.5 cursor-pointer justify-self-end font-medium text-white transition-all duration-200 hover:bg-pink-700 active:scale-95">
//             <Icon icon="solar:chat-round-dots-bold-duotone" className="text-xl" />
//             <span>Ask Tura</span>
//           </button>

//         </div>

//         {/* the ChatBot area */}
//         <aside
//   className={`fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col
//     border-l border-white/20 bg-slate-900/40 backdrop-blur-2xl
//     shadow-[0_8px_32px_rgba(0,0,0,0.35)]
//     transition-transform duration-300 ease-in-out
//     ${isOpen ? "translate-x-0" : "translate-x-full"}`}
//         >

//           {/* Header */}
//           <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 backdrop-blur-xl">
//             <div className="flex items-center gap-3">
//               <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pink-600 shadow-lg shadow-pink-500/30 text-white">
//                 <Icon
//                   icon="solar:chat-round-dots-bold-duotone"
//                   className="text-2xl"
//                 />
//               </div>

//               <div>
//                 <h2 className="font-semibold text-white">
//                   Ask Tura
//                 </h2>
//                 <p className="text-sm text-green-400">
//                   ● Online
//                 </p>
//               </div>
//             </div>

//             <button className="rounded-lg p-2 text-gray-300 transition hover:bg-white/10 hover:text-white">
//               <Icon
//                 onClick={() => setIsOpen(false)}
//                 icon="solar:close-circle-bold"
//                 className="text-2xl"
//               />
//             </button>
//           </div>

//           {/* Messages */}
//           <div className="flex-1 space-y-4 overflow-y-auto p-5">

//             {/* Bot */}
//             <div className="flex">
//               <div className="max-w-[80%] rounded-2xl rounded-tl-sm border border-pink-400/20 bg-pink-500/80 px-4 py-3 text-white backdrop-blur-md">
//                 👋 Hi! I'm Ask Tura.
//                 <br />
//                 How can I help you today?
//               </div>
//             </div>

//             {/* User */}
//             <div className="flex justify-end">
//               <div className="max-w-[80%] rounded-2xl rounded-tr-sm border border-white/10 bg-white/10 px-4 py-3 text-white backdrop-blur-md">
//                 I want to report an incident.
//               </div>
//             </div>

//           </div>

//           {/* Input */}
//           <div className="border-t border-white/10 bg-white/5 p-4 backdrop-blur-xl">
//             <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-3 py-2 backdrop-blur-lg">

//               <input
//                 type="text"
//                 placeholder="Type your message..."
//                 className="flex-1 bg-transparent text-white placeholder:text-gray-400 outline-none"
//               />

//               <button className="rounded-lg bg-pink-600 p-2 text-white transition hover:bg-pink-700 hover:shadow-lg hover:shadow-pink-500/30">
//                 <Icon
//                   icon="solar:plain-bold"
//                   className="text-xl cursor-pointer"
//                 />
//               </button>
//               <button className="">
//                 <Icon className="text-3xl text-white cursor-pointer" icon="solar:microphone-3-bold-duotone" />

//               </button>
//             </div>
//           </div>

//         </aside>



//       </main>



//     </>
//   )
// }



























































// import { useState } from "react";
// import {
//   FileText,
//   Clock,
//   AlertTriangle,
//   CheckCircle2,
//   TrendingUp,
//   TrendingDown,
//   Sun,
//   Moon,
// } from "lucide-react";

// // Icon chip color = the one accent point per card. Everything else stays
// // neutral so the cards read cleanly on any host background.
// const accentStyles = {
//   indigo:
//     "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
//   amber:
//     "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
//   rose: "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400",
//   emerald:
//     "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
// };

// // Trend color is driven by sentiment, not the raw +/- sign, because a "+"
// // isn't always good news (e.g. more high-priority alerts).
// const sentimentStyles = {
//   positive: "text-emerald-600 dark:text-emerald-400",
//   negative: "text-rose-600 dark:text-rose-400",
//   neutral: "text-slate-500 dark:text-slate-400",
// };

// const stats = [
//   {
//     label: "Total reports",
//     value: "128",
//     icon: FileText,
//     accent: "indigo",
//     trend: { label: "+12%", direction: "up", sentiment: "neutral" },
//   },
//   {
//     label: "Pending reports",
//     value: "128",
//     icon: Clock,
//     accent: "amber",
//     trend: { label: "+6%", direction: "up", sentiment: "negative" },
//   },
//   {
//     label: "High priority alerts",
//     value: "12",
//     icon: AlertTriangle,
//     accent: "rose",
//     trend: { label: "+3", direction: "up", sentiment: "negative" },
//   },
//   {
//     label: "Resolved reports",
//     value: "82",
//     icon: CheckCircle2,
//     accent: "emerald",
//     trend: { label: "+6%", direction: "up", sentiment: "positive" },
//   },
// ];

// function StatCard({ label, value, icon: Icon, accent, trend }) {
//   const TrendIcon = trend.direction === "up" ? TrendingUp : TrendingDown;

//   return (
//     <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-300 dark:hover:border-zinc-700">
//       <div
//         className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${accentStyles[accent]}`}
//       >
//         <Icon size={20} strokeWidth={2} />
//       </div>

//       <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
//         {label}
//       </p>
//       <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
//         {value}
//       </p>

//       <div className="mt-2 flex items-center gap-1 text-sm">
//         <TrendIcon
//           size={14}
//           strokeWidth={2.5}
//           className={sentimentStyles[trend.sentiment]}
//         />
//         <span className={`font-medium ${sentimentStyles[trend.sentiment]}`}>
//           {trend.label}
//         </span>
//         <span className="text-slate-400 dark:text-slate-500">
//           from last week
//         </span>
//       </div>
//     </div>
//   );
// }

// export default function StatsSection() {
//   // isDark just drives this preview's toggle button — in your app, swap
//   // this for whatever already controls dark mode (theme provider, etc).
//   const [isDark, setIsDark] = useState(false);

//   return (
//     <div className={isDark ? "dark" : ""}>
//       <div className="rounded-2xl bg-slate-50 p-8 transition-colors duration-300 dark:bg-zinc-950">
//         <div className="mb-4 flex justify-end">
//           <button
//             onClick={() => setIsDark(!isDark)}
//             className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-slate-300 dark:hover:bg-zinc-800"
//           >
//             {isDark ? <Sun size={14} /> : <Moon size={14} />}
//             {isDark ? "Light" : "Dark"} preview
//           </button>
//         </div>

//         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           {stats.map((stat) => (
//             <StatCard key={stat.label} {...stat} />
//           ))}
//         </section>
//       </div>
//     </div>
//   );
// }