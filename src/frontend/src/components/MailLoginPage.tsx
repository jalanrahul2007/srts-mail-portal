import { Eye, EyeOff, HelpCircle, Lock, Mail, Shield } from "lucide-react";
import { useState } from "react";

export default function MailLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.22 0.12 240) 0%, oklch(0.30 0.14 220) 40%, oklch(0.38 0.15 190) 100%)",
      }}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5">
        {/* SRTS Logo — TCS-inspired badge */}
        <div className="flex items-center gap-4">
          <div
            className="flex items-center shrink-0"
            aria-label="SR Technology Solutions"
          >
            {/* Blue block - SR */}
            <div
              className="flex items-center justify-center font-display font-bold text-white select-none"
              style={{
                background: "oklch(0.42 0.14 240)",
                width: 52,
                height: 44,
                fontSize: 18,
                letterSpacing: "0.02em",
                borderRadius: "4px 0 0 4px",
              }}
            >
              SR
            </div>
            {/* Teal block - TS */}
            <div
              className="flex items-center justify-center font-display font-bold text-white select-none"
              style={{
                background: "oklch(0.52 0.18 170)",
                width: 40,
                height: 44,
                fontSize: 18,
                letterSpacing: "0.02em",
                borderRadius: "0 4px 4px 0",
              }}
            >
              TS
            </div>
          </div>
          <div>
            <p
              className="font-display font-semibold leading-tight"
              style={{
                color: "rgba(255,255,255,0.96)",
                fontSize: 15,
                letterSpacing: "0.01em",
              }}
            >
              SR Technology Solutions
            </p>
            <p
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: 11,
                letterSpacing: "0.08em",
                fontFamily: "var(--font-body)",
              }}
            >
              ENTERPRISE MAIL PORTAL
            </p>
          </div>
        </div>

        {/* Cisco PT simulation badge */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{
            background: "rgba(255,255,255,0.10)",
            border: "1px solid rgba(255,255,255,0.18)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: "oklch(0.75 0.18 140)",
              boxShadow: "0 0 5px oklch(0.75 0.18 140)",
            }}
          />
          <span
            className="font-display font-medium"
            style={{
              color: "rgba(255,255,255,0.80)",
              fontSize: 11,
              letterSpacing: "0.08em",
            }}
          >
            CISCO PT SIMULATION
          </span>
        </div>
      </header>

      {/* Main content — login card */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div
          className="w-full"
          style={{ maxWidth: 440 }}
          data-ocid="login.card"
        >
          {/* Card */}
          <div
            className="rounded-xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.98)",
              boxShadow:
                "0 24px 60px rgba(0,0,0,0.28), 0 4px 16px rgba(0,0,0,0.12)",
            }}
          >
            {/* Card top accent strip */}
            <div
              className="h-1 w-full"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.42 0.14 240), oklch(0.52 0.18 170))",
              }}
            />

            <div className="px-10 py-9">
              {/* Card header with inline logo */}
              <div className="flex flex-col items-center mb-8">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="flex items-center shrink-0">
                    <div
                      className="flex items-center justify-center font-display font-bold text-white"
                      style={{
                        background: "oklch(0.42 0.14 240)",
                        width: 36,
                        height: 30,
                        fontSize: 12,
                        borderRadius: "3px 0 0 3px",
                      }}
                    >
                      SR
                    </div>
                    <div
                      className="flex items-center justify-center font-display font-bold text-white"
                      style={{
                        background: "oklch(0.52 0.18 170)",
                        width: 28,
                        height: 30,
                        fontSize: 12,
                        borderRadius: "0 3px 3px 0",
                      }}
                    >
                      TS
                    </div>
                  </div>
                  <span
                    className="font-display font-semibold"
                    style={{ color: "oklch(0.22 0.08 240)", fontSize: 14 }}
                  >
                    SR Technology Solutions
                  </span>
                </div>
                <h1
                  className="font-display font-bold text-center"
                  style={{
                    color: "oklch(0.18 0.10 240)",
                    fontSize: 24,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Sign in to your mail
                </h1>
                <p
                  className="mt-1.5 text-center"
                  style={{
                    color: "oklch(0.50 0.012 230)",
                    fontSize: 14,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Use your SRTS corporate email credentials
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block font-display font-medium mb-1.5"
                    style={{ color: "oklch(0.28 0.06 230)", fontSize: 13 }}
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{
                        color:
                          focusedField === "email"
                            ? "oklch(0.42 0.14 240)"
                            : "oklch(0.62 0.015 230)",
                        width: 16,
                        height: 16,
                      }}
                    />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@srts.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      data-ocid="login.email_input"
                      className="w-full pl-10 pr-4 py-3 rounded-lg text-sm outline-none transition-all duration-200"
                      style={{
                        background: "oklch(0.975 0.006 230)",
                        border: `1.5px solid ${focusedField === "email" ? "oklch(0.42 0.14 240)" : "oklch(0.88 0.010 230)"}`,
                        color: "oklch(0.18 0.015 230)",
                        fontFamily: "var(--font-body)",
                        boxShadow:
                          focusedField === "email"
                            ? "0 0 0 3px oklch(0.42 0.14 240 / 0.12)"
                            : "none",
                      }}
                      required
                    />
                  </div>
                </div>

                {/* Password field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block font-display font-medium mb-1.5"
                    style={{ color: "oklch(0.28 0.06 230)", fontSize: 13 }}
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{
                        color:
                          focusedField === "password"
                            ? "oklch(0.42 0.14 240)"
                            : "oklch(0.62 0.015 230)",
                        width: 16,
                        height: 16,
                      }}
                    />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => setFocusedField(null)}
                      data-ocid="login.password_input"
                      className="w-full pl-10 pr-11 py-3 rounded-lg text-sm outline-none transition-all duration-200"
                      style={{
                        background: "oklch(0.975 0.006 230)",
                        border: `1.5px solid ${focusedField === "password" ? "oklch(0.42 0.14 240)" : "oklch(0.88 0.010 230)"}`,
                        color: "oklch(0.18 0.015 230)",
                        fontFamily: "var(--font-body)",
                        boxShadow:
                          focusedField === "password"
                            ? "0 0 0 3px oklch(0.42 0.14 240 / 0.12)"
                            : "none",
                      }}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      data-ocid="login.password_toggle"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded p-0.5 transition-colors duration-150"
                      style={{ color: "oklch(0.55 0.012 230)" }}
                    >
                      {showPassword ? (
                        <EyeOff style={{ width: 16, height: 16 }} />
                      ) : (
                        <Eye style={{ width: 16, height: 16 }} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember me + Forgot password row */}
                <div className="flex items-center justify-between pt-0.5">
                  <label
                    className="flex items-center gap-2.5 cursor-pointer select-none"
                    data-ocid="login.remember_me_checkbox"
                  >
                    <div className="relative">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <div
                        className="w-4 h-4 rounded flex items-center justify-center transition-all duration-150"
                        style={{
                          background: rememberMe
                            ? "oklch(0.42 0.14 240)"
                            : "transparent",
                          border: `1.5px solid ${rememberMe ? "oklch(0.42 0.14 240)" : "oklch(0.80 0.012 230)"}`,
                        }}
                      >
                        {rememberMe && (
                          <svg
                            width="9"
                            height="7"
                            viewBox="0 0 9 7"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M1 3.5L3.5 6L8 1"
                              stroke="white"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span
                      style={{
                        color: "oklch(0.42 0.015 230)",
                        fontSize: 13,
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      Remember me
                    </span>
                  </label>
                  <a
                    href="#forgot"
                    data-ocid="login.forgot_password_link"
                    className="transition-colors duration-150 hover:underline"
                    style={{
                      color: "oklch(0.42 0.14 240)",
                      fontSize: 13,
                      fontFamily: "var(--font-body)",
                      fontWeight: 500,
                    }}
                  >
                    Forgot Password?
                  </a>
                </div>

                {/* Sign In button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  data-ocid="login.submit_button"
                  className="w-full py-3 rounded-lg font-display font-semibold text-white transition-all duration-200 relative overflow-hidden mt-2"
                  style={{
                    background: isLoading
                      ? "oklch(0.55 0.10 240)"
                      : "linear-gradient(135deg, oklch(0.38 0.16 240) 0%, oklch(0.42 0.14 240) 100%)",
                    fontSize: 15,
                    letterSpacing: "0.01em",
                    boxShadow: isLoading
                      ? "none"
                      : "0 4px 16px oklch(0.42 0.14 240 / 0.35)",
                    cursor: isLoading ? "not-allowed" : "pointer",
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "linear-gradient(135deg, oklch(0.34 0.18 240) 0%, oklch(0.38 0.16 240) 100%)";
                      (e.currentTarget as HTMLButtonElement).style.boxShadow =
                        "0 6px 20px oklch(0.42 0.14 240 / 0.45)";
                      (e.currentTarget as HTMLButtonElement).style.transform =
                        "translateY(-1px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isLoading) {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "linear-gradient(135deg, oklch(0.38 0.16 240) 0%, oklch(0.42 0.14 240) 100%)";
                      (e.currentTarget as HTMLButtonElement).style.boxShadow =
                        "0 4px 16px oklch(0.42 0.14 240 / 0.35)";
                      (e.currentTarget as HTMLButtonElement).style.transform =
                        "translateY(0)";
                    }
                  }}
                >
                  {isLoading ? (
                    <span
                      className="flex items-center justify-center gap-2"
                      data-ocid="login.loading_state"
                    >
                      <svg
                        className="animate-spin"
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="rgba(255,255,255,0.35)"
                          strokeWidth="3"
                        />
                        <path
                          d="M12 2a10 10 0 0 1 10 10"
                          stroke="white"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                      Signing in…
                    </span>
                  ) : (
                    "Sign In"
                  )}
                </button>

                {/* Divider + SSO */}
                <div className="flex items-center gap-3 pt-1">
                  <div
                    className="flex-1 h-px"
                    style={{ background: "oklch(0.90 0.008 230)" }}
                  />
                  <span
                    style={{
                      color: "oklch(0.65 0.012 230)",
                      fontSize: 12,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    or
                  </span>
                  <div
                    className="flex-1 h-px"
                    style={{ background: "oklch(0.90 0.008 230)" }}
                  />
                </div>

                {/* SSO button */}
                <button
                  type="button"
                  data-ocid="login.sso_button"
                  className="w-full py-2.5 rounded-lg font-display font-medium transition-all duration-200 flex items-center justify-center gap-2"
                  style={{
                    background: "oklch(0.975 0.006 230)",
                    border: "1.5px solid oklch(0.88 0.010 230)",
                    color: "oklch(0.35 0.08 240)",
                    fontSize: 14,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "oklch(0.96 0.010 240)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "oklch(0.68 0.08 240)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "oklch(0.975 0.006 230)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "oklch(0.88 0.010 230)";
                  }}
                >
                  <Shield style={{ width: 15, height: 15 }} />
                  Single Sign-On (SSO)
                </button>
              </form>

              {/* Card footer */}
              <div
                className="mt-7 pt-6 flex justify-center"
                style={{ borderTop: "1px solid oklch(0.93 0.008 230)" }}
              >
                <a
                  href="mailto:support@srts.com"
                  data-ocid="login.help_link"
                  className="flex items-center gap-1.5 transition-colors duration-150 hover:underline"
                  style={{
                    color: "oklch(0.52 0.08 230)",
                    fontSize: 13,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  <HelpCircle style={{ width: 14, height: 14 }} />
                  Need help? Contact IT Support
                </a>
              </div>
            </div>
          </div>

          {/* Security notice below card */}
          <p
            className="text-center mt-5"
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 12,
              fontFamily: "var(--font-body)",
              letterSpacing: "0.01em",
            }}
          >
            This is a secured enterprise portal. Unauthorized access is
            prohibited.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="px-8 py-4 flex items-center justify-between flex-wrap gap-2"
        style={{
          background: "rgba(0,0,0,0.20)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 12,
            fontFamily: "var(--font-body)",
          }}
        >
          SR Technology Solutions © {new Date().getFullYear()} |
          support@srts.com | All Rights Reserved
        </p>
        <div className="flex items-center gap-4">
          <span
            className="px-2 py-0.5 rounded"
            style={{
              background: "rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.45)",
              fontSize: 11,
              fontFamily: "var(--font-body)",
              letterSpacing: "0.06em",
            }}
          >
            MAIL SERVER v2.1
          </span>
          <a
            href="https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=srts-mail"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "rgba(255,255,255,0.30)",
              fontSize: 11,
              fontFamily: "var(--font-body)",
            }}
          >
            Built with caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
