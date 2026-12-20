import {
  Box,
  Download,
  Heart,
  House,
  Image as ImageIcon,
  LogOut,
  Mail,
  Pencil,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { ActionCard } from "@/components/ui/action-card";
import { Badge } from "@/components/ui/badge";
import { Barcode } from "@/components/ui/barcode";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ChoicePill } from "@/components/ui/choice-pill";
import { CornerBrackets } from "@/components/ui/corner-brackets";
import { Divider } from "@/components/ui/divider";
import { GlowStreak } from "@/components/ui/glow-streak";
import { IconButton } from "@/components/ui/icon-button";
import { ImageTile } from "@/components/ui/image-tile";
import { NavItem } from "@/components/ui/nav-item";
import { Panel } from "@/components/ui/panel";
import { PasswordField } from "@/components/ui/password-field";
import { SiteHeader } from "@/components/ui/site-header";
import { TextField } from "@/components/ui/text-field";
import avatar from "../_assets/avatar.png";
import fabric from "../_assets/fabric.png";
import hero from "../_assets/hero.png";
import lily from "../_assets/lily.png";
import perfume from "../_assets/perfume.png";

const swatches = [
  { name: "Cream", hex: "#FAF6ED", className: "border border-line bg-cream" },
  { name: "Ink", hex: "#0B0F1A", className: "bg-ink" },
  { name: "Mint", hex: "#CDEFE4", className: "bg-mint" },
  { name: "Teal", hex: "#6ECFC0", className: "bg-teal" },
  { name: "Yellow", hex: "#FFD45C", className: "bg-yellow" },
];

const spacing = [
  { step: 8, className: "size-4.5 rounded-check" },
  { step: 16, className: "size-7 rounded-check" },
  { step: 24, className: "size-10 rounded-tile" },
  { step: 32, className: "size-13 rounded-tile" },
  { step: 48, className: "size-18.5 rounded-tile" },
];

/** The design image, section by section. */
export function Board() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <SiteHeader active="pricing" credits={240} avatar={avatar} />
        <Hero />
      </div>

      <div className="-mt-6 grid gap-5 xl:grid-cols-[575fr_796fr]">
        <ColorPalette />
        <Typography />
      </div>

      <div className="grid gap-5 md:grid-cols-2 board:grid-cols-[389fr_308fr_316fr_318fr]">
        <Buttons />
        <Pills />
        <Forms />
        <Cards />
      </div>

      <div className="grid gap-5 md:grid-cols-2 board:grid-cols-[399fr_279fr_328fr_324fr]">
        <ImageStyles />
        <Navigation />
        <OtherElements />
        <Spacing />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <CornerBrackets className="mx-1.5 my-6 py-6 xl:h-65 xl:py-0">
      <div className="flex flex-col items-center gap-6 px-4 xl:block xl:px-0">
        <div className="relative isolate xl:absolute xl:top-8 xl:left-28.5">
          <span
            className="absolute -top-14 -left-9 -z-10 hidden size-72 rounded-full border border-line-soft opacity-60 xl:block"
            aria-hidden="true"
          />
          <span
            className="absolute top-20 -left-32 -z-10 hidden h-px w-104 -rotate-45 bg-line-soft xl:block"
            aria-hidden="true"
          />
          <GlowStreak className="top-24 -left-36 -z-10 hidden sm:block" />
          <GlowStreak className="top-14 -right-36 -z-10 hidden sm:block xl:right-auto xl:left-86" />
          <h1 className="font-display text-h1 font-bold uppercase sm:text-hero sm:tracking-tight">
            Design
            <br />
            System
          </h1>
          <p className="mt-1 max-w-70 font-display text-label font-medium tracking-wider uppercase sm:max-w-none sm:text-lead">
            The visual language of AdMuse
          </p>
        </div>

        <Image
          src={hero}
          alt="Portrait with red eye makeup behind a clear visor"
          loading="eager"
          className="h-auto w-full max-w-111.5 rounded-panel xl:absolute xl:top-1.5 xl:left-168 xl:w-111.5"
        />

        <div className="xl:absolute xl:top-13 xl:left-295">
          <ul className="flex flex-wrap justify-center gap-x-5 font-display text-lead font-medium tracking-wide uppercase xl:block xl:leading-8">
            <li>Components</li>
            <li>Tokens</li>
            <li>Patterns</li>
            <li>Guidelines</li>
          </ul>
          <span className="mx-auto mt-4 block h-0.75 w-20 glow-rule xl:mx-0" aria-hidden="true" />
        </div>

        <Barcode vertical className="absolute top-10 right-2 hidden h-44 w-4.5 opacity-20 xl:block" />
      </div>
    </CornerBrackets>
  );
}

function ColorPalette() {
  return (
    <Panel title="Color palette" className="xl:h-52">
      <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 xl:px-2.5">
        {swatches.map((swatch) => (
          <li key={swatch.name}>
            <span className={`block h-20 w-full max-w-23.5 rounded-tile ${swatch.className}`} />
            <span className="mt-1.5 block text-label font-bold">{swatch.name}</span>
            <span className="block font-display text-label font-medium">{swatch.hex}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Typography() {
  return (
    <Panel title="Typography" className="xl:h-52">
      <div className="mt-3 flex flex-col gap-4 md:flex-row md:gap-5">
        <p className="shrink-0 font-display text-glyph font-bold" aria-hidden="true">
          Aa
        </p>
        <Divider vertical className="hidden md:block" />
        <div className="min-w-0 flex-1 pt-1">
          <p className="text-lead">
            <strong>Chakra Petch</strong> (Display)
          </p>
          <p className="text-micro">Bold for headlines and key sections</p>
          <p className="mt-5 text-lead">Inter (Body)</p>
          <p className="text-micro">Clean, readable, and versatile for UI and content</p>
        </div>
        <Divider vertical className="hidden md:block" />
        <div className="shrink-0 xl:pr-4">
          <p className="font-display text-specimen font-bold uppercase">H1 Headline</p>
          <p className="text-caption">48 / Bold</p>
          <p className="mt-1 font-display text-title font-semibold uppercase">H2 Subhead</p>
          <p className="text-caption">24 / Semibold</p>
          <p className="mt-1 text-body">Body Text</p>
          <p className="text-caption">16 / Regular</p>
        </div>
      </div>
    </Panel>
  );
}

function Buttons() {
  return (
    <Panel title="Buttons" className="board:h-52.5">
      <div className="mt-3.5 grid grid-cols-[172fr_158fr] gap-x-3 gap-y-2.5">
        <Button icon={Sparkles}>Primary</Button>
        <Button variant="action" icon={Zap}>
          Action
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="secondary" icon={Download}>
          Export
        </Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="secondary" icon={Plus}>
          Add
        </Button>
      </div>
    </Panel>
  );
}

function Pills() {
  return (
    <Panel title="Pills / Tags" className="board:h-52.5 board:px-5">
      <div className="mt-4 flex flex-col gap-4.5">
        <div className="flex flex-wrap gap-4">
          <Badge tone="pro" icon={Zap}>
            Pro
          </Badge>
          <Badge tone="free">Free</Badge>
          <Badge tone="new">New</Badge>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Badge dot>AI Enhanced</Badge>
          <Badge icon={Box}>Generated</Badge>
        </div>
        <div className="flex max-w-72 justify-between gap-2">
          <ChoicePill selected>1:1</ChoicePill>
          <ChoicePill>4:5</ChoicePill>
          <ChoicePill>16:9</ChoicePill>
        </div>
      </div>
    </Panel>
  );
}

function Forms() {
  return (
    <Panel title="Form elements" className="board:h-52.5 board:px-5.5">
      <div className="mt-3.5 flex flex-col items-start gap-2.5">
        <TextField label="Email address" type="email" placeholder="Email address" icon={Mail} />
        <PasswordField label="Password" defaultValue="password" autoComplete="off" />
        <Checkbox defaultChecked className="mt-1.5 ml-2">
          Remember me
        </Checkbox>
      </div>
    </Panel>
  );
}

function Cards() {
  return (
    <Panel title="Cards / Containers" className="board:h-52.5 board:px-2.5">
      <div className="mt-4">
        <ActionCard icon={ImageIcon} title="Generate Ad" description="Create product ads with AI." />
      </div>
    </Panel>
  );
}

function ImageStyles() {
  return (
    <Panel title="Image styles" className="board:h-51.5 board:px-6">
      <div className="mt-4 grid grid-cols-[131fr_110fr_96fr] gap-2.5">
        <ImageTile src={perfume} alt="Perfume bottle" className="h-34 w-full" />
        <ImageTile src={lily} alt="White lily" className="h-34 w-full" />
        <ImageTile src={fabric} alt="Folded white fabric" className="h-34 w-full" />
      </div>
    </Panel>
  );
}

function Navigation() {
  return (
    <Panel title="Navigation" className="board:h-51.5 board:px-7">
      <nav aria-label="Navigation example" className="mt-2.5 flex flex-col gap-1.75">
        <NavItem href="#" icon={House} active>
          Home
        </NavItem>
        <NavItem href="#" icon={Zap}>
          Plan &amp; Billing
        </NavItem>
        <NavItem href="#" icon={SlidersHorizontal}>
          Preferences
        </NavItem>
        <NavItem href="#" icon={LogOut}>
          Sign Out
        </NavItem>
      </nav>
    </Panel>
  );
}

function OtherElements() {
  return (
    <Panel title="Other elements" className="board:h-51.5 board:px-6">
      <div className="mt-4 flex max-w-70 justify-between gap-1">
        <IconButton icon={Upload} label="Upload" />
        <IconButton icon={Download} label="Download" />
        <IconButton icon={Pencil} label="Edit" />
        <IconButton icon={Trash2} label="Delete" />
        <IconButton icon={Heart} label="Favorite" />
      </div>
      <Divider className="my-4.5" />
      <div className="flex items-center justify-between gap-6">
        <CornerBrackets className="h-14.5 w-19" />
        <Barcode className="h-8.5 w-36" />
      </div>
    </Panel>
  );
}

function Spacing() {
  return (
    <Panel title="Spacing" note="(8pt system)" className="board:h-51.5 board:px-6">
      <ul className="mt-5 flex items-end justify-between gap-2 px-1">
        {spacing.map((item) => (
          <li key={item.step} className="flex flex-col items-center gap-2">
            <span className={`block bg-mint ${item.className}`} />
            <span className="text-label">{item.step}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
