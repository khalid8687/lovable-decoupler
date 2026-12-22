import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  BarChart3,
  CalendarClock,
  Check,
  Globe,
  LayoutDashboard,
  MessageCircle,
  Phone,
  QrCode,
  ScanLine,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Truck,
  UserRoundCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import adminImg from "@/assets/admin-dashboard.webp";
import adminVideo from "@/assets/admin-dashboard.mp4";
import gateImg from "@/assets/barrier-gate.webp";
import gateVideo from "@/assets/barrier-gate.mp4";
import guardImg from "@/assets/guard-scan.webp";
import guardVideo from "@/assets/guard-scan.mp4";
import heroImg from "@/assets/hero-gate.webp";
import logo from "@/assets/oltani-logo.webp";
import residentImg from "@/assets/resident-share.webp";
import residentVideo from "@/assets/resident-share.mp4";
import { AutoVideo } from "@/components/proposal/auto-video";
import { PhoneFrame, QrGlyph } from "@/components/proposal/graphics";
import {
  GATE_LINES,
  GRAND_TOTAL,
  SOFTWARE_LINES,
  formatEgp,
  lineTotal,
  sumLines,
  type QuoteLine,
} from "@/lib/quote";

const PHONE_DISPLAY = "01002194451";
const PHONE_HREF = "tel:+201002194451";
const WHATSAPP_HREF = "https://wa.me/201002194451";
const SITE_HREF = "https://oltani.com";
const PRICE = "15,000";

const TITLE = "عرض سعر البوابات وبرنامج QR Code Entrance — OLTANI";
const DESCRIPTION =
  "برنامج دخول الزوار بالـ QR Code للقرى والمجمعات السكنية: تطبيق للسكان، تطبيق لأمن البوابة، ولوحة تحليلات للإدارة. ومعاه بوابات إلكترونية بذراع 4 متر، والأسعار شاملة النقل والتركيب.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Hero />
      <main>
        <Flow />
        <Videos />
        <Interfaces />
        <Analytics />
        <Gate />
        <Pricing />
        <Terms />
      </main>
      <Contact />
    </div>
  );
}

function Eyebrow({ children, onInk = false }: { children: string; onInk?: boolean }) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-2 text-sm font-semibold ${onInk ? "text-cyan-glow" : "text-primary"}`}
    >
      <span className="h-px w-8 bg-brand" />
      {children}
    </p>
  );
}

function Hero() {
  return (
    <header className="relative bg-ink-gradient text-ink-foreground">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <nav className="flex items-center justify-between gap-4 py-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-paper p-1">
              <img src={logo} alt="OLTANI" width={96} height={96} className="size-full object-contain" />
            </span>
            <div className="min-w-0">
              <p className="text-lg font-bold tracking-wide">OLTANI</p>
              <p className="truncate text-xs text-ink-muted">عرض سعر · بوابات و QR Code Entrance</p>
            </div>
          </div>
          <a
            href={PHONE_HREF}
            dir="ltr"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink-line px-4 py-2 text-sm font-medium transition-colors hover:bg-ink-line"
          >
            <Phone className="size-4 text-brand" />
            {PHONE_DISPLAY}
          </a>
        </nav>

        <div className="grid items-center gap-12 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-16">
          <div>
            <Eyebrow onInk>عرض سعر مقدم من OLTANI</Eyebrow>
            <h1 className="text-4xl font-bold leading-[1.25] sm:text-5xl lg:text-6xl lg:leading-[1.2]">
              بوابة مجمعك السكني
              <br />
              <span className="text-brand-gradient">بتتفتح بـ QR Code</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-9 text-ink-muted">
              برنامج <span dir="ltr" className="font-semibold text-ink-foreground">QR Code Entrance</span> بينظم دخول الزوار
              للقرى والمجمعات السكنية: الساكن يطلب الزيارة، الزائر يوصله الكود على واتساب، ورجل الأمن يعمل Scan
              ويتسجل الدخول في نفس اللحظة.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#price"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5"
              >
                شوف السعر
              </a>
              <a
                href="#videos"
                className="inline-flex items-center gap-2 rounded-full border border-ink-line px-6 py-3 font-semibold transition-colors hover:bg-ink-line"
              >
                شاهد البرنامج
              </a>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-ink-line pt-6">
              {[
                ["3", "واجهات متكاملة"],
                ["QR", "لكل زيارة"],
                [PRICE, "جنيه · سعر البرنامج"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-2xl font-bold text-cyan-glow sm:text-3xl">{value}</dt>
                  <dd className="mt-1 text-sm text-ink-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-ink-line shadow-lift">
              <img
                src={heroImg}
                alt="بوابة مجمع سكني حديثة وسيارة زائر تقترب منها"
                width={1600}
                height={900}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="anim-float absolute -bottom-10 start-4 w-32 rounded-2xl bg-paper p-3 text-foreground shadow-lift sm:start-[-1.5rem] sm:w-52">
              <div className="relative overflow-hidden rounded-xl">
                <QrGlyph className="w-full text-ink" />
                <span className="anim-scan absolute inset-x-2 h-0.5 rounded-full bg-brand shadow-[0_0_12px_2px_var(--brand)]" />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">تصريح زيارة</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 font-medium text-accent-foreground">
                  <Check className="size-3" /> ساري
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

const STEPS: Array<{ icon: LucideIcon; title: string; text: string }> = [
  { icon: CalendarClock, title: "طلب زيارة", text: "المالك أو المستأجر يفتح البرنامج ويسجل طلب زيارة." },
  { icon: QrCode, title: "QR Code فوري", text: "البرنامج يطلّعله كود خاص بالزيارة دي." },
  { icon: Share2, title: "مشاركة واتساب", text: "يبعت الكود للزائر على واتساب بضغطة." },
  { icon: ScanLine, title: "Scan على البوابة", text: "الزائر يوري الكود لرجل الأمن فيعمله Scan." },
  { icon: UserRoundCheck, title: "تسجيل الدخول", text: "يتسجل وقت الدخول ويظهر الزائر رايح لمين." },
];

function Flow() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <Eyebrow>الفكرة ببساطة</Eyebrow>
      <h2 className="max-w-2xl text-3xl font-bold leading-snug sm:text-4xl">
        من طلب الزيارة لحد دخول البوابة في 5 خطوات
      </h2>
      <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        <svg
          className="pointer-events-none absolute inset-x-[10%] top-8 hidden h-2 w-[80%] text-primary lg:block"
          viewBox="0 0 100 2"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="0" y1="1" x2="100" y2="1" stroke="currentColor" strokeWidth="2" className="anim-dash" vectorEffect="non-scaling-stroke" />
        </svg>
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative">
            <div className="relative grid size-16 place-items-center rounded-2xl bg-ink text-cyan-glow shadow-lift">
              <step.icon className="size-7" />
              <span className="absolute -top-2 -end-2 grid size-6 place-items-center rounded-full bg-brand text-xs font-bold text-brand-foreground">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const CLIPS = [
  {
    src: residentVideo,
    poster: residentImg,
    tag: "السكان",
    title: "الساكن بيشارك كود الزيارة",
    text: "يطلب الزيارة ويبعت الـ QR Code للزائر على واتساب.",
  },
  {
    src: guardVideo,
    poster: guardImg,
    tag: "أمن البوابة",
    title: "Scan على البوابة",
    text: "رجل الأمن يعمل Scan للكود والدخول يتسجل في وقته.",
  },
  {
    src: adminVideo,
    poster: adminImg,
    tag: "الإدارة",
    title: "متابعة وتحليل الزيارات",
    text: "الـ Admin يتابع كل الزيارات ويحللها من صفحة واحدة.",
  },
];

function Videos() {
  return (
    <section id="videos" className="bg-ink-gradient py-20 text-ink-foreground lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Eyebrow onInk>شاهد البرنامج</Eyebrow>
        <h2 className="max-w-2xl text-3xl font-bold leading-snug sm:text-4xl">3 مشاهد بتحكي رحلة الزيارة كلها</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CLIPS.map((clip) => (
            <figure key={clip.title} className="overflow-hidden rounded-3xl border border-ink-line bg-ink">
              <AutoVideo src={clip.src} poster={clip.poster} label={clip.title} />
              <figcaption className="p-5">
                <span className="text-xs font-semibold text-brand">{clip.tag}</span>
                <h3 className="mt-1 text-lg font-bold">{clip.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink-muted">{clip.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResidentScreen() {
  return (
    <>
      <div className="px-4 pb-3">
        <p className="text-xs text-muted-foreground">فيلا 24</p>
        <p className="text-base font-bold">طلب زيارة جديد</p>
      </div>
      <div className="mx-4 space-y-2 text-xs">
        <div className="flex justify-between rounded-lg bg-muted px-3 py-2">
          <span className="text-muted-foreground">اسم الزائر</span>
          <span className="font-semibold">أحمد سمير</span>
        </div>
        <div className="flex justify-between rounded-lg bg-muted px-3 py-2">
          <span className="text-muted-foreground">موعد الزيارة</span>
          <span className="font-semibold">اليوم · 7:30 م</span>
        </div>
      </div>
      <div className="mx-4 mt-3 rounded-2xl border border-border bg-card p-3">
        <QrGlyph className="mx-auto w-36 text-ink" />
        <p className="mt-2 text-center text-[11px] text-muted-foreground">كود خاص بالزيارة دي</p>
      </div>
      <div className="mx-4 mt-3 flex items-center justify-center gap-2 rounded-xl bg-whatsapp py-2.5 text-sm font-semibold text-whatsapp-foreground">
        <MessageCircle className="size-4" /> مشاركة على واتساب
      </div>
      <p className="mt-auto border-t border-border px-4 py-3 text-center text-[11px] text-muted-foreground">
        المتبقي لوحدتك: <span className="font-bold text-foreground">6 من 10</span> زيارات
      </p>
    </>
  );
}

function GuardScreen() {
  return (
    <>
      <div className="px-4 pb-3">
        <p className="text-xs text-muted-foreground">بوابة 1</p>
        <p className="text-base font-bold">مسح كود الزائر</p>
      </div>
      <div className="relative mx-4 grid place-items-center overflow-hidden rounded-2xl bg-ink p-6">
        <QrGlyph className="w-32 rounded-lg text-ink" />
        <span className="anim-scan absolute inset-x-4 h-0.5 rounded-full bg-brand shadow-[0_0_14px_3px_var(--brand)]" />
        <span className="absolute start-3 top-3 size-5 rounded-ss-lg border-s-2 border-t-2 border-cyan-glow" />
        <span className="absolute end-3 top-3 size-5 rounded-se-lg border-e-2 border-t-2 border-cyan-glow" />
        <span className="absolute bottom-3 start-3 size-5 rounded-es-lg border-b-2 border-s-2 border-cyan-glow" />
        <span className="absolute bottom-3 end-3 size-5 rounded-ee-lg border-b-2 border-e-2 border-cyan-glow" />
      </div>
      <div className="mx-4 mt-3 rounded-2xl border border-border bg-card p-3 text-xs">
        <p className="flex items-center gap-2 text-sm font-bold text-primary">
          <span className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
            <Check className="size-3" />
          </span>
          تم تسجيل الدخول
        </p>
        <dl className="mt-3 space-y-2">
          {[
            ["الزائر", "أحمد سمير"],
            ["رايح لـ", "فيلا 24 · م. خالد منصور"],
            ["وقت الدخول", "7:42 م"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-auto border-t border-border px-4 py-3 text-center text-[11px] text-muted-foreground">
        زيارات اليوم على البوابة: <span className="font-bold text-foreground">38</span>
      </p>
    </>
  );
}

function AdminScreen() {
  const units: Array<[string, number, number]> = [
    ["فيلا 24", 4, 10],
    ["شقة B-12", 9, 10],
    ["فيلا 7", 2, 6],
    ["شقة A-3", 5, 8],
  ];
  return (
    <>
      <div className="px-4 pb-3">
        <p className="text-xs text-muted-foreground">لوحة الإدارة</p>
        <p className="text-base font-bold">حدود الزيارات</p>
      </div>
      <div className="mx-4 grid grid-cols-2 gap-2 text-center text-xs">
        <div className="rounded-xl bg-ink p-3 text-ink-foreground">
          <p className="text-xl font-bold text-cyan-glow">214</p>
          <p className="text-ink-muted">زيارة الشهر ده</p>
        </div>
        <div className="rounded-xl bg-accent p-3 text-accent-foreground">
          <p className="text-xl font-bold">86</p>
          <p>وحدة مسجلة</p>
        </div>
      </div>
      <ul className="mx-4 mt-3 space-y-2.5 text-xs">
        {units.map(([name, used, max]) => (
          <li key={name} className="rounded-xl border border-border bg-card p-2.5">
            <div className="flex justify-between">
              <span className="font-semibold">{name}</span>
              <span className="text-muted-foreground">
                {used} / {max}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className={`anim-bar h-full rounded-full ${used / max > 0.8 ? "bg-brand" : "bg-primary"}`}
                style={{ width: `${(used / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-auto border-t border-border px-4 py-3 text-center text-[11px] text-muted-foreground">
        الحد المسموح بيتحدد لكل وحدة
      </p>
    </>
  );
}

const INTERFACES = [
  {
    icon: Smartphone,
    tag: "الواجهة الأولى",
    title: "تطبيق السكان",
    who: "للمالك والمستأجر",
    screen: <ResidentScreen />,
    label: "شاشة تطبيق السكان: طلب زيارة وكود QR وزر مشاركة واتساب",
    points: [
      "عمل طلب زيارة من الموبايل",
      "QR Code خاص بكل زيارة",
      "مشاركة الكود مع الزائر على واتساب",
    ],
  },
  {
    icon: ShieldCheck,
    tag: "الواجهة الثانية",
    title: "تطبيق أمن البوابة",
    who: "لرجل الأمن على البوابة",
    screen: <GuardScreen />,
    label: "شاشة تطبيق الأمن: مسح كود الزائر وتأكيد تسجيل الدخول",
    points: [
      "Scan لكود الزائر من الموبايل",
      "تسجيل دخول الزائر بوقته",
      "معرفة الزائر رايح لأنهي وحدة ولمين",
    ],
  },
  {
    icon: LayoutDashboard,
    tag: "الواجهة الثالثة",
    title: "لوحة الإدارة والتحليلات",
    who: "صفحة خاصة بالـ Admin",
    screen: <AdminScreen />,
    label: "شاشة لوحة الإدارة: عدد الزيارات وحدود الزيارات لكل وحدة",
    points: [
      "متابعة وتحليل كل الزيارات",
      "تحديد عدد الزيارات المسموحة لكل وحدة",
      "معرفة كل مالك عمل كام زيارة بالظبط",
    ],
  },
];

function Interfaces() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <Eyebrow>تفاصيل البرنامج</Eyebrow>
      <h2 className="max-w-2xl text-3xl font-bold leading-snug sm:text-4xl">3 واجهات، كل واحدة لدورها</h2>
      <p className="mt-4 max-w-2xl leading-8 text-muted-foreground">
        الشاشات التالية رسم توضيحي لطريقة عمل كل واجهة، والبيانات اللي فيها أمثلة.
      </p>
      <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-8">
        {INTERFACES.map((item) => (
          <article key={item.title} className="flex flex-col rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-primary">
                <item.icon className="size-6" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-brand">{item.tag}</p>
                <h3 className="text-xl font-bold">{item.title}</h3>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{item.who}</p>
            <ul className="mt-5 space-y-3 text-sm">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="leading-6">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl bg-secondary px-4 py-8">
              <PhoneFrame label={item.label}>{item.screen}</PhoneFrame>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const OWNERS: Array<[string, string, number]> = [
  ["م. خالد منصور", "فيلا 24", 18],
  ["د. منى الشريف", "شقة B-12", 15],
  ["أ. طارق عبد الله", "فيلا 7", 11],
  ["أ. سلمى فؤاد", "شقة A-3", 8],
  ["م. هشام رأفت", "فيلا 31", 5],
];

function Analytics() {
  const max = Math.max(...OWNERS.map(([, , n]) => n));
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>التحليل والمتابعة</Eyebrow>
          <h2 className="text-3xl font-bold leading-snug sm:text-4xl">كل زيارة محسوبة، وكل وحدة ليها حدها</h2>
          <ul className="mt-8 space-y-6">
            {[
              {
                icon: BarChart3,
                title: "عدد زيارات كل مالك بالظبط",
                text: "تقرير واضح يوريك كل مالك أو مستأجر عمل كام زيارة.",
              },
              {
                icon: SlidersHorizontal,
                title: "حد للزيارات لكل وحدة",
                text: "الـ Admin يحدد عدد الزيارات المسموحة لكل وحدة.",
              },
              {
                icon: ScanLine,
                title: "سجل دخول كامل",
                text: "كل Scan على البوابة بيتسجل بوقته وبالوحدة اللي الزائر رايحلها.",
              },
            ].map((f) => (
              <li key={f.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-cyan-glow">
                  <f.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">لوحة الإدارة · مثال توضيحي</p>
              <h3 className="truncate text-lg font-bold">الزيارات حسب المالك</h3>
            </div>
            <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              الشهر الحالي
            </span>
          </div>
          <ul className="mt-7 space-y-5">
            {OWNERS.map(([name, unit, count], i) => (
              <li key={name}>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
                  <p className="min-w-0 truncate">
                    <span className="font-semibold">{name}</span>
                    <span className="text-muted-foreground"> · {unit}</span>
                  </p>
                  <span className="shrink-0 font-bold tabular-nums">{count} زيارة</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`anim-bar h-full rounded-full ${i === 0 ? "bg-brand" : "bg-primary"}`}
                    style={{ width: `${(count / max) * 100}%`, animationDelay: `${i * 120}ms` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const GATE_SPECS: Array<[string, string]> = [
  ["طول الذراع", "4 متر"],
  ["سرعة الفتح والقفل", "0.8 – 1.5 ثانية"],
  ["نوع الذراع", "دائري آمن ضد الصدمات"],
  ["الريموت", "2 ريموت · مدى أكثر من 30 متر"],
  ["مقاس الكابينة", "320 × 245 × 985 مم"],
  ["سُمك الصاج", "1.8 مم"],
  ["الألوان المتاحة", "أصفر / ذهبي / رمادي"],
  ["الكهرباء", "110 – 220 فولت"],
  ["حرارة التشغيل", "من 40 تحت الصفر إلى 85 درجة"],
  ["الرطوبة", "أقل من 85% بدون تكثف"],
];

function Gate() {
  return (
    <section id="gate" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <Eyebrow>البوابة والمعدات</Eyebrow>
      <h2 className="max-w-2xl text-3xl font-bold leading-snug sm:text-4xl">
        بوابة إلكترونية بذراع 4 متر على مدخل المجمع
      </h2>
      <p className="mt-4 max-w-2xl leading-8 text-muted-foreground">
        بوابة <span dir="ltr">Parking Barrier</span> سريعة الفتح بتتركب على المدخل ومعاها كل التمديدات، والسعر شامل
        النقل والتركيب والبرمجة والاختبار.
      </p>
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
        <figure className="overflow-hidden rounded-3xl border border-border bg-ink shadow-lift">
          <AutoVideo src={gateVideo} poster={gateImg} label="فيديو البوابة الإلكترونية وهي بتفتح" />
          <figcaption className="px-5 py-4 text-sm text-ink-muted">فيديو فعلي للبوابة وهي بتفتح على المدخل</figcaption>
        </figure>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {GATE_SPECS.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-border bg-card p-4">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 font-bold leading-7">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function QuoteCard({
  tag,
  title,
  lines,
  children,
}: {
  tag: string;
  title: string;
  lines: QuoteLine[];
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-3xl border border-ink-line bg-ink/60 p-6 sm:p-8">
      <p className="text-sm font-semibold text-cyan-glow">{tag}</p>
      <h3 className="mt-1 text-xl font-bold">{title}</h3>
      <ul className="mt-5 divide-y divide-ink-line">
        {lines.map((line) => (
          <li key={line.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-3.5">
            <div className="min-w-0">
              <p className="font-medium leading-7">{line.name}</p>
              <p className="text-sm tabular-nums text-ink-muted">
                <span dir="ltr">
                  {line.qty} × {formatEgp(line.unitPrice)}
                </span>
              </p>
            </div>
            <p className="shrink-0 font-bold tabular-nums">{formatEgp(lineTotal(line))}</p>
          </li>
        ))}
      </ul>
      {children}
      <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-t border-ink-line pt-5">
        <p className="font-semibold">الإجمالي</p>
        <p className="shrink-0 text-2xl font-bold tabular-nums text-cyan-glow">
          {formatEgp(sumLines(lines))} <span className="text-sm font-medium text-ink-muted">جنيه</span>
        </p>
      </div>
    </div>
  );
}

function Pricing() {
  return (
    <section id="price" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink-gradient p-6 text-ink-foreground shadow-lift sm:p-12 lg:p-16">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="relative">
          <Eyebrow onInk>عرض السعر</Eyebrow>
          <h2 className="text-3xl font-bold leading-snug sm:text-4xl">تفاصيل الأسعار</h2>
          <p className="mt-3 text-ink-muted">كل الأسعار بالجنيه المصري وشاملة النقل والتركيب.</p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <QuoteCard tag="أولًا" title="البوابات والمعدات" lines={GATE_LINES} />
            <QuoteCard tag="ثانيًا" title="برنامج QR Code Entrance" lines={SOFTWARE_LINES}>
              <ul className="mb-6 mt-4 space-y-3 text-sm">
                {[
                  "تطبيق السكان لطلب الزيارات ومشاركة الـ QR Code",
                  "تطبيق أمن البوابة لعمل Scan وتسجيل الدخول",
                  "لوحة الإدارة لتحديد حدود الزيارات لكل وحدة",
                  "تحليلات الزيارات لكل مالك ومستأجر",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground">
                      <Check className="size-3" />
                    </span>
                    <span className="leading-7">{line}</span>
                  </li>
                ))}
              </ul>
            </QuoteCard>
          </div>

          <div className="mt-6 grid gap-6 rounded-3xl bg-paper p-6 text-foreground sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-primary">إجمالي العرض</p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-5xl font-bold tabular-nums sm:text-6xl">{formatEgp(GRAND_TOTAL)}</span>
                <span className="text-xl font-semibold">جنيه مصري</span>
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                شامل البوابات والمعدات والبرنامج والنقل والتركيب · البرنامج يُدفع مرة واحدة
              </p>
            </div>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-whatsapp-foreground transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-5" />
              أكد العرض على واتساب
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const TERMS: Array<{ icon: LucideIcon; title: string; points: string[] }> = [
  {
    icon: ShieldCheck,
    title: "الضمان",
    points: ["5 سنوات ضد عيوب الصناعة", "سنة واحدة ضد عيوب التركيب"],
  },
  {
    icon: Wallet,
    title: "الدفع",
    points: ["70% مقدم عند طلب المعدات", "20% عند توريد المعدات", "10% بعد التركيب والبرمجة"],
  },
  {
    icon: Truck,
    title: "التوريد",
    points: ["خلال 2 إلى 4 أسابيع من تاريخ أمر الشراء والدفع"],
  },
];

function Terms() {
  return (
    <section id="terms" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28">
      <Eyebrow>الشروط</Eyebrow>
      <h2 className="max-w-2xl text-3xl font-bold leading-snug sm:text-4xl">الضمان والدفع والتوريد</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {TERMS.map((term) => (
          <article key={term.title} className="rounded-3xl border border-border bg-card p-6">
            <span className="grid size-12 place-items-center rounded-2xl bg-accent text-primary">
              <term.icon className="size-6" />
            </span>
            <h3 className="mt-4 text-xl font-bold">{term.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {term.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="leading-6">{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex items-center gap-5">
          <img src={logo} alt="OLTANI" width={160} height={160} loading="lazy" className="size-28 shrink-0 object-contain" />
          <div>
            <p className="text-2xl font-bold">جاهزين نبدأ معاك</p>
            <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
              تواصل مع OLTANI لتأكيد العرض أو لأي استفسار عن البرنامج.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-sm font-semibold">
          <a href={PHONE_HREF} className="inline-flex items-center gap-3 rounded-full border border-border px-5 py-3 transition-colors hover:bg-accent">
            <Phone className="size-4 text-primary" />
            <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
          <a
            href={SITE_HREF}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-border px-5 py-3 transition-colors hover:bg-accent"
          >
            <Globe className="size-4 text-primary" />
            <span dir="ltr">oltani.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
