import type { ReactNode } from "react";

const whatsappLink = "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20want%20to%20book%20a%20call";

// Replace everything in [brackets] with the client's real details
const services = ["Anxiety and constant worry", "Overthinking", "Exam and study stress", "Work and career stress"];
const steps = ["Send a message on WhatsApp", "Fix a time", "Pay the fee", "Join your call"];
const work = ["[Experience]", "[Certificate]", "[Talk or workshop]"];
const faqs = [
  { q: "How do I book a call?", a: "Send a message on WhatsApp." },
  { q: "How long is one call?", a: "[Call duration]" },
  { q: "How do I pay?", a: "[Payment method]" },
  { q: "Will my conversation stay private?", a: "Yes, it is treated as private. See the privacy section for the limits." },
  { q: "Do I need to prepare anything?", a: "No. Just find a quiet place where you can talk comfortably." },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <h2 className="mb-6 text-3xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Cards({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-white/30">
          {numbered && <p className="mb-2 text-sm text-white/50">Step {i + 1}</p>}
          <p className="font-medium">{item}</p>
        </div>
      ))}
    </div>
  );
}

export default function PageSections() {
  return (
    <main className="text-[#F5F5F5]">
      <Section id="about" title="About">
        <p className="max-w-2xl text-white/75">I am [Name], [qualification] with [number] years of experience. I offer one-to-one calls where you can talk openly about what is worrying you. I listen without judgment and help you work out practical next steps.</p>
      </Section>
      <Section id="services" title="Services">
        <Cards items={services} />
      </Section>
      <Section id="how" title="How it works">
        <Cards items={steps} numbered />
      </Section>
      <Section id="fees" title="Fees">
        <p className="text-2xl font-semibold">₹[Amount] per call</p>
        <p className="mt-2 text-white/75">[Call duration]. To reschedule, please message before your call. [Refund rule.]</p>
      </Section>
      <Section id="work" title="My work">
        <Cards items={work} />
      </Section>
      <Section id="privacy" title="Your privacy">
        <p className="max-w-2xl text-white/75">What you share is treated with care. Your personal details are not shared without your permission, except where the law or your safety requires it.</p>
      </Section>
      <Section id="faq" title="Questions">
        {faqs.map((f) => (
          <details key={f.q} className="border-b border-white/10 py-4">
            <summary className="cursor-pointer font-medium">{f.q}</summary>
            <p className="mt-2 text-white/75">{f.a}</p>
          </details>
        ))}
      </Section>

      <footer className="px-5 pb-28 pt-10 text-center text-sm text-white/60">
        This is not an emergency service. In a crisis, call Tele-MANAS at 14416 or emergency services at 112.
      </footer>

      <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 z-50 rounded-full bg-white px-5 py-3 font-semibold text-black shadow-lg transition hover:-translate-y-1 active:scale-95">
        WhatsApp
      </a>
    </main>
  );
}