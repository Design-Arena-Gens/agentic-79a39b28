export default function EpisodeCard({ episode }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 px-6 py-8 transition duration-500 hover:-translate-y-2 hover:border-ki-gold/40 hover:shadow-[0_25px_60px_-25px_rgba(18,255,247,0.4)]">
      <div className={`absolute inset-0 bg-gradient-to-br ${episode.color} opacity-0 transition duration-500 group-hover:opacity-40`} />
      <div className="absolute -top-10 right-8 h-36 w-36 rounded-full border border-white/20 opacity-0 transition duration-500 group-hover:animate-energy-pulse group-hover:opacity-60" />
      <div className="relative flex flex-col gap-3">
        <span className="font-battle text-xs uppercase tracking-[0.4em] text-slate-300">
          {episode.subtitle}
        </span>
        <h3 className="font-battle text-2xl uppercase text-white drop-shadow-[0_0_12px_rgba(20,255,255,0.4)]">
          {episode.title}
        </h3>
        <p className="text-sm text-slate-200/90 leading-relaxed">
          {episode.synopsis}
        </p>
        <span className="mt-4 inline-flex max-w-fit items-center gap-2 rounded-full border border-sky-electric/40 px-4 py-1 font-battle text-[0.6rem] uppercase tracking-[0.35em] text-sky-electric/90">
          {episode.highlight}
        </span>
      </div>
    </article>
  );
}
