import { createFileRoute, Link } from "@tanstack/react-router";
import type React from "react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { CredentialLogos } from "@/components/credentials";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Wild West Wags | Dog Walking & Dog Training in North Vancouver, BC",
      description:
        "Wild West Wags provides personalized dog walking and dog training in North Vancouver, BC, focused on practical everyday skills, clearer communication and better life with your dog.",
      path: "/",
    }),
  component: Index,
});

// Hero工廠 H03 Kinetic Statement — one giant phrase per slide, each with its own reveal and text entrance.
// Header (80px / 96px lg+) is transparent over the hero, so its height is added to each target:
// phone max(440,min(560,100svh−80−120))+80, tablet min(70svh,640)+80, laptop/desktop max(460,min(80svh,750,100svh−96−64))+96.
const HERO_H =
  "h-[max(520px,min(640px,calc(100svh-120px)))] md:h-[min(calc(70svh+80px),720px)] lg:h-[max(556px,min(calc(80svh+96px),846px,calc(100svh-64px)))]";

function Statement({
  eyebrow,
  giant,
  body,
  main = false,
  primary,
  secondary,
}: {
  eyebrow: string;
  giant: React.ReactNode;
  body: React.ReactNode;
  main?: boolean;
  primary: { label: string; to: string };
  secondary: { label: string; to?: string; href?: string };
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-end px-5 pb-20 pt-28 text-primary-foreground lg:px-10 lg:pb-24">
      <p data-hero-in className="eyebrow">
        {eyebrow}
      </p>
      <H
        data-hero-title
        className={`mt-4 font-display font-bold tracking-[-0.045em] ${
          main
            ? "text-[clamp(40px,min(8vw,13svh),128px)] leading-[0.95]"
            : "text-[clamp(64px,min(13vw,21svh),200px)] leading-[0.88]"
        }`}
      >
        {giant}
      </H>
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <p data-hero-in className="max-w-xl text-lg opacity-95 max-md:text-base">
          {body}
        </p>
        <div data-hero-in className="flex shrink-0 flex-wrap items-center gap-4">
          <Link to={primary.to} className="btn-primary">
            {primary.label}
          </Link>
          {secondary.to ? (
            <Link to={secondary.to} className="btn-outline-light max-sm:hidden">
              {secondary.label}
            </Link>
          ) : (
            <a href={secondary.href} className="btn-outline-light max-sm:hidden">
              {secondary.label}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  {
    kind: "designed",
    canvas: "dots",
    reveal: "fade",
    textFx: "chars",
    content: (
      <Statement
        main
        eyebrow="Dog Walking & Dog Training · North Vancouver"
        giant={
          <>
            <span className="block text-[0.42em] font-semibold tracking-[-0.025em] opacity-85">
              Better communication.
            </span>
            Better adventures
            <br />
            together.
          </>
        }
        body="Practical, personalized dog training designed to build confidence, strengthen everyday skills, and help you enjoy more of life with your dog."
        primary={{ label: "Explore Services", to: "/services" }}
        secondary={{ label: "Get in Touch", to: "/contact" }}
      />
    ),
  },
  {
    kind: "photo",
    src: "/assets/kt-41b.webp",
    alt: "Kelsey walking Trigger on a loose leash on a North Vancouver trail",
    reveal: "shutters",
    textFx: "words",
    content: (
      <Statement
        eyebrow="01 · Leash Skills"
        giant={
          <>
            Loose
            <br className="sm:hidden" /> leash.
          </>
        }
        body="Calmer, more connected walks, from busy sidewalks to forest trails, with skills that hold up in the real world."
        primary={{ label: "Training Services", to: "/services" }}
        secondary={{ label: "Get in Touch", to: "/contact" }}
      />
    ),
  },
  {
    kind: "photo",
    src: "/assets/kt-18.webp",
    alt: "Kelsey and Trigger walking together on a North Shore forest path",
    reveal: "circle",
    textFx: "blur",
    content: (
      <Statement
        eyebrow="02 · Personalized Dog Walks"
        giant={
          <>
            Wild
            <br className="sm:hidden" /> walks.
          </>
        }
        body="Personalized dog walks in North Vancouver, with leash skills built into every outing."
        primary={{ label: "Services + Pricing", to: "/services" }}
        secondary={{ label: "About Kelsey", to: "/about" }}
      />
    ),
  },
  {
    kind: "photo",
    src: "/assets/kt-22b.webp",
    alt: "Kelsey kneeling beside Trigger on a North Vancouver trail",
    reveal: "diagonal",
    textFx: "lines",
    content: (
      <Statement
        eyebrow="03 · Start Here"
        giant={
          <>
            Let&rsquo;s
            <br className="sm:hidden" /> talk.
          </>
        }
        body="Tell us about your dog, what you would like to work on, and the kind of support you are looking for."
        primary={{ label: "Start a Conversation", to: "/contact" }}
        secondary={{ label: `Call ${SITE.phone}`, href: SITE.tel }}
      />
    ),
  },
];

function HeroSlider() {
  return (
    <HeroStage
      slides={SLIDES}
      className={`bg-[#0f3614] ${HERO_H}`}
      overlay="linear-gradient(180deg, rgba(8,20,10,0.5) 0%, rgba(8,20,10,0.22) 32%, rgba(8,20,10,0.5) 62%, rgba(8,20,10,0.82) 100%)"
      designedBg="radial-gradient(120% 100% at 78% 25%, #26702f 0%, #195420 45%, #0e3313 100%)"
      canvasColor="#d7ead6"
      accent="#ffffff"
    />
  );
}

function Index() {
  return (
    <>
      <HeroSlider />

      {/* Introduction */}
      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-24 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-36">
        <div className="lg:col-span-5">
          <p className="eyebrow text-primary">Welcome to Wild West Wags</p>
          <h2 className="mt-5 text-4xl lg:text-5xl">
            Training for the life you actually share with your dog.
          </h2>
        </div>
        <div className="max-w-[42rem] space-y-5 lg:col-span-7 lg:pt-12">
          <p>
            Life with your dog happens far beyond a training session. It happens on neighbourhood
            walks, busy sidewalks, forest trails, quiet mornings at home, and everywhere in between.
          </p>
          <p>
            Wild West Wags offers personalized dog walks and leash skills development in North
            Vancouver, with a practical focus on building confidence, improving communication, and
            creating more enjoyable everyday experiences for dogs and their people. From loose leash
            walking and managing distractions to building engagement, recall, and reliable everyday
            skills, our approach is designed to support you and your dog in real-world environments.
          </p>
          <p>
            Training should feel useful, approachable, and relevant to everyday life — helping you
            understand your dog, build lasting skills, and feel more confident navigating the world
            together.
          </p>
          <Link to="/about" className="text-link pt-2">
            Learn About Wild West Wags →
          </Link>
        </div>
      </section>

      {/* Professional credentials */}
      <section className="border-y">
        <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary">Professional Credentials &amp; Standards</p>
            <h2 className="mt-5 text-3xl lg:text-4xl">
              Professional care you can feel confident in.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Wild West Wags combines professional training, safety awareness, individualized care,
              and responsible business practices to provide thoughtful support for dogs and their
              people.
            </p>
          </div>
          <CredentialLogos className="mt-14" />
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-b bg-secondary">
        <div className="mx-auto max-w-[1320px] px-5 py-24 text-center lg:px-10 lg:py-32">
          <span className="rule-line mx-auto text-primary" />
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl lg:text-5xl">
            Ready to take the next step with your dog?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Tell us a little about your dog, what you would like to work on, and the kind of support
            you are looking for.
          </p>
          <Link to="/contact" className="btn-primary mt-9">
            Start a Conversation
          </Link>
          <p className="mt-8 text-sm text-muted-foreground">
            <a href={SITE.tel} className="transition hover:text-primary">
              {SITE.phone}
            </a>
            <span aria-hidden className="mx-3">
              ·
            </span>
            <a href={`mailto:${SITE.email}`} className="transition hover:text-primary">
              {SITE.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
