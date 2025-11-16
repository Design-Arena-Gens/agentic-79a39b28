import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import EnergyGlyph from "../components/EnergyGlyph";
import EpisodeCard from "../components/EpisodeCard";
import PowerStack from "../components/PowerStack";

const episodes = [
  {
    title: "Arc of the Celestial Rift",
    subtitle: "Episode 126 · The Clash Beyond Fate",
    synopsis:
      "Kairo unleashes the Forbidden Harmonics as nova storms ignite the heavens. Aurora counters with a Radiant Spiral Flash, ripping dimensions asunder.",
    color: "from-ki-gold/60 to-sky-electric/20",
    highlight: "Nova Storm Counter"
  },
  {
    title: "Draconis Resurgence",
    subtitle: "Episode 127 · Legacy of the Dragon King",
    synopsis:
      "Aether dragons roar awake, forging plasma lances that bend the stars. The titan Ryuujin resurrects, leveling mountains with a single roar.",
    color: "from-ki-crimson/70 to-ki-gold/30",
    highlight: "Ryuujin Awakens"
  },
  {
    title: "Celestial Gate Breach",
    subtitle: "Episode 128 · Infinity Drive Limit Break",
    synopsis:
      "Arcane sigils fracture the cosmos as the Gate of Aeons shatters. Kairo's aura eclipses the sun, igniting the Zero-Point Horizon Fist.",
    color: "from-sky-electric/40 to-ki-crimson/20",
    highlight: "Zero-Point Horizon"
  }
];

const fighters = [
  {
    name: "Kairo Renstra",
    title: "Nova Vanguard",
    aura: ["Hyper Nova Flux", "Zero-Point Horizon", "Astral Cyclone Burst"]
  },
  {
    name: "Aurora Tenrai",
    title: "Radiant Keeper",
    aura: ["Spiral Flash Cannon", "Prismatic Aegis", "Luminous Shatterkick"]
  },
  {
    name: "Ryuujin Prime",
    title: "Ancient Dragon Titan",
    aura: ["Celestial Dragon Roar", "Plasma Cataclysm", "Chromatic Rift Slash"]
  }
];

export default function Home() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % 360);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const glyphSeed = useMemo(
    () => fighters.map((fighter) => fighter.name.length * fighters.length),
    []
  );

  return (
    <>
      <Head>
        <title>Celestial Rift - Battle Tribute</title>
      </Head>
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-slate-950 to-black text-white">
        <div className="film-grain" />
        <main className="relative z-20">
          <section className="scanline-overlay relative flex min-h-screen flex-col items-center justify-center gap-12 px-6 py-20">
            <div className="absolute inset-0">
              <div className="absolute -top-32 left-[-10%] h-[520px] w-[520px] rounded-full bg-ki-crimson/40 blur-[120px]" />
              <div className="absolute -bottom-28 right-[-5%] h-[420px] w-[420px] rounded-full bg-sky-electric/40 blur-[120px]" />
              <div className="absolute left-1/2 top-1/2 h-[90%] w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-[48px] border border-white/10 bg-black/20 backdrop-blur-xl" />
            </div>

            <div className="relative flex w-full max-w-6xl flex-col items-center gap-10 text-center">
              <span className="tracking-[0.5em] text-xs uppercase text-sky-electric/80">
                Hyper Battle Tribute
              </span>
              <h1 className="font-battle text-6xl font-bold uppercase leading-tight text-white drop-shadow-[0_0_18px_rgba(18,255,247,0.45)] md:text-7xl">
                Celestial Rift: <span className="text-ki-gold">Infinity Drive</span>
              </h1>
              <p className="max-w-3xl text-base text-slate-200 md:text-lg">
                Feel the surge of 90s battle anime energy with razor-sharp line art, blazing auras, and kinetic camera shake.
                Every panel crackles with power levels breaking limits, film grain grit, and electrifying speed lines.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-6">
                <button className="relative overflow-hidden rounded-full border border-ki-gold/60 px-8 py-3 font-battle text-sm uppercase tracking-[0.3em] text-ki-gold shadow-[0_0_24px_rgba(249,212,35,0.4)] transition duration-300 hover:animate-energy-pulse hover:border-ki-gold hover:text-white">
                  Initiate Battle Replay
                  <span className="absolute inset-0 -skew-x-[20deg] animate-slash-burst bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0" />
                </button>
                <button className="rounded-full border border-sky-electric/60 px-8 py-3 font-battle text-sm uppercase tracking-[0.3em] text-sky-electric transition duration-300 hover:animate-energy-pulse hover:border-sky-electric hover:text-white">
                  Enter Hyperbolic Vault
                </button>
              </div>
            </div>

            <div className="relative flex w-full max-w-5xl flex-col gap-10 px-4">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {fighters.map((fighter, idx) => (
                  <PowerStack key={fighter.name} fighter={fighter} index={idx} />
                ))}
              </div>
              <div className="relative h-48 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-ki-crimson/20 via-transparent to-sky-electric/20 p-6 font-battle uppercase tracking-[0.4em] text-white md:h-40">
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-ki-gold via-ki-crimson to-sky-electric" />
                <div className="absolute inset-0 animate-camera-shake bg-transparent opacity-10 mix-blend-screen" />
                <div className="relative flex h-full items-center justify-between">
                  <div className="flex flex-col gap-2 text-xs md:text-sm">
                    <span className="text-sky-electric">Battle Telemetry</span>
                    <span className="text-ki-gold">Aura Amplitude: {120 + frame} · Rift Resonance: {86 + frame % 10}</span>
                    <span className="text-slate-200">Impact Ratio: {(Math.sin(frame / 16) * 40 + 160).toFixed(2)}%</span>
                  </div>
                  <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-white/30 bg-black/50">
                    <EnergyGlyph seed={glyphSeed} frame={frame} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="relative z-20 bg-gradient-to-b from-black via-slate-950 to-black px-6 py-24">
            <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
              {episodes.map((episode) => (
                <EpisodeCard key={episode.title} episode={episode} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
