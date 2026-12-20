import { Bell, Box, Tag } from "lucide-react";
import type { ImageProps } from "next/image";
import { AccountButton } from "./account-button";
import { CreditsPill } from "./credits-pill";
import { IconButton } from "./icon-button";
import { Logo } from "./logo";
import { NavPill } from "./nav-pill";

/** Stacks in three rows on a phone; one row from xl. */
export function SiteHeader({
  active,
  credits,
  avatar,
}: {
  active: "studio" | "pricing";
  credits: number;
  avatar: ImageProps["src"];
}) {
  return (
    <header className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-panel border border-line px-3 py-2.5 sm:px-4 xl:grid-cols-[1fr_auto_1fr] xl:pr-6 xl:pl-11">
      <Logo />
      <nav
        aria-label="Main"
        className="order-3 col-span-2 flex justify-center gap-3 xl:order-none xl:col-span-1 xl:-translate-x-13 xl:gap-7"
      >
        <NavPill href="/" icon={Box} active={active === "studio"}>
          Studio
        </NavPill>
        <NavPill href="/pricing" prefetch={false} icon={Tag} active={active === "pricing"}>
          Pricing
        </NavPill>
      </nav>
      <div className="contents xl:flex xl:items-center xl:justify-end xl:gap-7">
        <div className="order-4 col-span-2 justify-self-center xl:order-none">
          <CreditsPill credits={credits} />
        </div>
        <div className="col-start-2 row-start-1 flex items-center gap-2 sm:gap-3 xl:gap-8">
          <IconButton icon={Bell} label="Notifications" shape="round" />
          <AccountButton avatar={avatar} />
        </div>
      </div>
    </header>
  );
}
