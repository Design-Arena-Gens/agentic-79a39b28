const colorBand = [
  "from-ki-crimson/70 via-ki-gold/30 to-transparent",
  "from-sky-electric/70 via-white/20 to-transparent",
  "from-ki-gold/70 via-ki-crimson/30 to-transparent"
];

export default function PowerStack({ fighter, index }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-black/70 via-black/20 to-black/70 p-6 transition duration-500 hover:-translate-y-2 hover:border-sky-electric/40">
      <div
        className={`absolute inset-0 bg-gradient-to-tr ${colorBand[index % colorBand.length]} opacity-0 transition duration-500 group-hover:opacity-40`}
      />
      <div className="relative flex h-full flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-battle text-xs uppercase tracking-[0.5em] text-slate-400">
            {fighter.title}
          </span>
          <h2 className="font-battle text-2xl uppercase text-white">
            {fighter.name}
          </h2>
        </div>
        <div className="relative flex flex-col gap-3">
          {fighter.aura.map((ability) => (
            <div
              key={ability}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-xs uppercase tracking-[0.3em] text-slate-200/90 transition duration-500 group-hover:border-ki-gold/30 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(18,255,247,0.25)]"
            >
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-ki-gold via-sky-electric to-ki-crimson opacity-60" />
              <span className="pl-4">{ability}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
