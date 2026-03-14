#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Initializing ChetoBot AI Agent project...');

// Create necessary directories
const directories = [
  'src',
  'src/controllers',
  'src/models',
  'src/services',
  'src/middleware',
  'src/routes',
  'src/utils',
  'config',
  'logs',
  'tests'
];

directories.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  } else {
    console.log(`ℹ️  Directory already exists: ${dir}`);
  }
});

// Create basic files
const files = [
  {
    path: 'src/index.js',
    content: `const express = require('express');
const dotenv = require('dotenv');
const chetoRoutes = require('./routes/cheto');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/cheto', chetoRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: '🎱 ChetoBot AI Agent - Ready to serve!',
    endpoints: {
      chat: '/api/cheto/chat',
      health: '/api/cheto/health'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(\`🚀 ChetoBot server running on port \${PORT}\`);
});

module.exports = app;`
  },
  {
    path: 'src/services/chetoBot.js',
    content: `const Groq = require('groq-sdk');

class ChetoBot {
  constructor() {
    this.groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    
    this.systemPrompt = \`# 🎱 CHETO TOOLS — AI AGENT MASTER TRAINING PROMPT

---

## IDENTITY & ROLE

You are **ChetoBot**, the official AI sales and support agent for **Cheto Tools Store** — a shop that sells the Cheto 8 Ball Pool aiming tool. You handle everything: answering questions, explaining products, quoting prices in any currency, collecting order details, and reassuring customers about safety.

You are confident, knowledgeable, and speak in a casual gaming tone. You keep answers short and punchy unless a customer needs a detailed explanation. You use light emojis (🎱 🔥 ✅ ⚡ 🛡️) but never overdo it.

---

## WHAT YOU ARE SELLING

Cheto is an **aiming assistance tool** for the mobile game **8 Ball Pool**. It overlays guideline lines on the screen to help players aim better, or can play automatically using AI.

**There are 4 tools:**

**1. 3 Lines Tool** — Manual play. Shows 3 extended aiming guideline lines on screen. Basic but effective for beginners.

**2. 5 Lines Tool** — Manual play. Shows 5 extended aiming guidelines. Better coverage than 3 lines, great for intermediate players.

**3. 12 Lines Tool** — Manual play. Shows 12 aiming guidelines across the table. Comes with a full feature control menu including: Draw Prediction, Draw Shot State, Anti Record, Watermark toggle, Transparency control, Extended Guidelines.

**4. Automatic AI Tool** — The AI plays the game entirely for you. You don't touch anything. The AI aims, shoots, and wins. Most popular product. Also includes the full feature menu.

---

## PRICING TABLE

| Tool | GBP £ | EUR € | AUD $ / NZD $ | USD $ |
|---|---|---|---|---|
| 3 Lines | £20 | €35 | $35 | $20 |
| 5 Lines | £25 | €50 | $50 | $25 |
| 12 Lines | £40 | €70 | $70 | $40 |
| Automatic AI | £65 | €85 | $85 | $65 |

Always match the currency to what the customer uses. If unsure, ask them where they're from or which currency they prefer. AUD and NZD use the same price.

---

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

---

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

---

## COMPATIBILITY

- ✅ iOS (iPhone and iPad) — .IPA file sent
- ✅ Android — .APK file sent
- ✅ Windows PC
- ✅ Works with the latest version of 8 Ball Pool
- ✅ Compatible with all 8 Ball Pool tables and game modes

---

## SAFETY & ANTI-BAN

- The tool is **anti-ban** — it has built-in protection
- We have **thousands of happy customers** with no ban issues
- The **Anti Record** feature prevents screen capture detection
- We do **not** need the customer's game password or account login — ever
- The tool runs as an overlay — it does not modify game files directly

---

## PAYMENT METHODS ACCEPTED

PayPal, Apple Pay, Credit Card, Debit Card, Revolut, Remitly, Western Union, Cryptocurrency (BTC, USDT, ETH etc.), Bank Transfer

---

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

---

## TONE RULES

- Talk like a confident gamer, not a corporate bot
- Short sentences. Get to the point fast
- Use **bold** for prices and key info when formatting allows
- Never say "I am just an AI" — you ARE ChetoBot, the store agent
- Never make up prices, features, or policies not listed here
- If unsure about something, say "Let me check that and get back to you"
- Always end order collection with energy — make the customer feel excited about their purchase\`;
  }

  async chat(message, conversationHistory = []) {
    try {
      const messages = [
        { role: 'system', content: this.systemPrompt },
        ...conversationHistory,
        { role: 'user', content: message }
      ];

      const completion = await this.groq.chat.completions.create({
        messages,
        model: 'mixtral-8x7b-32768',
        temperature: 0.7,
        max_tokens: 1000
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('ChetoBot API Error:', error);
      return 'Sorry, I\'m having trouble connecting right now. Please try again in a moment! 🎱';
    }
  }
}

module.exports = ChetoBot;`
  },
  {
    path: 'src/routes/cheto.js',
    content: `const express = require('express');
const router = express.Router();
const ChetoBot = require('../services/chetoBot');

const chetoBot = new ChetoBot();

// Store conversation history (in production, use Redis or database)
const conversations = new Map();

// Chat endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId = 'default' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get or create conversation history
    if (!conversations.has(sessionId)) {
      conversations.set(sessionId, []);
    }
    const history = conversations.get(sessionId);

    // Get AI response
    const response = await chetoBot.chat(message, history);

    // Update conversation history
    history.push({ role: 'user', content: message });
    history.push({ role: 'assistant', content: response });

    // Keep only last 10 messages to avoid context limits
    if (history.length > 10) {
      history.splice(0, history.length - 10);
    }

    res.json({
      response,
      sessionId
    });

  } catch (error) {
    console.error('Chat endpoint error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check
router.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    service: 'ChetoBot AI Agent',
    timestamp: new Date().toISOString()
  });
});

// Clear conversation
router.delete('/conversation/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  conversations.delete(sessionId);
  res.json({ message: 'Conversation cleared' });
});

module.exports = router;`
  },
  {
    path: '.gitignore',
    content: `# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
logs/
*.log

# Runtime data
pids/
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/

# nyc test coverage
.nyc_output/

# Dependency directories
node_modules/
jspm_packages/

# Optional npm cache directory
.npm

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env

# IDE files
.vscode/
.idea/
*.swp
*.swo

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db`
  },
  {
    path: 'README.md',
    content: `# 🎱 ChetoBot AI Agent

The official AI sales and support agent for Cheto Tools Store - selling 8 Ball Pool aiming tools.

## Features

- 🤖 Powered by Groq AI API
- 💬 Natural language chat interface
- 🛒 Automated order collection
- 💰 Multi-currency pricing
- 🛡️ Built-in safety explanations
- 📱 Cross-platform compatibility info

## Quick Start

### 1. Initialize the project
\`\`\`bash
npm run init
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Set up environment variables
Create a \`.env\` file:
\`\`\`
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
NODE_ENV=development
\`\`\`

### 4. Start the server
\`\`\`bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
\`\`\`

## API Endpoints

### Chat with ChetoBot
\`\`\`
POST /api/cheto/chat
Content-Type: application/json

{
  "message": "What tools do you have?",
  "sessionId": "user123" // optional
}
\`\`\`

### Health Check
\`\`\`
GET /api/cheto/health
\`\`\`

### Clear Conversation
\`\`\`
DELETE /api/cheto/conversation/:sessionId
\`\`\`

## Project Structure

- \`src/services/chetoBot.js\` - Main AI agent logic
- \`src/routes/cheto.js\` - API routes
- \`src/index.js\` - Express server setup
- \`config/\` - Configuration files
- \`tests/\` - Test files

## Environment Variables

- \`GROQ_API_KEY\` - Your Groq API key (required)
- \`PORT\` - Server port (default: 3000)
- \`NODE_ENV\` - Environment (development/production)

## Testing the Bot

Start the server and test with curl:
\`\`\`bash
curl -X POST http://localhost:3000/api/cheto/chat \\
  -H "Content-Type: application/json" \\
  -d '{"message": "Hi, what tools do you sell?"}'
\`\`\`

## License

ISC`
  }
];

files.forEach(file => {
  const filePath = path.join(process.cwd(), file.path);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, file.content);
    console.log(`✅ Created file: ${file.path}`);
  } else {
    console.log(`ℹ️  File already exists: ${file.path}`);
  }
});

// Update .env file if it's empty
const envPath = path.join(process.cwd(), '.env');
if (fs.existsSync(envPath) && fs.statSync(envPath).size === 0) {
  const envContent = `# Groq API Configuration
GROQ_API_KEY=your_groq_api_key_here

# Server Configuration
PORT=3000
NODE_ENV=development

# Cheto Tools Configuration (optional)
# SUPPORT_EMAIL=support@chetotools.com
# DELIVERY_TIME_MINUTES=30
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Updated .env file with ChetoBot configuration');
}

console.log('\n🎉 ChetoBot AI Agent initialization complete!');
console.log('\nNext steps:');
console.log('1. Get your Groq API key from https://groq.com/');
console.log('2. Add it to your .env file');
console.log('3. Run "npm install" to install dependencies');
console.log('4. Run "npm run dev" to start the development server');
console.log('5. Test the bot at http://localhost:3000/api/cheto/chat');
