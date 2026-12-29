import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { CaseLayout, Summary } from "@/components/case";
import { Labeled, Phone } from "@/components/mockups";
import { PhoneVideo } from "@/components/phone-video";

export const metadata: Metadata = {
  title: "FirstLight, your morning as a story",
  description: "FirstLight turns Apple Watch data into a one-minute morning story and explains every number it shows. A solo project, built in SwiftUI with HealthKit in 8 days while learning to code.",
};

const SKY = "#1F2A5A";
const DAWN = "#FFC98B";
const INK = "#1A1A1A";

/**
 * One hour of the morning. The case study is a sunrise: every panel starts where the last one ends,
 * so the sky gets lighter as you scroll, like the stories in the app.
 */
function Hour({ id, time, title, italic, from, to, light, sunrise, children }: {
  id: string;
  time: string;
  title: string;
  italic: string;
  from: string;
  to: string;
  light?: boolean;
  /** The sun peeking over the bottom edge: the horizon where the page turns from night to day. */
  sunrise?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} style={{ position: "relative", overflow: "hidden", padding: "clamp(28px, 5vw, 64px) clamp(20px, 4vw, 56px)", paddingBottom: sunrise ? "clamp(120px, 12vw, 170px)" : undefined, background: `linear-gradient(180deg, ${from}, ${to})`, color: light ? INK : "#FFFFFF", gap: 28 }}>
      {sunrise && (
        <span aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: 0, width: "clamp(200px, 22vw, 300px)", aspectRatio: "1", transform: "translate(-50%, 50%)", borderRadius: "50%", background: "radial-gradient(circle, #FFF3D6 0%, #FFC98B 70%)", boxShadow: "0 0 80px 30px rgba(255, 201, 139, .45)" }} />
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", color: light ? INK : "#C9CCE8" }}>{time}</span>
        <h2 style={{ fontWeight: 800, fontSize: "clamp(32px, 3.6vw, 52px)", letterSpacing: "-0.045em", lineHeight: 1.02 }}>{title} <span className="serif">{italic}</span></h2>
      </div>
      {children}
    </section>
  );
}

const lead = { fontSize: "clamp(18px, 1.5vw, 21px)", lineHeight: 1.5, maxWidth: "52ch" } as const;

export default function FirstLightCase() {
  return (
    <CaseLayout
      meta="02 — FirstLight · iOS app and widgets · Apple Developer Academy · 2026"
      title={["Same sleep.", <>Three different <span className="serif" style={{ letterSpacing: "-0.03em" }}>verdicts.</span></>]}
      lede="FirstLight turns your Apple Watch data into a one-minute morning story, and explains every number it shows. A solo project, built in SwiftUI in 8 days while learning to code with AI as my tutor."
      hero={
        <div className="stage" style={{ borderRadius: 6, background: `radial-gradient(70% 60% at 50% 100%, rgba(255, 201, 139, .35), rgba(255, 201, 139, 0) 70%), linear-gradient(180deg, #0B1026 0%, ${SKY} 70%, #3D4A80 100%)`, color: "#FFFFFF", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "clamp(24px, 6vw, 96px)", padding: "56px 24px" }}>
          <Phone lift priority img={{ src: "/images/firstlight/today.jpg", alt: "FirstLight Today screen in dark mode: readiness 64, Balanced, with reason chips, today’s plan and Today so far", width: 603, height: 1311 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 320 }}>
            <Image src="/images/firstlight/app-icon.png" alt="FirstLight app icon" width={1024} height={1024} sizes="88px" style={{ width: 88, height: 88, borderRadius: 20 }} />
            <span className="serif" style={{ fontSize: "clamp(34px, 3.4vw, 48px)", lineHeight: 1 }}>Your morning, as a story.</span>
            <span style={{ fontSize: 17, lineHeight: 1.5, opacity: 0.85 }}>Last night, your body, how you feel and a plan for today. Then a number you can actually explain.</span>
          </div>
        </div>
      }
      facts={[
        { term: "My role", value: "Solo project · research, product design and SwiftUI, learning to code with AI as a tutor" },
        { term: "Timeline", value: "8 days · 23 commits · Apple Developer Academy, Naples" },
        { term: "Built with", value: "SwiftUI · HealthKit (read and write) · Swift Charts · WidgetKit · UserNotifications" },
        { term: "Status", value: <a href="https://testflight.apple.com/join/q8ktm6JJ" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>TestFlight beta</a> },
      ]}
      toc={[
        { id: "summary", label: "In 30 seconds" },
        { id: "problem", label: "04:00 · The problem" },
        { id: "verdicts", label: "05:30 · Three verdicts" },
        { id: "story", label: "06:15 · The story" },
        { id: "score", label: "06:45 · The score" },
        { id: "decisions", label: "07:00 · Decisions" },
        { id: "ai", label: "07:12 · Where I said no" },
        { id: "beyond", label: "07:30 · Beyond the app" },
        { id: "goal", label: "08:00 · A goal" },
        { id: "learned", label: "First light" },
      ]}
      next={{ href: "/work/memori", label: "Next case · 03", title: <>Memori, <span className="serif">a native journal</span></>, style: { background: "var(--lilac)" } }}
    >
      <Summary
        accent={SKY}
        items={[
          ["The problem", "My recovery app gave me 34 out of 100, while every metric it showed me said “Normal”."],
          ["What I did", "I took three health apps apart with my own data, then designed FirstLight and built it in SwiftUI with HealthKit."],
          ["The key decision", "Every number explains itself: tap the score and see what added up."],
          ["The result", <>A TestFlight beta, and voted <b>Thoughtful Explorer</b> and <b>Knowledge Sharer</b> by the 10 peers I presented it to.</>],
        ]}
      />

      {/* The sunrise: one continuous sky, from night to day. */}
      <div style={{ display: "flex", flexDirection: "column", borderRadius: 6, overflow: "hidden" }}>

        <Hour id="problem" time="04:00" title="A number with" italic="no why." from="#05070F" to="#0B1026">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 20 }}>
              <span className="num" style={{ fontSize: "clamp(140px, 20vw, 260px)", lineHeight: 1, letterSpacing: "0.01em", color: "#FF6B6B" }}>34</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["Sleep", "Fatigue", "HRV"].map((m) => (
                  <span key={m} style={{ padding: "6px 12px", borderRadius: 99, background: "#B5E8C8", color: INK, fontSize: 15, fontWeight: 700 }}>✓ {m} · Normal</span>
                ))}
              </div>
              <p style={lead}>My Body State score one morning. Every metric said normal. Nothing said why.</p>
            </div>
            <div style={{ flex: "0 1 260px", display: "flex", justifyContent: "center" }}>
              <Phone img={{ src: "/images/firstlight/bodystate-34.jpg", alt: "Body State showing an overall score of 34, while Sleep, Fatigue and Sleep HRV are all marked Normal", width: 603, height: 1311 }} />
            </div>
          </div>
        </Hour>

        <Hour id="verdicts" time="05:30" title="Same sleep, three" italic="verdicts." from="#0B1026" to="#1C2350">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 28 }}>
            {[
              { icon: "bodystate", app: "Body State", verdict: <span style={{ display: "flex", alignItems: "baseline", gap: 10 }}><span className="num" style={{ fontSize: "clamp(72px, 7vw, 104px)", lineHeight: 1, letterSpacing: "0.01em", color: "#FF6B6B" }}>55</span><span style={{ fontSize: 22, fontWeight: 700, color: "#C9CCE8" }}>/ 100</span></span>, sleep: "6h 26m", lesson: "Taught me context: every number against your last 21 days." },
              { icon: "gentler", app: "Gentler Streak", verdict: <span className="serif" style={{ fontSize: "clamp(34px, 3.2vw, 46px)", lineHeight: 1.12, color: "#FF9A52" }}>“Great day to push forward”</span>, sleep: "6h 25m", lesson: "Taught me tone: a friend, not a doctor." },
              { icon: "applehealth", app: "Apple Health", verdict: <span style={{ display: "flex", alignItems: "baseline", gap: 10 }}><span className="num" style={{ fontSize: "clamp(72px, 7vw, 104px)", lineHeight: 1, letterSpacing: "0.01em", color: "#64D2FF" }}>82</span><span style={{ fontSize: 22, fontWeight: 700, color: "#C9CCE8" }}>High</span></span>, sleep: "6h 27m", lesson: "Taught me hierarchy: one sentence first, then the chart." },
            ].map((a) => (
              <div key={a.app} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Image src={`/images/firstlight/icon-${a.icon}.png`} alt="" width={220} height={220} sizes="48px" style={{ width: 48, height: 48 }} />
                  <span style={{ fontSize: 17, fontWeight: 700 }}>{a.app}</span>
                </span>
                <span style={{ minHeight: "clamp(80px, 8vw, 110px)", display: "flex", alignItems: "flex-end" }}>{a.verdict}</span>
                <span style={{ fontSize: 15, fontWeight: 600, color: "#C9CCE8" }}>{a.sleep} of sleep</span>
                <span style={{ fontSize: 16, lineHeight: 1.45 }}>{a.lesson}</span>
              </div>
            ))}
          </div>
          <p style={lead}>The Watch saves everything to HealthKit. Every app reads the same data, and decides what it means.</p>
        </Hour>

        <Hour id="story" time="06:15" title="Learning to animate," italic="Wrapped-style." from="#1C2350" to="#3D4A80">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
            <div style={{ flex: "0 1 280px", display: "flex", justifyContent: "center" }}>
              <PhoneVideo lift src="/video/firstlight-story.mp4" poster="/video/firstlight-story.jpg" label="FirstLight morning story: last night’s sleep stages draw themselves while the sun rises, then morning vitals, an energy check-in and a plan for the day" />
            </div>
            <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 18 }}>
              <p style={lead}>I wanted to code this one myself, and learn what scared me most: full-screen stories like Spotify Wrapped. I started with a practice screen, Sunrise Lab, one animation at a time.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {[["MeshGradient", "the sky"], ["PhaseAnimator", "the sun"], ["Swift Charts", "the night drawing itself"], ["From scratch", "the progress bar"]].map(([k, v]) => (
                  <span key={k} style={{ padding: "8px 14px", borderRadius: 99, background: "rgba(255, 255, 255, .12)", fontSize: 15 }}><b>{k}</b> · {v}</span>
                ))}
              </div>
            </div>
          </div>
        </Hour>

        <Hour id="score" time="06:45" title="Tap the score," italic="see why." from="#3D4A80" to="#6B5A8E" sunrise>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 20, rowGap: 12, alignItems: "baseline" }}>
                {[["+44", "heart"], ["+28", "sleep"], ["−8", "training load"]].map(([n, l]) => (
                  <span key={l} style={{ display: "contents" }}>
                    <span className="num" style={{ fontSize: "clamp(48px, 5vw, 72px)", lineHeight: 1.1, letterSpacing: "0.03em", textAlign: "right", color: n.startsWith("+") ? "#BBCAF1" : "#FFD8B5" }}>{n}</span>
                    <span style={{ fontSize: 18, fontWeight: 600 }}>{l}</span>
                  </span>
                ))}
                <span aria-hidden="true" style={{ gridColumn: "1 / -1", height: 2, background: "rgba(255, 255, 255, .5)" }} />
                <span className="num" style={{ fontSize: "clamp(48px, 5vw, 72px)", lineHeight: 1.1, letterSpacing: "0.03em", textAlign: "right" }}>64</span>
                <span style={{ fontSize: 18, fontWeight: 600 }}>Balanced, today</span>
              </div>
              <p style={lead}>The breakdown comes from the same maths as the score, so the two can never disagree. And the app writes too: your check-in goes back to Apple Health.</p>
            </div>
            <div style={{ flex: "0 1 280px", display: "flex", justifyContent: "center" }}>
              <PhoneVideo lift src="/video/firstlight-today.mp4" poster="/video/firstlight-today.jpg" label="FirstLight Today: tapping the readiness score opens the last 7 days and what made today’s score, then scrolling through sleep, stress, fatigue and cardio fitness" />
            </div>
          </div>
        </Hour>

        <Hour id="decisions" time="07:00" title="Tested, then" italic="trimmed." from="#C98A9C" to="#E79A85" light>
          <figure style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div className="zoom" style={{ borderRadius: 6, overflow: "hidden", background: "#0E0F14" }}>
              <Image src="/images/firstlight/before-after.jpg" alt="Before: a card with a long paragraph explaining the score. After: the score with short reason chips, and a separate card with today’s plan" width={1920} height={1080} sizes="(max-width: 900px) 100vw, 900px" style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <figcaption style={{ fontSize: 16, lineHeight: 1.45 }}>Classmates said “too much text”. The paragraph became tags, the suggestion became your plan.</figcaption>
          </figure>
          <div className="grid-auto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" }}>
            <div className="card" style={{ background: "rgba(255, 255, 255, .55)" }}><span className="kicker">The widget never reads HealthKit</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>On a locked iPhone it can’t. The app shares a small snapshot through an App Group; the widget only draws it.</span></div>
            <div className="card" style={{ background: "rgba(255, 255, 255, .55)" }}><span className="kicker">4.1 → 6.4:1 contrast</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>Grey text with transparency failed in dark mode. Every text colour is solid now.</span></div>
          </div>
        </Hour>

        <Hour id="ai" time="07:12" title="Where I" italic="said no." from="#E79A85" to="#F7B884" light>
          <p style={lead}>I learned SwiftUI with AI as a tutor. It suggested showing the vitals as cards by default. I chose a list.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(16px, 5vw, 64px)", justifyContent: "center" }}>
            <Labeled label="AI suggested · Cards" note="Four big tiles with the same weight as your state and your plan.">
              <Phone img={{ src: "/images/firstlight/vitals-cards.jpg", alt: "Today in dark mode with the vitals as four cards: HRV 40, Resting HR, Stress 27 and Fatigue 19", width: 603, height: 1312 }} />
            </Labeled>
            <Labeled label="I chose · List" note="Today reads top to bottom: how you are, what to do, the details.">
              <Phone img={{ src: "/images/firstlight/vitals-list.jpg", alt: "Today in dark mode with the vitals as a compact list: HRV, Resting HR, Stress and Fatigue, each with its value and status", width: 603, height: 1312 }} />
            </Labeled>
          </div>
        </Hour>

        <Hour id="beyond" time="07:30" title="Beyond the" italic="app." from="#F7B884" to={DAWN} light>
          <p style={lead}>When the Watch syncs your sleep, FirstLight wakes in the background: it refreshes the widget and sends one notification a day.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(16px, 5vw, 64px)", justifyContent: "center" }}>
            <Labeled label="Home Screen" note="The real widget. The sun sits higher the more recovered you are.">
              <Phone img={{ src: "/images/firstlight/widget-home.jpg", alt: "iPhone home screen with the FirstLight medium widget: 64 Balanced, Keep it moderate, with reason chips", width: 603, height: 1312 }} />
            </Labeled>
            <Labeled label="Lock Screen" note="Design: the readiness ring, the plan and the morning notification.">
              <Phone img={{ src: "/images/firstlight/lock-screen.png", alt: "Lock screen design: Recovered 72 next to the date, a readiness ring, the plan, and a notification saying You’re recovered", width: 402, height: 874 }} />
            </Labeled>
          </div>
        </Hour>

        <Hour id="goal" time="08:00" title="A goal, not a" italic="verdict." from={DAWN} to="#FFE9C4" light>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px clamp(24px, 4vw, 48px)", alignItems: "flex-end" }}>
            <span style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={{ fontSize: 15, fontWeight: 800 }}>Before · a verdict</span>
              <span className="num" style={{ fontSize: "clamp(96px, 11vw, 150px)", lineHeight: 1, letterSpacing: "0.02em", color: "#6E5544" }}>49</span>
              <span style={{ fontSize: 15, fontWeight: 600 }}>my “fitness age”</span>
            </span>
            <span aria-hidden="true" style={{ fontSize: "clamp(40px, 4vw, 56px)", fontWeight: 800, lineHeight: 1, paddingBottom: "clamp(48px, 5vw, 64px)" }}>→</span>
            <span style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={{ fontSize: 15, fontWeight: 800 }}>After · a next step</span>
              <span className="num" style={{ fontSize: "clamp(96px, 11vw, 150px)", lineHeight: 1, letterSpacing: "0.02em", color: SKY }}>5.6</span>
              <span style={{ fontSize: 15, fontWeight: 600 }}>to typical for my age</span>
            </span>
          </div>
          <p style={lead}>Real reference data (FRIEND, Mayo Clinic Proceedings) told me I had the body of a 49-year-old. True, and nothing I could do with it. <b>Correct data can still feel bad:</b> compare people with themselves, and always give them a next step.</p>
        </Hour>

        <Hour id="learned" time="☀ First light" title="What I" italic="learned." from="#FFE9C4" to="#FFF5DD" light>
          <div className="grid-auto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" }}>
            <div className="card" style={{ background: SKY, color: "#FFFFFF" }}><span className="kicker" style={{ color: "#F8E297" }}>Thoughtful Explorer</span><span style={{ fontSize: 15, lineHeight: 1.45 }}>Meaningful exploration and deconstruction, turned into learning goals and technical decisions.</span></div>
            <div className="card" style={{ background: SKY, color: "#FFFFFF" }}><span className="kicker" style={{ color: "#B5E8C8" }}>Knowledge Sharer</span><span style={{ fontSize: 15, lineHeight: 1.45 }}>A technical insight shared in a way that helped others learn something new.</span></div>
          </div>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Both voted by the 10 peers I presented FirstLight to.</span>
          <p style={lead}>My first app built end to end: HealthKit reads and writes, a widget, background notifications and Wrapped-style animations. Next: a smarter baseline, a sleep score, and FirstLight on the Apple Watch.</p>
          <p className="serif" style={{ fontSize: "clamp(30px, 3.4vw, 48px)", lineHeight: 1.05, color: SKY }}>Your Apple Watch already knows how you slept. FirstLight helps you understand it.</p>
          <a href="https://testflight.apple.com/join/q8ktm6JJ" target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start", padding: "14px 22px", borderRadius: 999, background: SKY, color: "#FFFFFF", fontWeight: 700, fontSize: 16, textDecoration: "none" }}>Try it on TestFlight ↗</a>
        </Hour>
      </div>
    </CaseLayout>
  );
}
