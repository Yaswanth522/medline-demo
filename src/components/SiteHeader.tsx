"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MedlineLogo } from "@/components/MedlineLogo";
import { SignInModal } from "@/components/SignInModal";
import { catalogNav, consumerNav, learnNav } from "@/data/navigation";
import { clearYellowMessengerPayload } from "@/lib/yellow-messenger";

function IconMenu() {
  return (
    <svg width="28" height="28" fill="none" aria-hidden>
      <path
        stroke="#0052CC"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3.386 13.545h20.317M3.386 6.772h20.317M3.386 20.317h20.317"
      />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="24" height="24" fill="none" aria-hidden>
      <path
        stroke="#0052CC"
        d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.35-4.35"
      />
    </svg>
  );
}

function IconChevron() {
  return (
    <svg width="8" height="14" fill="none" className="shrink-0 opacity-70" aria-hidden>
      <path
        stroke="#002D72"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m1 13 6-6-6-6"
      />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <nav
        className="mx-auto flex w-full max-w-[1456px] items-center gap-4 px-[7%] py-3"
        aria-label="Primary"
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 md:gap-6">
          <button
            type="button"
            className="flex items-center gap-2 rounded-sm text-[#0052CC] outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0052CC]"
            aria-expanded={open}
            aria-controls="site-nav-drawer"
            onClick={() => setOpen(true)}
          >
            <IconMenu />
            <span className="hidden text-sm font-semibold uppercase tracking-wide sm:inline">
              Menu
            </span>
          </button>
          <Link href="/" className="shrink-0 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0052CC]">
            <MedlineLogo size={52} />
          </Link>
        </div>

        <form
          className="hidden max-w-xl flex-1 md:flex"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="site-search" className="sr-only">
            Search Medline.com
          </label>
          <div className="flex w-full items-stretch overflow-hidden rounded border border-neutral-300">
            <input
              id="site-search"
              type="search"
              placeholder="Search Medline.com"
              className="min-w-0 flex-1 px-3 py-2 text-sm text-[#002d72] placeholder:text-neutral-500 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0052CC]"
              autoComplete="off"
            />
            <button
              type="submit"
              className="flex items-center justify-center border-l border-neutral-300 bg-white px-3 text-[#0052CC] hover:bg-neutral-50"
              aria-label="Submit search"
            >
              <IconSearch />
            </button>
          </div>
        </form>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="hidden rounded-sm px-2 py-2 text-sm font-semibold text-[#0052CC] sm:block"
            onClick={() => {
              if (loggedIn) {
                clearYellowMessengerPayload();
                setLoggedIn(false);
              } else {
                setLoginOpen(true);
              }
            }}
          >
            <span className={`header-login${loggedIn ? " is-logged-in" : ""}`}>
              {loggedIn ? "Logout" : "Sign In/Register"}
            </span>
          </button>
          <button
            type="button"
            className="rounded-sm px-2 py-2 text-xs font-semibold text-[#0052CC] sm:hidden"
            onClick={() => {
              if (loggedIn) {
                clearYellowMessengerPayload();
                setLoggedIn(false);
              } else {
                setLoginOpen(true);
              }
            }}
          >
            <span className={`header-login${loggedIn ? " is-logged-in" : ""}`}>
              {loggedIn ? "Logout" : "Sign in"}
            </span>
          </button>
          <button
            type="button"
            className="rounded-full p-1 sm:hidden"
            aria-label="Search"
          >
            <svg width="30" height="30" fill="none" aria-hidden>
              <circle cx="15" cy="15" r="14.5" stroke="#0052CC" />
              <path
                stroke="#0052CC"
                d="M14.25 19.5a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM21.75 21l-3.262-3.262"
              />
            </svg>
          </button>
          <span className="hidden md:inline-block" aria-hidden>
            <svg width="40" height="40" fill="none" aria-label="USA">
              <circle cx="20" cy="20" r="19.5" stroke="#0052CC" />
              <path
                fill="#DE350B"
                d="M30.147 19.676h-9.972v1.648h9.972zM30.147 16.827h-9.972v1.647h9.972zM30.147 25.353H9V27h21.147zM30.147 22.526H9v1.647h21.147zM30.147 14h-9.972v1.647h9.972z"
              />
              <path fill="#0052CC" d="M18.973 14H9v7.324h9.973z" />
            </svg>
          </span>
        </div>
      </nav>

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/40"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div
            id="site-nav-drawer"
            className="fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col bg-white shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-[#344563]">
                Navigation
              </span>
              <button
                type="button"
                className="rounded-full p-2 text-[#0052CC] outline-offset-2 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <svg width="24" height="24" fill="none" aria-hidden>
                  <path
                    stroke="#0052CC"
                    strokeWidth="2"
                    d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10ZM15 9l-6 6M9 9l6 6"
                  />
                </svg>
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
              <div className="mb-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#344563]">
                  Learn
                </p>
                <div className="h-px bg-neutral-200" />
                <ul className="mt-3 space-y-1">
                  {learnNav.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        className="flex w-full cursor-pointer items-center justify-between gap-2 border-0 bg-transparent py-2 text-left text-base font-semibold text-[#002d72] hover:text-[#0052cc]"
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                        <IconChevron />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mb-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#344563]">
                  Shop Product Catalog
                </p>
                <div className="h-px bg-neutral-200" />
                <ul className="mt-3 max-h-[40vh] space-y-1 overflow-y-auto pr-1">
                  {catalogNav.map((item) => (
                    <li key={item.href}>
                      <button
                        type="button"
                        className="flex w-full cursor-pointer items-center justify-between gap-2 border-0 bg-transparent py-2 text-left text-base font-semibold text-[#002d72] hover:text-[#0052cc]"
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                        <IconChevron />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#344563]">
                  Consumer
                </p>
                <div className="h-px bg-neutral-200" />
                <ul className="mt-3 space-y-1">
                  {consumerNav.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        className="flex w-full cursor-pointer items-center justify-between gap-2 border-0 bg-transparent py-2 text-left text-base font-semibold text-[#002d72] hover:text-[#0052cc]"
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                        <IconChevron />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </>
      ) : null}

      <SignInModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSignedIn={() => setLoggedIn(true)}
      />
    </header>
  );
}
