import { Bell, Box, Heart, House, Image as ImageIcon, Mail, Sparkles, Tag } from "lucide-react";
import type { ReactNode } from "react";
import { AccountButton } from "@/components/ui/account-button";
import { ActionCard } from "@/components/ui/action-card";
import { AdTile } from "@/components/ui/ad-tile";
import { Badge } from "@/components/ui/badge";
import { ChatRow } from "@/components/ui/chat-row";
import { Frame } from "@/components/ui/frame";
import { Message } from "@/components/ui/message";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ChoicePill } from "@/components/ui/choice-pill";
import { CreditsPill } from "@/components/ui/credits-pill";
import { IconButton } from "@/components/ui/icon-button";
import { NavItem } from "@/components/ui/nav-item";
import { NavPill } from "@/components/ui/nav-pill";
import { Panel } from "@/components/ui/panel";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import avatar from "../_assets/avatar.png";
import perfume from "../_assets/perfume.png";
import { InputStates } from "./studio-states";

const variants = ["primary", "action", "secondary", "ghost"] as const;

const textSizes = [
  ["glyph · 128", "font-display text-glyph font-bold"],
  ["hero · 80", "font-display text-hero font-bold"],
  ["h1 · 48", "font-display text-h1 font-bold"],
  ["specimen · 31", "font-display text-specimen font-bold"],
  ["wordmark · 30", "font-display text-wordmark font-bold"],
  ["h2 · 24", "font-display text-h2 font-semibold"],
  ["title · 23", "font-display text-title font-bold"],
  ["nav · 19", "font-display text-nav font-semibold"],
  ["lead · 18", "text-lead"],
  ["body · 16", "text-body"],
  ["ui · 15", "text-ui"],
  ["label · 14", "text-label"],
  ["caption · 13", "text-caption"],
  ["micro · 12", "text-micro"],
  ["tiny · 11", "text-tiny"],
];

const colors = [
  ["black", "bg-black"],
  ["teal-bright", "bg-teal-bright"],
  ["mint-soft", "bg-mint-soft"],
  ["sand", "bg-sand"],
  ["line", "bg-line"],
  ["line-soft", "bg-line-soft"],
  ["muted", "bg-muted"],
  ["danger", "bg-danger"],
];

const glows = [
  ["shadow-glow-teal", "size-10 rounded-tile shadow-glow-teal"],
  ["shadow-glow-mint", "size-10 rounded-tile shadow-glow-mint"],
  ["glow-streak", "h-3 w-28 glow-streak"],
  ["glow-rule", "h-0.75 w-28 glow-rule"],
];

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-t border-line-soft py-4 md:flex-row md:items-start">
      <h3 className="w-32 shrink-0 pt-2 text-caption font-bold">{label}</h3>
      <div className="flex min-w-0 flex-1 flex-wrap items-start gap-4">{children}</div>
    </div>
  );
}

function State({
  name,
  className = "",
  children,
}: {
  name: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex max-w-full min-w-0 flex-col items-start gap-1.5 ${className}`}>
      {children}
      <span className="text-micro text-muted">{name}</span>
    </div>
  );
}

/** Not in the design image: every component in every state, and the other tokens. */
export function States() {
  return (
    <div className="mt-10 flex flex-col gap-5">
      <Panel title="Component states">
        <div className="mt-3">
          {variants.map((variant) => (
            <Row key={variant} label={`Button · ${variant}`}>
              {["default", "hover", "focus", "pressed"].map((state) => (
                <State key={state} name={state}>
                  <Button variant={variant} icon={Sparkles} data-state={state}>
                    {variant}
                  </Button>
                </State>
              ))}
              <State name="disabled">
                <Button variant={variant} icon={Sparkles} disabled>
                  {variant}
                </Button>
              </State>
              <State name="loading">
                <Button variant={variant} loading>
                  {variant}
                </Button>
              </State>
            </Row>
          ))}

          <Row label="Icon button">
            {["default", "hover", "focus", "pressed"].map((state) => (
              <State key={state} name={state}>
                <IconButton icon={Heart} label={`Favorite, ${state}`} data-state={state} />
              </State>
            ))}
            <State name="disabled">
              <IconButton icon={Heart} label="Favorite, disabled" disabled />
            </State>
            <State name="round">
              <IconButton icon={Bell} label="Notifications" shape="round" />
            </State>
          </Row>

          <Row label="Choice pill">
            {["default", "hover", "focus"].map((state) => (
              <State key={state} name={state}>
                <ChoicePill data-state={state}>4:5</ChoicePill>
              </State>
            ))}
            <State name="selected">
              <ChoicePill selected>1:1</ChoicePill>
            </State>
            <State name="disabled">
              <ChoicePill disabled>16:9</ChoicePill>
            </State>
          </Row>

          <Row label="Text field">
            {["default", "hover", "focus"].map((state) => (
              <State key={state} name={state} className="w-64">
                <TextField
                  label={`Email, ${state}`}
                  placeholder="Email address"
                  icon={Mail}
                  data-state={state}
                />
              </State>
            ))}
            <State name="filled" className="w-64">
              <TextField label="Email, filled" defaultValue="you@example.com" icon={Mail} />
            </State>
            <State name="error" className="w-64">
              <TextField
                label="Email, error"
                defaultValue="you@"
                icon={Mail}
                error="Enter a full email address."
              />
            </State>
            <State name="disabled" className="w-64">
              <TextField label="Email, disabled" placeholder="Email address" icon={Mail} disabled />
            </State>
          </Row>

          <Row label="Password field">
            <State name="hidden (press the eye to show)" className="w-64">
              <PasswordField label="Password, hidden" defaultValue="password" autoComplete="off" />
            </State>
            <State name="error" className="w-64">
              <PasswordField
                label="Password, error"
                defaultValue="pass"
                autoComplete="off"
                error="Use at least 8 characters."
              />
            </State>
            <State name="disabled" className="w-64">
              <PasswordField label="Password, disabled" defaultValue="password" disabled />
            </State>
          </Row>

          <Row label="Checkbox">
            <State name="unchecked">
              <Checkbox>Remember me</Checkbox>
            </State>
            <State name="checked">
              <Checkbox defaultChecked>Remember me</Checkbox>
            </State>
            <State name="focus">
              <Checkbox data-state="focus">Remember me</Checkbox>
            </State>
            <State name="disabled">
              <Checkbox disabled>Remember me</Checkbox>
            </State>
          </Row>

          <Row label="Action card">
            {["default", "hover", "focus", "pressed", "disabled"].map((state) => (
              <State key={state} name={state} className="w-72">
                <ActionCard
                  icon={ImageIcon}
                  title="Generate Ad"
                  description="Create product ads with AI."
                  data-state={state}
                  disabled={state === "disabled"}
                />
              </State>
            ))}
          </Row>

          <Row label="Nav pill">
            <State name="default">
              <NavPill href="#" icon={Box}>
                Studio
              </NavPill>
            </State>
            <State name="active">
              <NavPill href="#" icon={Tag} active>
                Pricing
              </NavPill>
            </State>
            {["hover", "focus"].map((state) => (
              <State key={state} name={state}>
                <NavPill href="#" icon={Box} data-state={state}>
                  Studio
                </NavPill>
              </State>
            ))}
          </Row>

          <Row label="Nav item">
            {["default", "active", "hover", "focus"].map((state) => (
              <State key={state} name={state} className="w-56">
                <NavItem href="#" icon={House} active={state === "active"} data-state={state}>
                  Home
                </NavItem>
              </State>
            ))}
          </Row>

          <Row label="Credits pill">
            <State name="default">
              <CreditsPill credits={240} />
            </State>
            <State name="empty">
              <CreditsPill credits={0} />
            </State>
          </Row>

          <Row label="Account button">
            {["default", "hover", "focus"].map((state) => (
              <State key={state} name={state}>
                <AccountButton avatar={avatar} data-state={state} />
              </State>
            ))}
            <State name="open">
              <AccountButton avatar={avatar} open />
            </State>
          </Row>
        </div>
      </Panel>

      <Panel title="Studio">
        <div className="mt-3">
          <Row label="Ad tile">
            {(["succeeded", "queued", "running", "failed"] as const).map((status) => (
              <State key={status} name={status} className="w-32">
                <AdTile status={status} src={perfume.src} label="Ad 1" />
              </State>
            ))}
            <State name="selected" className="w-32">
              <AdTile status="succeeded" src={perfume.src} label="Ad 2" selected />
            </State>
          </Row>
          <Row label="Chat row">
            {[false, true].map((active) => (
              <State key={String(active)} name={active ? "active" : "default"} className="w-72">
                <ChatRow href="#" thumbnail={perfume} title="Perfume Campaign" time="10:24" active={active} />
              </State>
            ))}
          </Row>
          <Row label="Message">
            {(["user", "assistant"] as const).map((from) => (
              <State key={from} name={from} className="w-80">
                <Message from={from} time="10:24">
                  {from === "user" ? "A luxury perfume campaign." : "Here are 3 ads."}
                </Message>
              </State>
            ))}
          </Row>
          <Row label="Frame, soft badge">
            <Frame className="w-72">
              <div className="p-2">
                <Badge tone="soft">AI product ad generator</Badge>
              </div>
            </Frame>
          </Row>
          <div className="mt-4">
            <InputStates />
          </div>
        </div>
      </Panel>

      <Panel title="Tokens">
        <div className="mt-3">
          <Row label="Type">
            <ul className="min-w-0">
              {textSizes.map(([name, className]) => (
                <li key={name} className="flex flex-wrap items-baseline gap-x-4">
                  <span className="w-28 text-micro text-muted">{name}</span>
                  <span className={className}>AdMuse</span>
                </li>
              ))}
            </ul>
          </Row>
          <Row label="More colors">
            {colors.map(([name, className]) => (
              <State key={name} name={name}>
                <span className={`block size-16 rounded-tile border border-line-soft ${className}`} />
              </State>
            ))}
          </Row>
          <Row label="Glows">
            {glows.map(([name, className]) => (
              <State key={name} name={name}>
                <span className="flex h-16 w-32 items-center justify-center">
                  <span className={`block ${className}`} />
                </span>
              </State>
            ))}
          </Row>
        </div>
      </Panel>
    </div>
  );
}
