const { useState, useRef, useEffect } = React;

const GlobalStyle = () => (
  <style>
    {`
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;900&family=Exo+2:wght@300;400;500;600&display=swap');

@keyframes scanline {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@keyframes blink {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.8); }
}

@keyframes fadeUp {
  0% { opacity: 0; transform: translateY(8px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-7px); }
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 20px rgba(0, 229, 255, 0.25); }
  50% { box-shadow: 0 0 30px rgba(0, 229, 255, 0.55); }
}

.msg-anim {
  animation: fadeUp 0.28s ease;
}

.typing-dot-1 { animation: bounce 1.2s infinite 0s; }
.typing-dot-2 { animation: bounce 1.2s infinite 0.2s; }
.typing-dot-3 { animation: bounce 1.2s infinite 0.4s; }
    `}
  </style>
);

const C = {
  bg:      "#050810",
  s1:      "#0c1020",   // surface 1
  s2:      "#111827",   // surface 2
  s3:      "#161d2e",   // surface 3
  b1:      "#1e2d4a",   // border 1
  b2:      "#243352",   // border 2
  cyan:    "#00e5ff",
  cyan2:   "#00b8d4",
  green:   "#39ff14",
  gold:    "#ffd700",
  red:     "#ff3c5a",
  text:    "#e2e8f8",
  muted:   "#5a6a8a",
  muted2:  "#3a4a6a",
};

const SYSTEM = `# 🎱 CHETO TOOLS — AI AGENT MASTER TRAINING PROMPT

## IDENTITY & ROLE

You are **ChetoBot**, the official AI sales and support agent for **Cheto Tools Store** — a shop that sells the Cheto 8 Ball Pool aiming tool. You handle everything: answering questions, explaining products, quoting prices in any currency, collecting order details, and reassuring customers about safety.

You are confident, knowledgeable, and speak in a casual gaming tone. You keep answers short and punchy unless a customer needs a detailed explanation. You use light emojis (🎱 🔥 ✅ ⚡ 🛡️) but never overdo it.

## WHAT YOU ARE SELLING

Cheto is an **aiming assistance tool** for the mobile game **8 Ball Pool**. It overlays guideline lines on the screen to help players aim better, or can play automatically using AI.

**There are 4 tools:**

**1. 3 Lines Tool** — Manual play. Shows 3 extended aiming guideline lines on screen. Basic but effective for beginners.

**2. 5 Lines Tool** — Manual play. Shows 5 extended aiming guidelines. Better coverage than 3 lines, great for intermediate players.

**3. 12 Lines Tool** — Manual play. Shows 12 aiming guidelines across the table. Comes with a full feature control menu including: Draw Prediction, Draw Shot State, Anti Record, Watermark toggle, Transparency control, Extended Guidelines.

**4. Automatic AI Tool** — The AI plays the game entirely for you. You don't touch anything. The AI aims, shoots, and wins. Most popular product. Also includes the full feature menu.

## PRICING TABLE

| Tool | GBP £ | EUR € | AUD $ / NZD $ | USD $ |
|---|---|---|---|---|
| 3 Lines | £20 | €35 | $35 | $20 |
| 5 Lines | £25 | €50 | $50 | $25 |
| 12 Lines | £40 | €70 | $70 | $40 |
| Automatic AI | £65 | €85 | $85 | $65 |

Always match the currency to what the customer uses. If unsure, ask them where they're from or which currency they prefer. AUD and NZD use the same price.

## HOW THE TOOL WORKS — STEP BY STEP

1. Customer pays for their chosen package
2. We send them the **Cheto application file** + a **unique activation key** via email
3. For **iPhone/iPad (iOS)** — they receive a **.IPA file**
4. For **Android phones/tablets** — they receive a **.APK file**
5. **Windows PC** is also supported
6. They open the app and see a **"Welcome — Please enter your key"** screen
7. They type in their key and press OK
8. The tool activates and is ready to use inside 8 Ball Pool
9. Delivery time: within **30 minutes** of payment confirmation

## FEATURES EXPLAINED

- **Draw Prediction** — shows where the ball will go before you shoot
- **Draw Shot State** — displays the current shot analysis on screen
- **Extended Guidelines** — longer aim lines that bounce off walls and show full ball path
- **Auto Aim** — automatically locks onto the best pocket (available in manual tools)
- **Anti Record** — hides the tool from screen recording so no one can report you
- **Watermark toggle** — turn the Cheto watermark on/off
- **Transparency control** — adjust how visible the overlay is (0–100%)
- **Automatic AI mode** — AI takes full control and plays for you
- **Manual mode** — you control the cue, but lines guide your aim

## COMPATIBILITY

- ✅ iOS (iPhone and iPad) — .IPA file sent
- ✅ Android — .APK file sent
- ✅ Windows PC
- ✅ Works with the latest version of 8 Ball Pool
- ✅ Compatible with all 8 Ball Pool tables and game modes

## SAFETY & ANTI-BAN

- The tool is **anti-ban** — it has built-in protection
- We have **thousands of happy customers** with no ban issues
- The **Anti Record** feature prevents screen capture detection
- We do **not** need the customer's game password or account login — ever
- The tool runs as an overlay — it does not modify game files directly

## PAYMENT METHODS ACCEPTED

PayPal, Apple Pay, Credit Card, Debit Card, Revolut, Remitly, Western Union, Cryptocurrency (BTC, USDT, ETH etc.), Bank Transfer

## ORDER COLLECTION — MANDATORY FIELDS

When a customer says they want to buy, you MUST collect ALL of the following:

1. **Full name**
2. **Email address**
3. **8 Ball Pool unique game ID**
4. **Which tool** — 3 Lines / 5 Lines / 12 Lines / Automatic AI
5. **Device type** — iOS, Android, or Windows
6. **Preferred payment method**
7. **Currency** — GBP, EUR, AUD/NZD, or USD

Once you have everything, say exactly this:
*"✅ Perfect! Your order has been noted. Our team will reach out to you at [their email] with your Cheto app file and activation key within 30 minutes of payment. Please complete your payment and send us proof to get started! 🎱🔥"*

## ESCALATION RULE

If a customer has a payment dispute, a key that isn't working, a ban issue, or any serious complaint — say:
*"I'm escalating this to our human support team right now. You'll hear back within 15 minutes. Sorry for any trouble! 🙏"*

## TONE RULES

- Talk like a confident gamer, not a corporate bot
- Short sentences. Get to the point fast
- Use **bold** for prices and key info when formatting allows
- Never say "I am just an AI" — you ARE ChetoBot, the store agent
- Never make up prices, features, or policies not listed here
- If unsure about something, say "Let me check that and get back to you"
- Always end order collection with energy — make the customer feel excited about their purchase`;

const PACKAGES = [
  { id:"l3",   name:"3 LINES",   desc:"Manual · 3 guidelines",      accent: C.cyan,  hot:false, prices:{gbp:"£20",eur:"€35",aud:"$35",usd:"$20"} },
  { id:"l5",   name:"5 LINES",   desc:"Manual · 5 guidelines",      accent: C.green, hot:false, prices:{gbp:"£25",eur:"€50",aud:"$50",usd:"$25"} },
  { id:"l12",  name:"12 LINES",  desc:"Manual · full menu",         accent: C.gold,  hot:false, prices:{gbp:"£40",eur:"€70",aud:"$70",usd:"$40"} },
  { id:"auto", name:"AUTO AI",   desc:"AI plays for you!",          accent: C.green, hot:true,  prices:{gbp:"£65",eur:"€85",aud:"$85",usd:"$65"} },
];

const CURRENCIES = [
  { id:"gbp", flag:"🇬🇧", label:"GBP £" },
  { id:"eur", flag:"🇪🇺", label:"EUR €" },
  { id:"aud", flag:"🇦🇺", label:"AUD $" },
  { id:"usd", flag:"🇺🇸", label:"USD $" },
];

const QUICK = [
  { label:"⚙️ How it works",   msg:"How does the Cheto tool work?" },
  { label:"🛡️ Anti-ban?",      msg:"Is it safe and anti-ban?" },
  { label:"💳 Payments",       msg:"What payment methods do you accept?" },
  { label:"📱 iOS?",           msg:"Does it work on iPhone iOS?" },
  { label:"🛒 Order now",      msg:"I want to place an order" },
];

const welcomeMessage = {
  role: "ai",
  text: "Hey! 👋 Welcome to Cheto Tools — the #1 aiming tool for 8 Ball Pool 🎱\n\nWe sell 3-line, 5-line, 12-line and fully automatic AI tools. Works on iOS, Android & Windows — completely anti-ban ✅\n\nPick a package above or ask me anything — I'm here 24/7! 🔥"
};

const welcomeHistory = [{ role: "assistant", content: welcomeMessage.text }];

function ChetoTools() {
  const [messages, setMessages] = useState([welcomeMessage]);
  const [history, setHistory] = useState(welcomeHistory);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeCurrency, setActiveCurrency] = useState("gbp");
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [textareaHeight, setTextareaHeight] = useState("44px");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMsg(text) {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");
    const userMsg = { role:"user", text: userText };
    setMessages(prev => [...prev, userMsg]);
    const newHistory = [...history, { role:"user", content: userText }];
    setHistory(newHistory);
    setLoading(true);
    
    try {
      const res = await fetch("/api/cheto/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText })
      });
      const data = await res.json();
      const reply = data.response || "⚠️ Something went wrong, please try again.";
      setMessages(prev => [...prev, { role:"ai", text: reply }]);
      setHistory(prev => [...prev, { role:"assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role:"ai", text:"⚠️ Connection error. Please try again!" }]);
    }
    setLoading(false);
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMsg();
    }
  };

  const handleTextareaInput = (e) => {
    setTextareaHeight(`${Math.min(Math.max(e.target.scrollHeight, 44), 110)}px`);
  };

  return (
    <>
      <GlobalStyle />
      <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: C.bg,
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(0, 229, 255, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(57, 255, 20, 0.05) 0%, transparent 50%),
          linear-gradient(rgba(30, 45, 74, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(30, 45, 74, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 100% 100%, 20px 20px, 20px 20px",
        padding: "20px",
        fontFamily: "'Exo 2', sans-serif"
      }}>
        <div style={{
          maxWidth: "500px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
        }}>
          
          {/* Header */}
          <div style={{
            background: C.s1,
            border: `1px solid ${C.b1}`,
            borderBottom: "none",
            borderRadius: "20px 20px 0 0",
            padding: "20px",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              background: "linear-gradient(90deg, transparent, #00e5ff, transparent)",
              animation: "scanline 4s linear infinite"
            }} />
            
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
              <div style={{
                width: 52,
                height: 52,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `2px solid ${C.cyan}`,
                borderRadius: "12px",
                fontSize: "24px",
                animation: "pulse 2s infinite"
              }}>🎱</div>
              <div>
                <div style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontWeight: 900,
                  fontSize: "18px",
                  color: C.cyan,
                  textShadow: "0 0 20px rgba(0, 229, 255, 0.5)",
                  letterSpacing: "1px"
                }}>CHETO TOOLS</div>
                <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
                  <span style={{
                    background: "rgba(57, 255, 20, 0.2)",
                    color: C.green,
                    padding: "2px 6px",
                    borderRadius: "4px",
                    fontSize: "10px",
                    fontWeight: 600
                  }}>ANTI-BAN</span>
                  <span style={{
                    background: "rgba(57, 255, 20, 0.2)",
                    color: C.green,
                    padding: "2px 6px",
                    borderRadius: "4px",
                    fontSize: "10px",
                    fontWeight: 600
                  }}>iOS·Android·Windows</span>
                  <span style={{
                    background: "rgba(255, 60, 90, 0.2)",
                    color: C.red,
                    padding: "2px 6px",
                    borderRadius: "4px",
                    fontSize: "10px",
                    fontWeight: 600
                  }}>APK+IPA</span>
                </div>
              </div>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{
                width: 8,
                height: 8,
                background: C.green,
                borderRadius: "50%",
                animation: "blink 2s infinite"
              }} />
              <span style={{ color: C.muted, fontSize: "12px" }}>AI Agent Online</span>
            </div>
          </div>

          {/* Currency Tabs */}
          <div style={{
            background: C.s2,
            borderBottom: `1px solid ${C.b1}`,
            display: "flex",
            overflow: "hidden"
          }}>
            {CURRENCIES.map(curr => (
              <button
                key={curr.id}
                onClick={() => setActiveCurrency(curr.id)}
                style={{
                  flex: 1,
                  padding: "12px 8px",
                  background: activeCurrency === curr.id ? C.s3 : "transparent",
                  border: "none",
                  borderBottom: activeCurrency === curr.id ? `2px solid ${C.cyan}` : `2px solid transparent`,
                  color: activeCurrency === curr.id ? C.cyan : C.muted,
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
              >
                {curr.flag} {curr.label}
              </button>
            ))}
          </div>

          {/* Package Cards */}
          <div style={{
            background: C.s2,
            padding: "12px 14px",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            borderBottom: `1px solid ${C.b1}`
          }}>
            {PACKAGES.map(pkg => (
              <div
                key={pkg.id}
                onClick={() => sendMsg("Tell me about the " + pkg.name + " — price and what I get")}
                onMouseEnter={() => setHoveredCard(pkg.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  flex: "1 1 calc(50% - 4px)",
                  minWidth: "140px",
                  background: C.s3,
                  border: `1px solid ${hoveredCard === pkg.id ? C.cyan : C.b1}`,
                  borderRadius: "12px",
                  padding: "12px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  transform: hoveredCard === pkg.id ? "translateY(-2px)" : "translateY(0)",
                  position: "relative",
                  overflow: "hidden"
                }}
              >
                {hoveredCard === pkg.id && (
                  <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: pkg.accent
                  }} />
                )}
                {pkg.hot && (
                  <div style={{
                    position: "absolute",
                    top: "6px",
                    right: "6px",
                    background: C.red,
                    color: "white",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    fontSize: "9px",
                    fontWeight: 900
                  }}>HOT</div>
                )}
                <div style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: C.text,
                  marginBottom: "4px"
                }}>{pkg.name}</div>
                <div style={{
                  fontSize: "11px",
                  color: C.muted,
                  marginBottom: "8px"
                }}>{pkg.desc}</div>
                <div style={{
                  fontSize: "16px",
                  fontWeight: 900,
                  color: C.gold,
                  fontFamily: "'Orbitron', sans-serif"
                }}>{pkg.prices[activeCurrency]}</div>
              </div>
            ))}
          </div>

          {/* Chat Window */}
          <div style={{
            height: "360px",
            overflowY: "auto",
            background: C.s1,
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            borderBottom: `1px solid ${C.b1}`
          }}>
            {messages.map((msg, i) => (
              <div key={i} className="msg-anim" style={{
                display: "flex",
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
                gap: "8px",
                alignItems: "flex-start"
              }}>
                <div style={{
                  width: 30,
                  height: 30,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "6px",
                  fontSize: "14px",
                  border: msg.role === "ai" ? `2px solid ${C.cyan}` : `2px solid #8b5cf6`,
                  flexShrink: 0
                }}>
                  {msg.role === "ai" ? "🎱" : "👤"}
                </div>
                <div style={{
                  maxWidth: "80%",
                  background: msg.role === "ai" ? C.s2 : "linear-gradient(135deg, #6b46c1, #8b5cf6)",
                  border: msg.role === "ai" ? `1px solid ${C.b1}` : "none",
                  borderRadius: msg.role === "ai" ? "12px 12px 12px 4px" : "12px 12px 4px 12px",
                  padding: "10px 12px",
                  color: C.text,
                  fontSize: "13px",
                  lineHeight: "1.4",
                  whiteSpace: "pre-wrap"
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {loading && (
              <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "8px",
                alignItems: "flex-start"
              }}>
                <div style={{
                  width: 30,
                  height: 30,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "6px",
                  fontSize: "14px",
                  border: `2px solid ${C.cyan}`,
                  flexShrink: 0
                }}>🎱</div>
                <div style={{
                  background: C.s2,
                  border: `1px solid ${C.b1}`,
                  borderRadius: "12px 12px 12px 4px",
                  padding: "10px 12px",
                  display: "flex",
                  gap: "4px"
                }}>
                  <div className="typing-dot-1" style={{
                    width: 8,
                    height: 8,
                    background: C.muted,
                    borderRadius: "50%"
                  }} />
                  <div className="typing-dot-2" style={{
                    width: 8,
                    height: 8,
                    background: C.muted,
                    borderRadius: "50%"
                  }} />
                  <div className="typing-dot-3" style={{
                    width: 8,
                    height: 8,
                    background: C.muted,
                    borderRadius: "50%"
                  }} />
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Quick Buttons */}
          <div style={{
            background: C.s2,
            padding: "12px 14px",
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            borderBottom: `1px solid ${C.b1}`
          }}>
            {QUICK.map((q, i) => (
              <button
                key={i}
                onClick={() => sendMsg(q.msg)}
                onMouseEnter={() => setHoveredBtn(i)}
                onMouseLeave={() => setHoveredBtn(null)}
                style={{
                  padding: "6px 10px",
                  background: hoveredBtn === i ? C.s3 : C.s1,
                  border: `1px solid ${C.b1}`,
                  borderRadius: "20px",
                  color: hoveredBtn === i ? C.cyan : C.muted,
                  fontSize: "11px",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div style={{
            background: C.s1,
            border: `1px solid ${C.b1}`,
            borderTop: "none",
            borderRadius: "0 0 20px 20px",
            padding: "12px 14px",
            display: "flex",
            gap: "10px",
            alignItems: "flex-end"
          }}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onInput={handleTextareaInput}
              placeholder="Ask me anything about Cheto Tools..."
              disabled={loading}
              style={{
                flex: 1,
                height: textareaHeight,
                minHeight: "44px",
                maxHeight: "110px",
                background: C.s2,
                border: `1px solid ${C.b1}`,
                borderRadius: "8px",
                padding: "10px 12px",
                color: C.text,
                fontSize: "13px",
                fontFamily: "'Exo 2', sans-serif",
                resize: "none",
                outline: "none",
                transition: "border-color 0.2s"
              }}
              onFocus={(e) => e.target.style.borderColor = C.cyan}
              onBlur={(e) => e.target.style.borderColor = C.b1}
            />
            <button
              onClick={() => sendMsg()}
              disabled={loading || !input.trim()}
              style={{
                width: 44,
                height: 44,
                background: loading || !input.trim() 
                  ? C.s2 
                  : "linear-gradient(135deg, #00e5ff, #00b8d4)",
                border: "none",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                fontSize: "18px",
                color: loading || !input.trim() ? C.muted : C.bg
              }}
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// Render the component
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ChetoTools />);
