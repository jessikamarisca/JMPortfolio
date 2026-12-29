import type { Metadata } from "next";
import Image from "next/image";
import { CaseH2, CaseLayout, Summary } from "@/components/case";
import { Labeled, Phone } from "@/components/mockups";
import { PhoneVideo } from "@/components/phone-video";

export const metadata: Metadata = {
  title: "Gut Check, decide with your gut",
  description: "Gut Check helps people decide: Reflect for big decisions, with AI-written what-if questions and a walk, and Turbo for small ones, a game of seconds. Designed and built in 4 weeks at the Apple Developer Academy.",
};

const ELECTRIC = "#3939FF";
const GOLD = "#EFCB55";
const NIGHT = "#0B0B0F";

export default function GutCheckCase() {
  return (
    <CaseLayout
      meta="01 — Gut Check · iOS and watchOS app · Apple Developer Academy · 2026"
      title={["A coin flip gives you an answer.", <>Your reaction tells you <span className="serif" style={{ letterSpacing: "-0.03em" }}>what you wanted.</span></>]}
      lede="Gut Check helps people decide with a little help from their gut: Reflect for the big decisions, with AI-written what-if questions and a walk, and Turbo for the small ones, a game that lasts seconds."
      hero={
        <div className="stage" style={{ borderRadius: 6, background: NIGHT, color: "#FFFFFF", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "clamp(24px, 6vw, 96px)", padding: "56px 24px" }}>
          <Phone lift priority img={{ src: "/images/gutcheck/home.jpg", alt: "Gut Check home screen: How do you want to decide? with a blue Reflect card and a yellow Turbo card, each with its mascot", width: 603, height: 1312 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 320 }}>
            <Image src="/images/gutcheck/icon.png" alt="Gut Check app icon" width={1024} height={1024} sizes="88px" style={{ width: 88, height: 88, borderRadius: 20 }} />
            <span className="serif" style={{ fontSize: "clamp(34px, 3.4vw, 48px)", lineHeight: 1 }}>Two ways to decide.</span>
            <span style={{ fontSize: 17, lineHeight: 1.5, opacity: 0.85 }}>Reflect when you need time to think. Turbo when you just need to choose.</span>
          </div>
        </div>
      }
      facts={[
        { term: "My role", value: "Product designer · designed the whole app and its mascots, and designed and coded Turbo mode in SwiftUI" },
        { term: "Team", value: "Why Not Studio · 5 people (Kowsar, Isabel, Andrea, Luca and me), Apple Developer Academy, Naples" },
        { term: "Built with", value: "SwiftUI · Foundation Models · Speech · WatchKit · Live Activities" },
        { term: "Status", value: <><a href="https://testflight.apple.com/join/psAknf9p" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>TestFlight beta</a> · App Store next</> },
      ]}
      toc={[
        { id: "summary", label: "In 30 seconds" },
        { id: "research", label: "The problem" },
        { id: "modes", label: "Two modes" },
        { id: "ai", label: "Reflect and AI" },
        { id: "turbo", label: "Turbo" },
        { id: "safety", label: "Safe by design" },
        { id: "call", label: "The hardest call" },
        { id: "learned", label: "What we learned" },
      ]}
      next={{ href: "/work/firstlight", label: "Next case · 02", title: <>FirstLight, <span className="serif">your morning as a story</span></>, style: { background: "#1F2A5A", color: "#FFFFFF" } }}
    >
      <Summary
        accent={ELECTRIC}
        items={[
          ["The problem", "Deciding is overwhelming. And a coin flip doesn’t help because of what it says, but because of how you feel when you see it."],
          ["What we did", "A focused app in 4 weeks: research on decision-making, 7 interviews, a survey and 7 usability tests. Then Figma, mascots and SwiftUI."],
          ["The key decision", "Two modes for two kinds of decisions, and AI only where it makes the app better: writing what-if questions about your own dilemma."],
          ["The result", "A working beta on TestFlight, and strong feedback from mentors and peers encouraging us to ship it to the App Store."],
        ]}
      />

      <section id="research" className="reveal">
        <CaseH2 n="02" italic="problem">The</CaseH2>
        <p className="quote" style={{ fontSize: "clamp(28px, 3vw, 42px)", lineHeight: 1.1 }}>Nobody cares what the coin says. <span style={{ color: ELECTRIC }}>They care how they feel when they see it.</span></p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
          {[["7", "interviews"], ["7", "usability tests"], ["4", "weeks"]].map(([n, l]) => (
            <div key={l} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="num" style={{ fontSize: "clamp(56px, 6vw, 96px)", letterSpacing: "-0.06em" }}>{n}</span>
              <span style={{ fontSize: 16, fontWeight: 600 }}>{l}</span>
            </div>
          ))}
        </div>
        <p className="body">We had four weeks to make a focused app, and we picked something everyone struggles with: deciding. We read about decision-making, ran 7 interviews and a survey, and kept hearing the same things.</p>
        <div className="grid-auto">
          <div className="card"><span className="kicker">01 · The reaction is the answer</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>People flip a coin, then feel relieved or disappointed. That feeling, not the coin, tells them what they wanted.</span></div>
          <div className="card"><span className="kicker">02 · Less time makes it easier</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>With small decisions, a deadline stops the back and forth. People choose faster and second-guess less.</span></div>
          <div className="card"><span className="kicker">03 · Big ones need distance</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>Imagining what-if scenarios, going for a walk or sleeping on it helped people with the decisions that matter.</span></div>
        </div>
      </section>

      <section id="modes" className="reveal">
        <CaseH2 n="03" italic="decisions">Two modes for two kinds of</CaseH2>
        <p className="body">Not every decision deserves the same effort. Moving abroad is too big for a coin flip; dinner tonight is too small for a pros-and-cons list. So Gut Check has two modes, each built on a piece of research.</p>
        <div className="grid-auto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          <div className="card" style={{ background: ELECTRIC, color: "#FFFFFF" }}>
            <span className="kicker">Reflect · Big decisions</span>
            <span className="serif" style={{ fontSize: 34, lineHeight: 1.05 }}>Take your time.</span>
            <span style={{ fontSize: 16, lineHeight: 1.45 }}>Say or type your dilemma, pick a lens (Mixed, Best case or Worst case) and answer six Yes/No what-if cards. Then take a walk or sleep on it before you decide.</span>
            <span style={{ fontSize: 14, opacity: 0.85 }}>Built on “consider the opposite” to reduce bias · Lord, Lepper &amp; Preston (1984)</span>
          </div>
          <div className="card" style={{ background: GOLD, color: "#17130A" }}>
            <span className="kicker">Turbo · Small decisions</span>
            <span className="serif" style={{ fontSize: 34, lineHeight: 1.05 }}>Sometimes, just choose.</span>
            <span style={{ fontSize: 16, lineHeight: 1.45 }}>Type a few options and play a round that lasts seconds. Tap to save the ones you can’t lose, let the rest pop, and notice how you feel about what’s left.</span>
            <span style={{ fontSize: 14, opacity: 0.85 }}>Built on reducing time and following your first reaction · Isler &amp; Yilmaz (2023)</span>
          </div>
        </div>
        <p style={{ fontSize: "clamp(22px, 2vw, 28px)", fontWeight: 600, letterSpacing: "-0.02em" }}>Deciding is serious. The app didn’t have to be.</p>
        <p className="body">I designed every screen and the mascots. Our first prototypes were light screens with two versions of the mascots. They became the Decision Buddies: a small cast for every mood of a decision, from best case to worst case. They take some of the weight off, and turn deciding into something closer to a game.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 12, alignItems: "stretch" }}>
          <figure style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div className="stage" style={{ borderRadius: 6, background: "var(--paper-2)", display: "flex", justifyContent: "center", padding: 24, flex: 1 }}>
              <Phone img={{ src: "/images/gutcheck/early-prototype.png", alt: "Early prototype: a light welcome screen with the Gut Check logo and two mascots", width: 402, height: 874 }} />
            </div>
            <figcaption className="small">Early prototype: light screens, first mascots.</figcaption>
          </figure>
          <figure style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div className="zoom" style={{ borderRadius: 6, overflow: "hidden", background: "#FBEFEC", flex: 1 }}>
              <Image src="/images/gutcheck/decision-buddies.jpg" alt="The Decision Buddies: sixteen fluffy 3D mascots in purple, yellow, orange and blue, each showing a different mood" width={1720} height={1890} sizes="(max-width: 900px) 60vw, 520px" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <figcaption className="small">The Decision Buddies: mixed emotions, best case, worst case, still doubtful.</figcaption>
          </figure>
        </div>
      </section>

      <section id="ai" className="reveal">
        <CaseH2 n="04" italic="place">Reflect: AI that earns its</CaseH2>
        <p className="body">Reflect is the mode for big decisions, like moving abroad. It asks you what-if questions about your own dilemma, and this is where AI comes in.</p>
        <p className="quote" style={{ fontSize: "clamp(26px, 2.8vw, 38px)", lineHeight: 1.12 }}>“You didn’t put AI for the sake of using AI. <span style={{ color: ELECTRIC }}>It actually makes sense, and it makes your app better.</span>”</p>
        <span className="small">Feedback from the final review at the Academy.</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center" }}>
          <div className="stage" style={{ flex: "0 1 300px", display: "flex", justifyContent: "center", padding: 24, borderRadius: 6, background: "#DCCBFA" }}>
            <PhoneVideo lift src="/video/gutcheck-reflect.mp4" poster="/video/gutcheck-reflect.jpg" label="Reflect: dictating a dilemma, choosing a lens and answering AI-generated cards" />
          </div>
          <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 14 }}>
            <span className="chip" style={{ background: "var(--ink)", color: "var(--paper)" }}>I designed the cards, the interaction and the tests</span>
            <span className="serif" style={{ fontSize: 34, lineHeight: 1.05 }}>What-if questions about your dilemma</span>
            <span style={{ fontSize: 17, lineHeight: 1.5 }}>Generic questions felt like a quiz. We wanted the what-if scenarios to fit each person’s own situation, so Apple’s Foundation Models write six cards from the dilemma and the lens you pick: “Would it feel worthwhile to move to Barcelona if you had to give something up?”</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "clamp(20px, 3vw, 32px)", borderRadius: 6, background: "#FFFFFF" }}>
          <span className="kicker">How Reflect changed over the iterations</span>
          <div className="grid-auto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Voice, not just text.</b></span><span style={{ fontSize: 16, lineHeight: 1.45 }}>The dilemma can be said out loud, with a live waveform while you speak, or typed.</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Only your question.</b></span><span style={{ fontSize: 16, lineHeight: 1.45 }}>We went through several iterations of the model until its suggestions came only from the person’s own question.</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Never stuck waiting.</b></span><span style={{ fontSize: 16, lineHeight: 1.45 }}>If generating takes too long, “Use standard cards” opens a ready-made deck for the same lens.</span></div>
          </div>
        </div>
      </section>

      <section id="turbo" className="reveal">
        <CaseH2 n="05" italic="fun">Making Turbo</CaseH2>
        <span className="chip" style={{ background: "var(--ink)", color: "var(--paper)", alignSelf: "flex-start" }}>I designed and coded Turbo in SwiftUI</span>
        <p className="body">Turbo is the mode I owned end to end, from the flow in Figma to the SwiftUI code. The first version worked, but testing and our mentor were clear: it was boring and it looked old. Options expired too predictably, repeated taps could stretch a round forever, and there was no way out if you weren’t ready to decide.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center" }}>
          <div className="stage" style={{ flex: "0 1 300px", display: "flex", justifyContent: "center", padding: 24, borderRadius: 6, background: GOLD }}>
            <PhoneVideo lift src="/video/gutcheck-turbo.mp4" poster="/video/gutcheck-turbo.jpg" label="Turbo: typing four food options, a 3-2-1 countdown, tapping to save liquid-filled bubbles while others pop, then rating the pick" />
          </div>
          <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 14 }}>
            <span className="serif" style={{ fontSize: 34, lineHeight: 1.05 }}>A round that lasts seconds</span>
            <span style={{ fontSize: 17, lineHeight: 1.5 }}>Type a few options and each one becomes a bubble of liquid. The level is the time it has left, and every option drains at its own pace.</span>
            <span style={{ fontSize: 17, lineHeight: 1.5 }}><b>Tap</b> to save the ones you can’t lose, <b>hold</b> to pick one right away, <b>flick</b> to let one go. The round never gets longer, and when it ends, the app asks how you feel about what your gut picked.</span>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(16px, 5vw, 64px)", justifyContent: "center", padding: "40px 24px", borderRadius: 6, background: NIGHT, color: "#FFFFFF" }}>
          <Labeled label="Before" note="Flat bubbles, one timer for the whole round, saves that could go on forever.">
            <Phone img={{ src: "/images/gutcheck/turbo-v1.png", alt: "Turbo v1: four flat coloured bubbles under a 0:24 ring timer, Pizza about to pop", width: 402, height: 874 }} />
          </Labeled>
          <Labeled label="After" note="Liquid fill in the brand palette: the level is the time each option has left.">
            <Phone img={{ src: "/images/gutcheck/turbo-v2-round.png", alt: "Turbo v2: glass bubbles filled with blue, gold and lilac liquid, Tacos popped, Pizza glowing red and about to pop, 12 seconds left", width: 402, height: 874 }} />
          </Labeled>
        </div>
        <figure style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="zoom" style={{ borderRadius: 6, overflow: "hidden", background: NIGHT }}>
            <Image src="/images/gutcheck/bubble-states.png" alt="The bubble component in five states: full, half, low, popping with a red rim, and popped as a dashed ghost" width={938} height={226} sizes="(max-width: 900px) 100vw, 900px" style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
          <figcaption className="small">One component, five states: full, half, low, popping, popped. I tried glass orbs, balloons, fuse rings and melting buddies before liquid fill won.</figcaption>
        </figure>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "clamp(20px, 3vw, 32px)", borderRadius: 6, background: "#FFFFFF" }}>
          <span className="kicker">What our mentor’s feedback and the usability tests changed in Turbo</span>
          <div className="grid-auto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Feedback:</b> test random expiry, to see which options people instinctively save.</span><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Changed:</b> every option gets its own hidden timer, spread out and shuffled each round, so you notice which one you instinctively save.</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Feedback:</b> define how a round ends; repeated taps could keep it going.</span><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Changed:</b> taps add time to an option, never to the round. The round has a hard end.</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Tested:</b> “I tapped 20 times and it didn’t fill.”</span><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Changed:</b> every tap fills the bubble, with a bounce and a haptic. Let go of an option and it flies off screen.</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Feedback:</b> handle people who aren’t ready to decide yet.</span><span style={{ fontSize: 16, lineHeight: 1.45 }}><b>Changed:</b> pause freezes the timers, with Resume, Start over, Save for later or Discard. Saved decisions wait on the home screen.</span></div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(16px, 5vw, 64px)", justifyContent: "center", padding: "40px 24px", borderRadius: 6, background: "var(--paper-2)" }}>
          <Labeled label="First round" note="How to play, with one line per gesture.">
            <Phone img={{ src: "/images/gutcheck/how-to-play.png", alt: "How to play sheet: tap to save, flick to let go, hold to pick, and seconds with no extensions", width: 402, height: 874 }} />
          </Labeled>
          <Labeled label="Repeated option" note="The error names the option that’s already there, with an icon so it doesn’t rely on colour.">
            <Phone img={{ src: "/images/gutcheck/repeated-option.png", alt: "Options screen: the third field repeats Sushi, with a red outline and the message Sushi is already on your list", width: 402, height: 874 }} />
          </Labeled>
        </div>
      </section>

      <section id="safety" className="reveal">
        <CaseH2 n="06" italic="design">Safe by</CaseH2>
        <p className="body">An app that writes questions about your life has to know when to stop. Before any cards are made, Gut Check checks the dilemma. If it might be about hurting yourself or someone else, no cards are generated; the app shows local emergency numbers instead, picked from the device’s region.</p>
        <figure className="zoom" style={{ borderRadius: 6, overflow: "hidden", background: NIGHT }}>
          <Image src="/images/gutcheck/safety.jpg" alt="Safe, by design: AI that stays on your iPhone by default; unsafe question, no cards; Gut Check stops and shows emergency numbers" width={1920} height={1080} sizes="(max-width: 900px) 100vw, 900px" style={{ width: "100%", height: "auto", display: "block" }} />
        </figure>
        <div className="grid-auto">
          <div className="card"><span className="kicker">On device by default</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>Cards are generated on the iPhone. Apple’s Private Cloud Compute is only used if it’s enabled and the person allows it.</span></div>
          <div className="card"><span className="kicker">No cards for harmful questions</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>A safety block from the model is respected: the app never swaps in another model or deck to get around it.</span></div>
          <div className="card"><span className="kicker">Verified numbers only</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>Emergency contacts come from a verified offline catalog for 32 countries. Unknown hours stay unknown.</span></div>
        </div>
      </section>

      <section id="call" className="reveal">
        <CaseH2 n="07" italic="call">The hardest</CaseH2>
        <p style={{ fontSize: "clamp(22px, 2vw, 28px)", fontWeight: 600, letterSpacing: "-0.02em" }}>Did we need the whole Apple ecosystem, or just an iPhone app?</p>
        <div className="grid-auto">
          <div className="card"><span className="kicker">A · iPhone only</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>Simpler to build in four weeks, but the walk, the part that helps most with big decisions, happens with the phone in your pocket.</span></div>
          <div className="card"><span className="kicker">B · Everywhere</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>Every screen on every device. More to build than we had time for, and more noise around a decision.</span></div>
          <div className="card" style={{ background: ELECTRIC, color: "#FFFFFF" }}><span className="kicker">C · Chosen</span><span style={{ fontSize: 16, lineHeight: 1.45 }}>The ecosystem only where the decision happens away from the phone: the walk on Apple Watch, plus widgets and Live Activities so it’s never far.</span></div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", padding: "32px 24px", borderRadius: 6, background: NIGHT }}>
          {[
            ["/images/gutcheck/watch-waiting.png", "Apple Watch: Waiting for your walk, start a Reflect walk on your iPhone and it will begin here"],
            ["/images/gutcheck/watch-walk.png", "Apple Watch: 820 of 2,000 steps with an End walk button"],
            ["/images/gutcheck/watch-done.png", "Apple Watch: Walk done, open Gut Check on your iPhone to continue"],
          ].map(([src, alt]) => (
            <Image key={src} src={src} alt={alt} width={416} height={496} sizes="200px" style={{ width: "min(200px, 30%)", height: "auto", borderRadius: 28, border: "6px solid #2A2A2E" }} />
          ))}
        </div>
        <span className="small">On Apple Watch: waiting for the walk, counting toward 2,000 steps, and back to the iPhone to decide.</span>
      </section>

      <section id="learned" className="reveal" style={{ padding: "clamp(24px, 3vw, 40px)", borderRadius: 6, background: NIGHT, color: "#FFFFFF" }}>
        <h2 style={{ fontWeight: 800, fontSize: "clamp(32px, 3.4vw, 48px)", letterSpacing: "-0.045em" }}>08 What we <span className="serif" style={{ color: GOLD }}>learned</span></h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
          {[["14", "interviews and usability tests"], ["2", "modes, one per kind of decision"], ["4", "weeks to a working beta"]].map(([n, l]) => (
            <div key={l} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="num" style={{ fontSize: "clamp(56px, 6vw, 96px)", letterSpacing: "-0.06em" }}>{n}</span>
              <span style={{ fontSize: 16, fontWeight: 600 }}>{l}</span>
            </div>
          ))}
        </div>
        <p style={{ maxWidth: "60ch", fontSize: 18, lineHeight: 1.55 }}>Mentors and peers encouraged us to put Gut Check on the App Store. What we take with us: a playful surface can carry a serious job, and AI is worth adding only when people would miss it if it were gone.</p>
        <p className="serif" style={{ fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, color: GOLD }}>The choice is still yours.</p>
        <a href="https://testflight.apple.com/join/psAknf9p" target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start", padding: "14px 22px", borderRadius: 999, background: GOLD, color: NIGHT, fontWeight: 700, fontSize: 16, textDecoration: "none" }}>Try it on TestFlight ↗</a>
      </section>
    </CaseLayout>
  );
}
