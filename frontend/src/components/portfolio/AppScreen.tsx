// Hand-designed mobile UI mocks. Calm, human palettes — no neon/AI gradients.
// Each project has 3 screens rendered inside a phone frame.

type Theme = { bg: string; surface: string; ink: string; sub: string; accent: string; accentInk: string; line: string };

const themes: Record<string, Theme> = {
  "emergency-guidance": { bg: "#fdf6f3", surface: "#ffffff", ink: "#1f1410", sub: "#8a7a73", accent: "#c2410c", accentInk: "#fff7ed", line: "#f1e3dc" },
  "gym-training":       { bg: "#f5f4ee", surface: "#ffffff", ink: "#1a1f15", sub: "#76806a", accent: "#4d7c0f", accentInk: "#f7fee7", line: "#e8e7df" },
  "restaurant":         { bg: "#fbf6ec", surface: "#ffffff", ink: "#2a1f10", sub: "#8a7a5f", accent: "#a16207", accentInk: "#fefce8", line: "#efe6d2" },
  "ecommerce":          { bg: "#f4f4f2", surface: "#ffffff", ink: "#0f0f0f", sub: "#737373", accent: "#171717", accentInk: "#fafafa", line: "#e7e5e4" },
  "booking":            { bg: "#fbf3f4", surface: "#ffffff", ink: "#2a1216", sub: "#947079", accent: "#9f1239", accentInk: "#fff1f2", line: "#f1dde2" },
  "setu":               { bg: "#f1f3f9", surface: "#ffffff", ink: "#14193a", sub: "#6b7396", accent: "#3730a3", accentInk: "#eef2ff", line: "#dee2ee" },
  "safe-travel":        { bg: "#eff7f4", surface: "#ffffff", ink: "#0f2a23", sub: "#5e8077", accent: "#0f766e", accentInk: "#ecfdf5", line: "#d6e7e1" },
};

function Phone({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  return (
    <div className="relative w-full aspect-[9/19] mx-auto" style={{ maxWidth: 260 }}>
      <div
        className="absolute inset-0 rounded-[34px] p-[6px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]"
        style={{ background: "#0a0a0a" }}
      >
        <div className="relative w-full h-full rounded-[28px] overflow-hidden" style={{ background: theme.bg, color: theme.ink }}>
          {/* notch */}
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-black z-20" />
          {/* status bar */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-2 pb-1 text-[8px] font-medium" style={{ color: theme.ink }}>
            <span>9:41</span>
            <span className="opacity-70">●●●● 5G</span>
          </div>
          <div className="relative h-[calc(100%-22px)] overflow-hidden font-sans" style={{ fontFamily: 'DM Sans, system-ui, sans-serif' }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

const screens: Record<string, ((t: Theme) => React.ReactNode)[]> = {
  "emergency-guidance": [
    (t) => (
      <div className="px-4 pt-3 flex flex-col h-full">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Stay calm</div>
        <div className="text-[14px] font-semibold mt-0.5" style={{ color: t.ink }}>Need help now?</div>
        <div className="mt-4 flex-1 grid place-items-center">
          <div className="w-32 h-32 rounded-full grid place-items-center text-center" style={{ background: t.accent, color: t.accentInk }}>
            <div>
              <div className="text-[10px] tracking-[0.2em]">HOLD</div>
              <div className="text-[26px] font-bold leading-none mt-1">SOS</div>
              <div className="text-[8px] mt-1 opacity-80">to call 112</div>
            </div>
          </div>
        </div>
        <div className="space-y-1.5 pb-3">
          {["Share live location", "Open first-aid playbook", "Call trusted contact"].map((x) => (
            <div key={x} className="rounded-xl px-3 py-2 text-[10px] flex items-center justify-between" style={{ background: t.surface, border: `1px solid ${t.line}`, color: t.ink }}>
              <span>{x}</span><span style={{ color: t.accent }}>›</span>
            </div>
          ))}
        </div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full flex flex-col">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Playbook</div>
        <div className="text-[14px] font-semibold" style={{ color: t.ink }}>Burn — minor</div>
        <div className="mt-2 space-y-1.5">
          {[
            ["1", "Cool under running water", "10 min"],
            ["2", "Remove tight items", "Now"],
            ["3", "Cover with clean cloth", "—"],
            ["4", "Take pain relief", "If needed"],
          ].map(([n, t1, m]) => (
            <div key={n} className="rounded-xl p-2.5 flex items-center gap-2.5" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="w-6 h-6 rounded-full grid place-items-center text-[10px] font-semibold" style={{ background: t.accent, color: t.accentInk }}>{n}</div>
              <div className="flex-1">
                <div className="text-[10px] font-medium">{t1}</div>
                <div className="text-[8px]" style={{ color: t.sub }}>{m}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-auto mb-3 rounded-xl py-2.5 text-center text-[10px] font-medium" style={{ background: t.accent, color: t.accentInk }}>
          ▶ Play voice guide
        </div>
      </div>
    ),
    (t) => (
      <div className="h-full flex flex-col">
        <div className="px-4 pt-3 pb-2">
          <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Live share</div>
          <div className="text-[13px] font-semibold">Sharing with 3 contacts</div>
        </div>
        <div className="relative flex-1 mx-3 rounded-2xl overflow-hidden" style={{ background: "#e8e1dc", border: `1px solid ${t.line}` }}>
          <svg viewBox="0 0 200 300" className="w-full h-full">
            <path d="M0,80 Q80,40 200,90 L200,200 Q120,260 0,210 Z" fill="#d8cfc7" />
            <path d="M30,0 L40,300" stroke="#c2b6ac" strokeWidth="2" />
            <path d="M0,140 L200,160" stroke="#c2b6ac" strokeWidth="2" />
            <circle cx="100" cy="150" r="10" fill={t.accent} opacity="0.25" />
            <circle cx="100" cy="150" r="4" fill={t.accent} />
          </svg>
          <div className="absolute bottom-2 inset-x-2 rounded-xl p-2 text-[9px]" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
            <div className="font-medium" style={{ color: t.ink }}>MG Road, Bengaluru</div>
            <div style={{ color: t.sub }}>Updated 4 sec ago</div>
          </div>
        </div>
        <div className="p-3 text-[10px] font-medium text-center rounded-xl mx-3 my-3" style={{ background: t.accent, color: t.accentInk }}>
          Stop sharing
        </div>
      </div>
    ),
  ],
  "gym-training": [
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Tuesday</div>
            <div className="text-[14px] font-semibold">Push day</div>
          </div>
          <div className="w-7 h-7 rounded-full" style={{ background: t.line }} />
        </div>
        <div className="mt-3 rounded-2xl p-3" style={{ background: t.accent, color: t.accentInk }}>
          <div className="text-[9px] opacity-80">Next up</div>
          <div className="text-[13px] font-semibold mt-0.5">Bench press · 4×8</div>
          <div className="text-[9px] mt-1 opacity-80">Rest 90s · Target 60kg</div>
        </div>
        <div className="mt-3 space-y-1.5">
          {[
            ["Incline DB press", "3 × 10", "✓"],
            ["Cable fly", "3 × 12", ""],
            ["Tricep pushdown", "4 × 12", ""],
            ["Overhead extension", "3 × 10", ""],
          ].map(([n, s, d]) => (
            <div key={n} className="rounded-xl px-3 py-2 flex items-center justify-between" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div>
                <div className="text-[10px] font-medium">{n}</div>
                <div className="text-[8px]" style={{ color: t.sub }}>{s}</div>
              </div>
              <span className="text-[10px]" style={{ color: t.accent }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Today's macros</div>
        <div className="text-[14px] font-semibold">1,840 / 2,400 kcal</div>
        <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: t.line }}>
          <div className="h-full" style={{ width: "76%", background: t.accent }} />
        </div>
        <div className="grid grid-cols-3 gap-1.5 mt-3">
          {[["P", "138g"], ["C", "210g"], ["F", "52g"]].map(([k, v]) => (
            <div key={k} className="rounded-xl p-2 text-center" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="text-[9px]" style={{ color: t.sub }}>{k}</div>
              <div className="text-[11px] font-semibold">{v}</div>
            </div>
          ))}
        </div>
        <div className="text-[9px] uppercase tracking-widest mt-4" style={{ color: t.sub }}>Lunch</div>
        <div className="mt-1.5 space-y-1.5">
          {[["Grilled chicken", "320 kcal"], ["Brown rice 1 cup", "215 kcal"], ["Greek salad", "140 kcal"]].map(([n, c]) => (
            <div key={n} className="rounded-xl px-3 py-2 flex items-center justify-between" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="text-[10px]">{n}</div>
              <div className="text-[9px]" style={{ color: t.sub }}>{c}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl py-2 text-center text-[10px] font-medium" style={{ background: t.accent, color: t.accentInk }}>+ Scan barcode</div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>This month</div>
        <div className="text-[14px] font-semibold">+2.1 kg lean</div>
        <div className="mt-3 rounded-2xl p-3" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <svg viewBox="0 0 200 100" className="w-full h-24">
            {[20, 40, 60, 80].map((y) => <line key={y} x1="0" y1={y} x2="200" y2={y} stroke={t.line} />)}
            <polyline points="0,75 30,68 60,72 90,55 120,48 150,40 180,32 200,28" fill="none" stroke={t.accent} strokeWidth="2.5" />
            {[[30, 68], [60, 72], [90, 55], [120, 48], [150, 40], [180, 32]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2.5" fill={t.accent} />
            ))}
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-1.5 mt-3">
          {[["Bench PR", "72.5 kg"], ["Squat PR", "110 kg"], ["Workouts", "14"], ["Streak", "21 days"]].map(([k, v]) => (
            <div key={k} className="rounded-xl p-2.5" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="text-[8px] uppercase tracking-widest" style={{ color: t.sub }}>{k}</div>
              <div className="text-[12px] font-semibold mt-0.5">{v}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  ],
  "restaurant": [
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="flex items-center justify-between">
          <div className="text-[9px]" style={{ color: t.sub }}>Table 7 · Indoors</div>
          <div className="text-[9px]" style={{ color: t.accent }}>Cart · 2</div>
        </div>
        <div className="text-[14px] font-semibold mt-1">Café Saanjh</div>
        <div className="flex gap-1.5 mt-2 overflow-hidden">
          {["All", "Mains", "Sides", "Drinks", "Desserts"].map((c, i) => (
            <div key={c} className="text-[9px] px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: i === 1 ? t.accent : t.surface, color: i === 1 ? t.accentInk : t.ink, border: `1px solid ${t.line}` }}>{c}</div>
          ))}
        </div>
        <div className="mt-3 space-y-1.5">
          {[["Paneer Tikka Masala", "₹ 280", "House special"], ["Dal Makhani", "₹ 220", "Slow-cooked 8 hrs"], ["Veg Biryani", "₹ 240", "With raita"]].map(([n, p, d]) => (
            <div key={n} className="rounded-xl p-2.5 flex gap-2.5" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="w-10 h-10 rounded-lg" style={{ background: t.line }} />
              <div className="flex-1">
                <div className="text-[10px] font-medium">{n}</div>
                <div className="text-[8px]" style={{ color: t.sub }}>{d}</div>
                <div className="text-[10px] font-semibold mt-0.5" style={{ color: t.accent }}>{p}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full flex flex-col">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Your order</div>
        <div className="text-[14px] font-semibold">Table 7</div>
        <div className="mt-3 space-y-1.5">
          {[["Paneer Tikka Masala", "1", "280"], ["Garlic naan", "2", "120"], ["Masala chai", "2", "80"]].map(([n, q, p]) => (
            <div key={n} className="rounded-xl px-3 py-2 flex items-center justify-between" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="text-[10px]">{n}</div>
              <div className="text-[9px] flex gap-2 items-center">
                <span className="px-1.5 rounded" style={{ background: t.line }}>×{q}</span>
                <span style={{ color: t.accent }}>₹{p}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl p-3 space-y-1 text-[10px]" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <div className="flex justify-between"><span style={{ color: t.sub }}>Subtotal</span><span>₹ 480</span></div>
          <div className="flex justify-between"><span style={{ color: t.sub }}>GST 5%</span><span>₹ 24</span></div>
          <div className="flex justify-between font-semibold pt-1 border-t" style={{ borderColor: t.line }}><span>Total</span><span>₹ 504</span></div>
        </div>
        <div className="mt-auto mb-3 rounded-xl py-2.5 text-center text-[10px] font-medium" style={{ background: t.accent, color: t.accentInk }}>Pay with Razorpay</div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Kitchen</div>
        <div className="text-[14px] font-semibold">Live orders</div>
        <div className="mt-3 space-y-2">
          {[
            ["#241", "Table 7", "Cooking", "8m"],
            ["#240", "Table 3", "New", "1m"],
            ["#239", "Takeaway", "Ready", "—"],
          ].map(([id, src, st, time]) => (
            <div key={id} className="rounded-xl p-2.5" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="flex justify-between">
                <div className="text-[10px] font-semibold">{id} · {src}</div>
                <div className="text-[9px] px-1.5 py-0.5 rounded" style={{ background: st === "Ready" ? t.accent : t.line, color: st === "Ready" ? t.accentInk : t.ink }}>{st}</div>
              </div>
              <div className="text-[8px] mt-1" style={{ color: t.sub }}>Paneer Tikka · Naan ×2 · Chai ×2</div>
              <div className="text-[8px] mt-0.5" style={{ color: t.accent }}>{time} ago</div>
            </div>
          ))}
        </div>
      </div>
    ),
  ],
  "ecommerce": [
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="flex items-center justify-between">
          <div className="text-[14px] font-semibold tracking-tight">Mini.</div>
          <div className="text-[9px]" style={{ color: t.sub }}>⌕ Search</div>
        </div>
        <div className="mt-2 rounded-2xl h-20 grid place-items-center text-[10px]" style={{ background: t.accent, color: t.accentInk }}>
          Spring drop · 20% off
        </div>
        <div className="grid grid-cols-2 gap-2 mt-3">
          {[["Linen shirt", "₹ 1,890"], ["Wool tote", "₹ 2,400"], ["Ceramic mug", "₹ 590"], ["Field cap", "₹ 1,150"]].map(([n, p]) => (
            <div key={n}>
              <div className="rounded-xl aspect-square mb-1" style={{ background: t.surface, border: `1px solid ${t.line}` }} />
              <div className="text-[9px]">{n}</div>
              <div className="text-[10px] font-semibold">{p}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    (t) => (
      <div className="h-full flex flex-col">
        <div className="aspect-[5/4] mx-3 mt-3 rounded-2xl" style={{ background: t.surface, border: `1px solid ${t.line}` }} />
        <div className="px-4 mt-3 flex-1">
          <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Aera Studio</div>
          <div className="text-[13px] font-semibold">Oat linen shirt</div>
          <div className="text-[12px] font-semibold mt-0.5" style={{ color: t.accent }}>₹ 1,890</div>
          <div className="flex gap-1.5 mt-2">
            {["XS", "S", "M", "L", "XL"].map((s, i) => (
              <div key={s} className="w-7 h-7 rounded-lg grid place-items-center text-[9px]" style={{ background: i === 2 ? t.accent : t.surface, color: i === 2 ? t.accentInk : t.ink, border: `1px solid ${t.line}` }}>{s}</div>
            ))}
          </div>
          <div className="text-[9px] mt-3 leading-relaxed" style={{ color: t.sub }}>
            Soft-washed Belgian linen. Relaxed cut. Mother-of-pearl buttons.
          </div>
        </div>
        <div className="mx-3 mb-3 rounded-xl py-2.5 text-center text-[10px] font-medium" style={{ background: t.accent, color: t.accentInk }}>Add to cart</div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full flex flex-col">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Checkout</div>
        <div className="text-[14px] font-semibold">Review & pay</div>
        <div className="mt-3 rounded-xl p-3 space-y-1.5" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          {[["Oat linen shirt · M", "₹ 1,890"], ["Wool tote", "₹ 2,400"]].map(([n, p]) => (
            <div key={n} className="flex justify-between text-[10px]"><span>{n}</span><span>{p}</span></div>
          ))}
        </div>
        <div className="mt-2 rounded-xl p-3 text-[10px] space-y-1" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <div className="flex justify-between"><span style={{ color: t.sub }}>Subtotal</span><span>₹ 4,290</span></div>
          <div className="flex justify-between"><span style={{ color: t.sub }}>Shipping</span><span>Free</span></div>
          <div className="flex justify-between font-semibold pt-1 border-t" style={{ borderColor: t.line }}><span>Total</span><span>₹ 4,290</span></div>
        </div>
        <div className="mt-3 text-[9px]" style={{ color: t.sub }}>Pay with</div>
        <div className="mt-1 rounded-xl p-2.5 flex items-center justify-between text-[10px]" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <span>•••• 4242</span><span style={{ color: t.accent }}>Change</span>
        </div>
        <div className="mt-auto mb-3 rounded-xl py-2.5 text-center text-[10px] font-medium" style={{ background: t.accent, color: t.accentInk }}>Place order</div>
      </div>
    ),
  ],
  "booking": [
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Studio Lumi</div>
        <div className="text-[14px] font-semibold">Book a service</div>
        <div className="mt-3 space-y-1.5">
          {[
            ["Haircut & style", "45 min", "₹ 800"],
            ["Hair colour", "120 min", "₹ 2,400"],
            ["Manicure", "30 min", "₹ 600"],
            ["Facial", "60 min", "₹ 1,500"],
          ].map(([n, d, p]) => (
            <div key={n} className="rounded-xl p-2.5 flex items-center justify-between" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div>
                <div className="text-[10px] font-medium">{n}</div>
                <div className="text-[8px]" style={{ color: t.sub }}>{d}</div>
              </div>
              <div className="text-[10px] font-semibold" style={{ color: t.accent }}>{p}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full flex flex-col">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Pick a slot</div>
        <div className="text-[13px] font-semibold">Sat, 14 Jun</div>
        <div className="flex gap-1.5 mt-2">
          {["Thu", "Fri", "Sat", "Sun", "Mon"].map((d, i) => (
            <div key={d} className="flex-1 rounded-xl py-1.5 text-center text-[9px]" style={{ background: i === 2 ? t.accent : t.surface, color: i === 2 ? t.accentInk : t.ink, border: `1px solid ${t.line}` }}>
              <div>{d}</div>
              <div className="font-semibold text-[10px] mt-0.5">{12 + i}</div>
            </div>
          ))}
        </div>
        <div className="text-[9px] uppercase tracking-widest mt-4" style={{ color: t.sub }}>Morning</div>
        <div className="grid grid-cols-3 gap-1.5 mt-1.5">
          {["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"].map((s, i) => (
            <div key={s} className="rounded-lg py-1.5 text-center text-[9px]" style={{ background: i === 3 ? t.accent : t.surface, color: i === 3 ? t.accentInk : t.ink, border: `1px solid ${t.line}` }}>{s}</div>
          ))}
        </div>
        <div className="text-[9px] uppercase tracking-widest mt-3" style={{ color: t.sub }}>Stylist</div>
        <div className="mt-1.5 rounded-xl p-2.5 flex items-center gap-2" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <div className="w-7 h-7 rounded-full" style={{ background: t.line }} />
          <div>
            <div className="text-[10px] font-medium">Priya M.</div>
            <div className="text-[8px]" style={{ color: t.sub }}>Senior · ★ 4.9</div>
          </div>
        </div>
        <div className="mt-auto mb-3 rounded-xl py-2.5 text-center text-[10px] font-medium" style={{ background: t.accent, color: t.accentInk }}>Confirm 11:30</div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="rounded-2xl p-4 text-center" style={{ background: t.accent, color: t.accentInk }}>
          <div className="w-9 h-9 rounded-full grid place-items-center mx-auto" style={{ background: t.accentInk, color: t.accent }}>✓</div>
          <div className="text-[12px] font-semibold mt-2">Booking confirmed</div>
          <div className="text-[9px] mt-1 opacity-80">Sat, 14 Jun · 11:30 AM</div>
        </div>
        <div className="mt-3 rounded-xl p-3 space-y-1.5 text-[10px]" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <div className="flex justify-between"><span style={{ color: t.sub }}>Service</span><span>Haircut & style</span></div>
          <div className="flex justify-between"><span style={{ color: t.sub }}>Stylist</span><span>Priya M.</span></div>
          <div className="flex justify-between"><span style={{ color: t.sub }}>Deposit</span><span>₹ 200 paid</span></div>
        </div>
        <div className="mt-3 text-[9px]" style={{ color: t.sub }}>Reminder</div>
        <div className="mt-1 rounded-xl p-2.5 text-[10px]" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          We'll SMS you the day before. Reply C to cancel free up to 4 hrs prior.
        </div>
      </div>
    ),
  ],
  "setu": [
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[9px]" style={{ color: t.sub }}>नमस्ते, अर्जुन</div>
            <div className="text-[13px] font-semibold">Services near you</div>
          </div>
          <div className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: t.surface, border: `1px solid ${t.line}` }}>हिं</div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[
            ["Aadhaar", "🪪"], ["Ration", "🌾"], ["Pension", "💰"],
            ["Health", "🩺"], ["School", "🎒"], ["Pani", "💧"],
          ].map(([n, e]) => (
            <div key={n} className="aspect-square rounded-xl flex flex-col items-center justify-center gap-1" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="text-lg">{e}</div>
              <div className="text-[9px]">{n}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl p-2.5 flex items-center gap-2" style={{ background: t.accent, color: t.accentInk }}>
          <div className="w-7 h-7 rounded-full grid place-items-center" style={{ background: t.accentInk, color: t.accent }}>🎙</div>
          <div className="text-[10px]">पूछिए — आवाज़ से</div>
        </div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full flex flex-col items-center">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Voice assist</div>
        <div className="text-[12px] font-semibold mt-1">Hold to speak</div>
        <div className="flex-1 grid place-items-center">
          <div className="w-28 h-28 rounded-full grid place-items-center relative" style={{ background: t.accent, color: t.accentInk }}>
            <div className="absolute inset-0 rounded-full animate-ping" style={{ background: t.accent, opacity: 0.25 }} />
            <div className="text-2xl">🎤</div>
          </div>
        </div>
        <div className="w-full rounded-xl p-2.5 text-[10px] mb-3" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <div style={{ color: t.sub }} className="text-[8px] uppercase tracking-widest">You said</div>
          <div className="mt-0.5">"राशन कार्ड कैसे बनवाएं?"</div>
        </div>
      </div>
    ),
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="rounded-xl px-3 py-2 flex items-center gap-2 text-[10px]" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: t.accent }} />
          <span>Offline mode — cached content</span>
        </div>
        <div className="text-[14px] font-semibold mt-3">Ration Card</div>
        <div className="text-[9px]" style={{ color: t.sub }}>How to apply — 4 steps</div>
        <div className="mt-3 space-y-1.5">
          {[
            ["Collect documents", "Aadhaar, address proof, photo"],
            ["Visit ration office", "Nearest: 1.2 km · Open"],
            ["Submit application", "Form RC-1, free of charge"],
            ["Track status", "SMS update in 14 days"],
          ].map(([n, d], i) => (
            <div key={n} className="rounded-xl p-2.5 flex gap-2" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <div className="w-5 h-5 rounded-full grid place-items-center text-[9px] font-semibold" style={{ background: t.accent, color: t.accentInk }}>{i + 1}</div>
              <div className="flex-1">
                <div className="text-[10px] font-medium">{n}</div>
                <div className="text-[8px]" style={{ color: t.sub }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  ],
  "safe-travel": [
    (t) => (
      <div className="px-4 pt-3 h-full">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Right now</div>
        <div className="text-[14px] font-semibold">Bandra West, Mumbai</div>
        <div className="mt-2 rounded-2xl p-3" style={{ background: t.accent, color: t.accentInk }}>
          <div className="text-[9px] opacity-80">Area safety</div>
          <div className="text-[22px] font-semibold leading-none mt-1">8.4<span className="text-[12px] opacity-80"> / 10</span></div>
          <div className="text-[9px] mt-1 opacity-80">Calm · well-lit · busy until 11 PM</div>
        </div>
        <div className="text-[9px] uppercase tracking-widest mt-3" style={{ color: t.sub }}>AI tips</div>
        <div className="mt-1.5 space-y-1.5">
          {[
            "Stick to Linking Rd after dark.",
            "Avg auto fare to airport: ₹ 380.",
            "Nearest pharmacy open 24h: 600 m.",
          ].map((s) => (
            <div key={s} className="rounded-xl px-3 py-2 text-[10px]" style={{ background: t.surface, border: `1px solid ${t.line}` }}>{s}</div>
          ))}
        </div>
      </div>
    ),
    (t) => (
      <div className="h-full flex flex-col px-4 pt-3">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>If something feels wrong</div>
        <div className="text-[14px] font-semibold">Panic mode</div>
        <div className="flex-1 grid place-items-center">
          <div className="text-center">
            <div className="w-36 h-36 rounded-full grid place-items-center mx-auto" style={{ background: t.accent, color: t.accentInk }}>
              <div>
                <div className="text-[10px] tracking-[0.2em] opacity-80">HOLD 2s</div>
                <div className="text-[22px] font-bold leading-none mt-1">PANIC</div>
              </div>
            </div>
            <div className="text-[9px] mt-3" style={{ color: t.sub }}>Shares live location + audio<br/>with 3 trusted contacts</div>
          </div>
        </div>
        <div className="rounded-xl p-2.5 mb-3 flex items-center gap-2" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
          <div className="w-6 h-6 rounded-full" style={{ background: t.line }} />
          <div className="text-[10px]">Mom · Riya · Sahil</div>
          <div className="ml-auto text-[9px]" style={{ color: t.accent }}>Edit</div>
        </div>
      </div>
    ),
    (t) => (
      <div className="h-full flex flex-col">
        <div className="px-4 pt-3 pb-2">
          <div className="text-[9px] uppercase tracking-widest" style={{ color: t.sub }}>Nearby help</div>
          <div className="text-[13px] font-semibold">Within 1 km</div>
        </div>
        <div className="relative flex-1 mx-3 rounded-2xl overflow-hidden" style={{ background: "#dbeae2" }}>
          <svg viewBox="0 0 200 300" className="w-full h-full">
            <path d="M0,60 L200,80 L180,300 L0,280 Z" fill="#c7ddd2" />
            <path d="M30,0 L60,300" stroke="#a7c7b9" strokeWidth="1.5" />
            <path d="M0,150 L200,170" stroke="#a7c7b9" strokeWidth="1.5" />
            <circle cx="100" cy="160" r="14" fill={t.accent} opacity="0.2" />
            <circle cx="100" cy="160" r="5" fill={t.accent} />
            {[[60, 100], [150, 120], [80, 220], [160, 200]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="4" fill={t.surface} stroke={t.accent} strokeWidth="1.5" />
            ))}
          </svg>
        </div>
        <div className="px-3 py-2 space-y-1.5">
          {[["Police station", "320 m"], ["24h pharmacy", "600 m"], ["Hospital", "1.1 km"]].map(([n, d]) => (
            <div key={n} className="rounded-lg px-2.5 py-1.5 flex justify-between text-[10px]" style={{ background: t.surface, border: `1px solid ${t.line}` }}>
              <span>{n}</span><span style={{ color: t.accent }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  ],
};

import stHome from "@/assets/safe-travel/st-home.json";
import stMap from "@/assets/safe-travel/st-map.json";
import stTrips from "@/assets/safe-travel/st-trips.json";
import stSos from "@/assets/safe-travel/st-sos.json";
import stContacts from "@/assets/safe-travel/st-contacts.json";
import stProfile from "@/assets/safe-travel/st-profile.json";
import stSettings from "@/assets/safe-travel/st-settings.json";

const safeTravelShots: { src: string; alt: string }[] = [
  { src: (stHome as any).url, alt: "Safe Travel home screen" },
  { src: (stMap as any).url, alt: "Safe Travel live map screen" },
  { src: (stTrips as any).url, alt: "Safe Travel trips screen" },
  { src: (stSos as any).url, alt: "Safe Travel emergency SOS screen" },
  { src: (stContacts as any).url, alt: "Safe Travel emergency contacts screen" },
  { src: (stProfile as any).url, alt: "Safe Travel profile screen" },
  { src: (stSettings as any).url, alt: "Safe Travel settings screen" },
];

function PhoneImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full aspect-[9/19] mx-auto" style={{ maxWidth: 260 }}>
      <div
        className="absolute inset-0 rounded-[34px] p-[6px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]"
        style={{ background: "#0a0a0a" }}
      >
        <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-white">
          <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

export function AppScreen({ slug, index }: { slug: string; index: number }) {
  if (slug === "safe-travel") {
    const shot = safeTravelShots[index] ?? safeTravelShots[0];
    return (
      <div className="w-full h-full grid place-items-center p-4">
        <PhoneImage src={shot.src} alt={shot.alt} />
      </div>
    );
  }
  const theme = themes[slug] ?? themes["ecommerce"];
  const render = screens[slug]?.[index];
  return (
    <div className="w-full h-full grid place-items-center p-4">
      <Phone theme={theme}>{render ? render(theme) : null}</Phone>
    </div>
  );
}

