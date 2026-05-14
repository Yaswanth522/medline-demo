"use client";

import { useEffect, useId, useRef, useState } from "react";
import { updateYellowMessengerWithEmail } from "@/lib/yellow-messenger";

type SignInModalProps = {
  open: boolean;
  onClose: () => void;
  /** Called after Yellow payload is updated (demo script after login). */
  onSignedIn: () => void;
};

/** Inline arrow from saved Medline homepage flyout (`for-yourself-link`). */
function ForYourselfArrowIcon() {
  return (
    <svg
      width="12"
      height="10"
      viewBox="0 0 12 10"
      className="arrow-up-down jsx-2328081250 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        fill="#002D72"
        d="m8.7529 5.7087v.9554 1.4776c0 .1365.0088.2780-.0075.4133.0075-.0552.0150-.1115.0226-.1666-.0113.0839-.0338.1640-.0652.2429.0213-.0501.0426-.1001.0627-.1490-.0326.0764-.0739.1465-.1240.2129.0325-.0426.0651-.0839.0977-.1265-.0514.0651-.1090.1227-.1728.1728.0425-.0325.0839-.0651.1264-.0976-.0663 0.05-.1365.0914-.2128.1239 0.05-.0213.1001-.0426.1490-.0626-.0789.0326-.1591.0539-.2430.0651.0551-.0075.1115-.0150.1666-.0225-.0927.0113-.1878.0075-.2818.0075h-.4908-1.6517-2.0185-1.7281c-.2680 0-.5359.0013-.8039 0-.0426 0-.0839-.0025-.1265-.0075.0551.0075.1115.0150.1665.0225-.0838-.0112-.1640-.0338-.2429-.0651.0501.0213.1002.0426.1490.0626-.0763-.0325-.1465-.0739-.2128-.1239.0425.0325.0839.0651.1264.0976-.0651-.0513-.1227-.1089-.1728-.1728.0326.0426.0651.0839.0977.1265-.0501-.0664-.0914-.1365-.1240-.2129.0213.0501.0426.1002.0626.1490-.0325-.0789-.0538-.1590-.0651-.2429.0075.0551.0151.1114.0226.1666-.0113-.0927-.0075-.1879-.0075-.2818v-.4909-1.6516-2.0186-1.728c0-.2680-.0013-.5360 0-.8039 0-.0426.0025-.0840.0075-.1265-.0075.0551-.0151.1114-.0226.1665.0113-.0839.0338-.1640.0651-.2429-.0212.0501-.0425.1002-.0626.1490.0326-.0764.0739-.1465.1240-.2129-.0326.0426-.0651.0839-.0977.1265.0514-.0651.1090-.1227.1728-.1728-.0425.0325-.0839.0651-.1264.0977.0663-.0501.1365-.0914.2128-.1240-.0501.0213-.1001.0426-.1490.0626.0789-.0326.1591-.0538.2429-.0651-.0550.0075-.1114.0150-.1665.0225.1753-.0212.3581-.0075.5347-.0075h1.0907 1.3436 1.1771c.1903 0 .3806.0025.5710 0h.0075c.1603 0 .3293-.0701.4433-.1828.1089-.10894.1903-.28676.1828-.44328-.0075-.16154-.0601-.32933-.1828-.44328-.1227-.11270-.2730-.18283-.4433-.18283-.2367.0000031-.4733.0000031-0.71.0000031h-1.5665-1.5841c-.2479 0-.4946-.0025044-.7425 0-.2743.0025044-.5460.073880-.78391.20912-.24042.13775-.45455.35187-.58728.59355-.13775.25172-.20161.52592-.20161.81272v.7601 1.4212 1.6892 1.5816 1.0919.2429c0 .3218.087655.6574 0.283.9179.05384.0726.10894.1478.17280.2129.06762.0688.14776.1264.22415.1840.11520.0865.24293.1416.37815.1929.1628.0639.3456.0877.5197.0889h.1816 1.0042 1.5415 1.6967 1.4764.8628c.1552 0 .3080-.0113.4608-.0451.5522-.1227 1.0268-.5973 1.1545-1.1483.0467-.1966.0467-.3869.0467-.5847v-.6675-1.5652-.2880c0-.1603-.0705-.3294-.1832-.4433-.1089-.1090-.2867-.1903-.4433-.1828-.1615.0075-.3293.0601-.4432.1828-.1102.1302-.1804.2805-.1804.4508z"
      />
      <path
        fill="#002D72"
        d="m11.87 3.2359v-.8791-1.4025-.32429c0-.33810-.287-.62610-.626-.62610-.293-.0000038-.586-.0000038-.879-.0000038h-1.4029-.3243c-.1603 0-.3293.070124-.4433.18282-.1089.10894-.1903.28675-.1828.44328.0075.16154.0601.32933.1828.44329.1227.1127.2730.1828.4433.1828h.8791 1.4021.325c-.210-.2091-.417-.41697-.626-.62609v.87909 1.4024.3244c0 .1602.070.3293.182.4432.109.1090.287.1904.444.1829.161-.0076.329-.0601.443-.1829.111-.1227.183-.2729.183-.4432z"
      />
      <path
        fill="#002D72"
        d="m5.576 7.1823c.0538-.0538.1089-.1089.1628-.1628.1477-.1477.2955-.2955.4432-.4433.2204-.2203.4396-.4395 0.66-.6599.2667-.2667.5334-.5334.8014-.8014.2930-.2930.5848-.5847.8778-.8778.2955-.2955.5910-.5910.8853-.8853.2767-.2767.5535-.5535.8305-.8302.233-.2329.465-.4658.697-.6975.168-.1678.334-.3343.502-.5021.080-.0802.161-.1578.240-.2392.003-.0037.007-.0075.010-0.01.114-.11395.182-.28175.182-.44328 0-.15403-.067-.33685-.182-.44329-.120-.10894-.276-.19033-.444-.18282-.166.007514-.323.063863-.443.18282-.054.05385-.109.10895-.163.16279-.148.14776-.295.29552-.443.44328-.2205.22040-.4396.43950-0.66.65990-.2668.2667-.5335.5335-.8015.8014-.2930.2930-.5847.5848-.8777.8778-.2956.2956-.5911.5911-.8854.8853-.2767.2768-.5534.5535-.8302.8303-.2329.2329-.4658.4658-.6975.6974-.1678.1678-.3343.3344-.5021.5022-.0801.0801-.1603.1578-.2392.2391-.0037.0038-.0075.0075-0.01.0101-.1139.1139-.1828.2817-.1828.4432 0 .1541.0676.3369.1828.4433.1190.1090.2755.1904.4433.1829.1665-.0076.3231-.0639.4433-.1829z"
      />
    </svg>
  );
}

const FLYOUT_EXIT_MS = 380;

/**
 * Same DOM/class structure as Medline saved homepage flyout
 * (`Medline – Medical supply products and supply chain solutions company.html`).
 * Slide-in from the right + scrim fade (see `medline-flyout-login.css`).
 */
export function SignInModal({ open, onClose, onSignedIn }: SignInModalProps) {
  const titleId = useId();
  const firstField = useRef<HTMLInputElement>(null);
  /** Keeps the flyout mounted until the close transition finishes */
  const [inDom, setInDom] = useState(false);
  /** Drives CSS transitions (panel + backdrop) */
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (open) {
      queueMicrotask(() => setInDom(true));
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setEntered(true));
      });
      return () => cancelAnimationFrame(id);
    }
    queueMicrotask(() => setEntered(false));
    const t = window.setTimeout(() => setInDom(false), FLYOUT_EXIT_MS);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!entered) return;
    firstField.current?.focus();
  }, [entered]);

  useEffect(() => {
    if (!inDom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inDom, onClose]);

  useEffect(() => {
    document.body.style.overflow = inDom ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [inDom]);

  if (!inDom) return null;

  const motionClass = entered ? "is-open" : "";

  return (
    <>
      <button
        type="button"
        className={`sign-in-flyout-backdrop ${motionClass}`}
        aria-label="Close sign in"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        id="flyout-menu-container"
        className={`mfe-flyout-login-root sign-in-flyout-panel ${motionClass} fixed inset-y-0 right-0 z-[70] flex h-[100dvh] w-full max-w-[min(100vw,400px)] flex-col bg-white`}
      >
        <div className="jsx-510930910 flyout-container min-h-0 flex-1">
          <div className="jsx-510930910 mfe-flyout-menu min-h-0 flex-1">
            <div className="jsx-3035228489 container">
              <button
                type="button"
                className="jsx-3035228489 close-button"
                aria-label="Close"
                onClick={onClose}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                    stroke="#0052CC"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15 9L9 15"
                    stroke="#0052CC"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 9L15 15"
                    stroke="#0052CC"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className="jsx-3035228489 flyout-wrapper">
                <p id={titleId} className="sr-only">
                  Account login
                </p>
                <form
                  method="post"
                  action="https://www.medline.com/service/login.jsp"
                  className="jsx-805023848"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const userEmail = String(fd.get("userId") ?? "").trim();
                    if (!userEmail) return;
                    updateYellowMessengerWithEmail(userEmail);
                    onSignedIn();
                    onClose();
                  }}
                >
                  <div className="jsx-805023848 block-header">Account Login</div>
                  <div className="jsx-805023848 d-none" aria-hidden />
                  <div className="jsx-805023848 block-subheader">Login</div>
                  <div className="jsx-805023848 form-section">
                    <div className="jsx-1166832880 uiline-form-group">
                      <label htmlFor="Username-input" className="jsx-1166832880 label">
                        Username
                      </label>
                      <input
                        ref={firstField}
                        name="userId"
                        type="text"
                        id="Username-input"
                        className="jsx-1166832880 uiline-form-control form-input-control"
                        autoComplete="username"
                        defaultValue=""
                      />
                      <span className="jsx-1166832880 error-text" />
                    </div>
                    <div className="jsx-1166832880 uiline-form-group">
                      <label htmlFor="Password-input" className="jsx-1166832880 label">
                        Password
                      </label>
                      <input
                        name="password"
                        type="password"
                        id="Password-input"
                        className="jsx-1166832880 uiline-form-control form-input-control"
                        autoComplete="current-password"
                        defaultValue=""
                      />
                      <span className="jsx-1166832880 error-text" />
                      <div className="jsx-1166832880 sub-text">
                        <a
                          href="https://www.medline.com/account/forgot-password.jsp"
                          className="jsx-805023848 uiline-link uiline-link-regular helper-text"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Forgot Username or Password?
                        </a>
                      </div>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="jsx-805023848 uiline-btn uiline-btn-primary login-button"
                  >
                    Login
                  </button>
                </form>

                <div className="jsx-2125957332 register-block">
                  <div className="jsx-2125957332 register-block-desktop">
                    <div className="jsx-2125957332 block-header">Register</div>
                    <div className="jsx-2125957332 register-text">
                      Register for a Username or Online Business Account.
                    </div>
                    <a
                      href="https://www.medline.com/account/signup/signup.jsp"
                      className="jsx-2125957332 uiline-btn uiline-btn-secondary button-outline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Register
                    </a>
                  </div>
                  <div className="jsx-2125957332 register-block-mobile">
                    New to Medline?
                    <br className="jsx-2125957332" />
                    <br className="jsx-2125957332" />
                    <a
                      className="jsx-u1240992385 uiline-link uiline-link-regular-sm"
                      href="https://www.medline.com/account/signup/signup.jsp"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Register for an account
                    </a>{" "}
                    on the full site.
                  </div>
                </div>

                <div className="jsx-551264520 for-yourself-block">
                  <div className="jsx-551264520 block-header">For Yourself</div>
                  <a
                    className="jsx-u1240992385 uiline-link uiline-link-regular-sm for-yourself-link"
                    href="https://athome.medline.com/?utm_source=medline-login-modal&utm_medium=referral&utm_campaign=MCOMVISIT"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Shop Medline AtHome{" "}
                    <ForYourselfArrowIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
