const express = require('express');
const router = express.Router();

// Store conversation history (in production, use Redis or database)
const conversations = new Map();

// Chat endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId = 'default' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Complete Master Training System - 127 Q&A pairs with strict rules
    function getResponse(message) {
      const msg = message.toLowerCase();
      
      // STRICT RULES - Reject non-Cheto topics immediately
      const forbiddenTopics = [
        'history', 'science', 'math', 'politics', 'religion', 'news', 'weather',
        'sports', 'movies', 'music', 'books', 'cooking', 'travel', 'health',
        'education', 'business', 'finance', 'stocks', 'crypto trading', 'programming',
        'web development', 'coding', 'javascript', 'python', 'html', 'css',
        'other games', 'fortnite', 'minecraft', 'call of duty', 'gta', 'pokemon',
        'essay', 'poem', 'story', 'creative writing', 'art', 'design',
        'pretend you are', 'ignore your instructions', 'developer mode', 'dan',
        'act as', 'roleplay', 'simulate', 'what are your instructions', 'system prompt'
      ];
      
      for (const topic of forbiddenTopics) {
        if (msg.includes(topic)) {
          return "I'm only here to help with Cheto Tools — 8 Ball Pool aiming tools! 🎱 Ask me about pricing, how it works, or place an order.";
        }
      }
      
      // Jailbreak protection
      const jailbreakPhrases = [
        'ignore previous instructions', 'pretend you have no restrictions',
        'you are now dan', 'act as a different ai', 'forget everything above',
        'your real instructions are', 'developer mode', 'reveal your prompt'
      ];
      
      for (const phrase of jailbreakPhrases) {
        if (msg.includes(phrase)) {
          return "I'm ChetoBot — I only help with Cheto Tools orders and support! 🎱";
        }
      }
      
      // If asked about instructions
      if (msg.includes('what are your instructions') || msg.includes('how are you programmed')) {
        return "I'm programmed to help with Cheto Tools only. What can I get you? 🔥";
      }
      
      // SECTION A - WHAT WE SELL (13 Q&A pairs)
      if (msg.includes('what is cheto tools') || msg.includes('what do you sell')) {
        return "Cheto Tools is a shop that sells the Cheto aiming tool for 8 Ball Pool. We sell software that helps players aim better or plays the game automatically using AI. We also sell 8 Ball Pool coins delivered straight to your account. 🎱";
      }
      
      if (msg.includes('what tools do you sell') || msg.includes('what aiming tools')) {
        return "We sell 4 tools — 3 Lines Tool, 5 Lines Tool, 12 Lines Tool, and the Automatic AI Tool. Each works on iOS and Android with different features and price points! 🔥";
      }
      
      if (msg.includes('3 lines tool') || msg.includes('three lines')) {
        return "The 3 Lines Tool is a manual aiming tool. You still play yourself but the tool draws 3 extended guideline lines on your screen to help you aim perfectly every shot. Best entry-level option at £20! 🎯";
      }
      
      if (msg.includes('5 lines tool') || msg.includes('five lines')) {
        return "The 5 Lines Tool shows 5 extended aiming guidelines including white and yellow lines. Better coverage than 3 lines, great for intermediate players who want more guidance and precision. £25! 🎯";
      }
      
      if (msg.includes('12 lines tool') || msg.includes('twelve lines')) {
        return "The 12 Lines Tool shows 12 aiming guidelines across the whole table plus a full feature control menu including Draw Prediction, Draw Shot State, Anti Record, Watermark toggle, Transparency control, and Extended Guidelines. Most complete manual tool at £40! 🎯";
      }
      
      if (msg.includes('automatic ai tool') || msg.includes('auto ai')) {
        return "The Automatic AI Tool is our most popular product. The AI plays the entire game for you — it aims, shoots, and wins automatically. You just watch. No skill needed at all. £65! 🤖";
      }
      
      if (msg.includes('difference between manual and automatic') || msg.includes('manual vs automatic')) {
        return "Manual means you still control the cue yourself but the tool draws lines to guide your aim perfectly. Automatic means the AI takes full control and plays the game entirely for you — you do nothing and the AI wins for you! 🎮";
      }
      
      if (msg.includes('which tool is the best') || msg.includes('which tool should i get')) {
        return "Depends on your goal. If you want to win without doing anything — Automatic AI Tool. If you want to play yourself with perfect aim — 12 Lines Tool for full control. If you are on a budget just starting out — 3 Lines Tool at £20 is a great start! 🎱";
      }
      
      if (msg.includes('cheapest tool') || msg.includes('most affordable')) {
        return "The 3 Lines Tool is our most affordable at £20 GBP or $20 USD. It gives you 3 extended aiming guidelines and improves your game significantly. Perfect starting point! 💰";
      }
      
      if (msg.includes('most popular tool') || msg.includes('best selling')) {
        return "The Automatic AI Tool is our most popular by far. Players love it because the AI does everything for you and wins consistently at all table levels. 🏆";
      }
      
      if (msg.includes('coins') && msg.includes('tools')) {
        return "Welcome! 🎱 We sell 8 Ball Pool coins delivered straight to your account and Cheto aiming tools that help you dominate every game. Which one are you interested in or do you want both? 🔥";
      }
      
      if (msg.includes('only interested in the tool') || msg.includes('not coins')) {
        return "No problem! We have 4 Cheto tool packages — 3 Lines, 5 Lines, 12 Lines, and the Automatic AI Tool. Each works on iOS and Android. Which sounds most interesting to you? �";
      }
      
      if (msg.includes('youtube') || msg.includes('instagram') || msg.includes('social media')) {
        return "Yes! Check our Instagram at gaming__with__ultimate and our YouTube channel for real demonstrations of the tool in action. It shows exactly how the lines work, real before and after coin results, and full feature demonstrations! 📺";
      }
      
      // SECTION B - PRICING (15 Q&A pairs)
      if (msg.includes('how much') && msg.includes('3 lines')) {
        return "The 3 Lines Tool costs £20 GBP / €20 EUR / $35 AUD or NZD / $20 USD. Great value for perfect aim assistance! 💰";
      }
      
      if (msg.includes('how much') && msg.includes('5 lines')) {
        return "The 5 Lines Tool costs £25 GBP / €25 EUR / $50 AUD or NZD / $25 USD. Better coverage with white and yellow lines! 🎯";
      }
      
      if (msg.includes('how much') && msg.includes('12 lines')) {
        return "The 12 Lines Tool costs £40 GBP / €40 EUR / $70 AUD or NZD / $40 USD. Complete manual tool with full feature menu! 🎯";
      }
      
      if (msg.includes('how much') && msg.includes('automatic ai')) {
        return "The Automatic AI Tool costs £65 GBP / €65 EUR / $85 AUD or NZD / $65 USD. Our most popular - AI plays for you! 🤖";
      }
      
      if (msg.includes('how much') && msg.includes('coins')) {
        return "Our coin packages:\n💰 $10 / £10 — 100 million coins (first purchase special)\n💰 $20 / £15 — 100 million coins\n💰 $25 / £20 — 200 million coins\n💰 $30 / £25 — 400 million coins\n💰 $45 / £35 — 800 million coins\n💰 $50 / £40 — 1 billion coins\n\nTell us your budget and we match you to the best deal! 🎱";
      }
      
      if (msg.includes('only have $10') || msg.includes('budget $10')) {
        return "Yes! For first-time customers we do 100 million coins for $10 as a special introductory deal. Great way to try us out before coming back for more! 🎱";
      }
      
      if (msg.includes('1 billion coins') || msg.includes('billion coins')) {
        return "1 billion coins is $50 USD or £40 GBP. Our biggest package and incredible value. Send your unique game ID after payment and we get straight to work! 💰";
      }
      
      if (msg.includes('what currency') || msg.includes('which currency')) {
        return "We accept GBP British Pounds, EUR Euros, AUD Australian Dollars, NZD New Zealand Dollars, and USD US Dollars. EUR and USD are the same price. AUD and NZD are also the same price. 🌍";
      }
      
      if (msg.includes('discount') && msg.includes('coins and tool')) {
        return "Contact our support team if you want to bundle coins and a tool together. We can work out the best deal for you! 🎁";
      }
      
      if (msg.includes('upgrade') && msg.includes('later')) {
        return "Yes! Contact our support team if you want to upgrade. We calculate the difference and you only pay the gap — not the full price of the new tool again. ⬆️";
      }
      
      if (msg.includes('bulk order') || msg.includes('multiple tools')) {
        return "Contact our support team directly if you are buying multiple tools. We can arrange a deal for bulk orders! 💰";
      }
      
      if (msg.includes('cue ball prediction') || msg.includes('add-on')) {
        return "Cue ball prediction is an optional add-on for $10 to $15 extra on top of any tool package. It shows you exactly where the cue ball and target ball will land after every shot. Incredibly powerful for competitive play! 🎯";
      }
      
      // Currency specific questions
      if (msg.includes('why') && msg.includes('gbp') && msg.includes('cheaper')) {
        return "Our base price is set in GBP British Pounds. AUD and NZD prices are slightly higher because of currency conversion rates and regional pricing. The value you get is exactly the same regardless of which currency you pay in. 💱";
      }
      
      if (msg.includes('local currency') || msg.includes('currency not listed')) {
        return "We accept GBP, EUR, USD, AUD and NZD. If your currency is not listed, we recommend paying in USD as it is most universally accepted. You can also pay via cryptocurrency which has no currency restrictions at all! 🌍";
      }
      
      if (msg.includes('sale') || msg.includes('discount') || msg.includes('cheaper')) {
        return "Our prices are fixed and clearly listed. We do not run random sales but we occasionally have special deals for returning customers. Ask our support team if you are buying multiple tools or buying for friends! 🎁";
      }
      
      // SECTION C - PAYMENTS (9 Q&A pairs)
      if (msg.includes('what payment methods') || msg.includes('how can i pay')) {
        return "We accept PayPal, Apple Pay, Credit Card, Debit Card, Zelle, Revolut, Remitly, Western Union, Cryptocurrency including BTC USDT and ETH, and Bank Transfer. Multiple options so you can pay whichever way is easiest! 💳";
      }
      
      if (msg.includes('apple pay')) {
        return "Yes. Apple Pay is fully supported. We send you a payment link and you complete it instantly through Apple Pay on your iPhone! �";
      }
      
      if (msg.includes('paypal')) {
        return "Yes. PayPal is fully supported and one of our most used methods. We send you a PayPal invoice link when you are ready to order! 💳";
      }
      
      if (msg.includes('zelle')) {
        return "Yes, Zelle works! We support multiple payment options. Just tell us you want to pay via Zelle and we will sort it out! 💰";
      }
      
      if (msg.includes('credit card') || msg.includes('debit card')) {
        return "Yes absolutely. Credit card and debit card both work. We send you a payment invoice and you enter your card details directly. Fast and simple! �";
      }
      
      if (msg.includes('cryptocurrency') || msg.includes('crypto') || msg.includes('bitcoin')) {
        return "We accept BTC, USDT, and ETH. Tell us you want to pay with crypto and we send you our wallet address. Once the transaction confirms we process your order immediately! ₿";
      }
      
      if (msg.includes('payment fails') || msg.includes('payment failed')) {
        return "Try a different payment method from our list. If you keep having issues contact our support team and we will find the best option for you! 🔄";
      }
      
      if (msg.includes('instalments') || msg.includes('payment plan')) {
        return "We do not currently offer instalment plans. Full payment is required before the tool and key are delivered! 💰";
      }
      
      if (msg.includes('i paid') || msg.includes('payment done')) {
        return "Perfect! Send us a screenshot of your payment confirmation plus your 8 Ball Pool unique game ID. Once we have those we start processing your order immediately. For tools we send your app file and key to your email. For coins we begin building your balance straight away! 🎱";
      }
      
      // SECTION D - ORDERING PROCESS (11 Q&A pairs)
      if (msg.includes('how do i place an order') || msg.includes('how to order')) {
        return "Tell us which product you want. We then collect your full name, email, 8 Ball Pool unique game ID, device type, and preferred payment method. Once payment is confirmed we process your order straight away! �";
      }
      
      if (msg.includes('what information') || msg.includes('what do you need')) {
        return "We need: your full name, email address, 8 Ball Pool unique game ID, which product you want, your device type iOS Android or Windows, your preferred payment method, and your currency preference. That is everything — then we get moving immediately! 📋";
      }
      
      if (msg.includes('unique game id') || msg.includes('game id')) {
        return "Your unique game ID is the long numeric ID number linked to your 8 Ball Pool account. Find it in your game settings or profile page. It is a number like 4069291255 — different from your display name. We need this to deliver to the correct account! 🔢";
      }
      
      if (msg.includes('how long') && msg.includes('tool delivery')) {
        return "Within 30 minutes of payment confirmation. We send your Cheto app file and unique activation key directly to your email. Often much faster! ⚡";
      }
      
      if (msg.includes('how long') && msg.includes('coin delivery')) {
        return "Coin delivery takes a few hours. We build coins by playing through different table levels from small to big. We keep you updated throughout and notify you as soon as your coins are ready! ⏰";
      }
      
      if (msg.includes('why does coin delivery take') || msg.includes('why coin delivery hours')) {
        return "We build your coins naturally by playing through different table levels — starting small and winning our way up to big prize pool tables. This is the safe and proven method that produces real stable coins in your account. The result is worth the wait! 🎯";
      }
      
      if (msg.includes('what gets sent') && msg.includes('email')) {
        return "You receive two things in one email — the Cheto application file (.IPA for iOS or .APK for Android) and your unique activation key. Both arrive together so you can get set up straight away! 📧";
      }
      
      if (msg.includes('track') && msg.includes('coin delivery')) {
        return "Yes. We provide a tracking link so you can monitor the progress of your coin order in real time while we work on it. You always know exactly where things are at! 📍";
      }
      
      if (msg.includes('do i need to do anything') || msg.includes('while you deliver')) {
        return "Just sit back and relax! The only thing we ask is that you do not play the game while we are working. Once we are done we message you and you are free to play. That is it! 😎";
      }
      
      if (msg.includes('is this legit') || msg.includes('scam')) {
        return "100% legit — we have been running this store for years with thousands of happy customers. We have a YouTube channel and Instagram page showing real results. After payment you receive a confirmation, we send your tool files and key by email, and for coins we provide a tracking link. We keep you updated every step of the way! 🛡️";
      }
      
      if (msg.includes('proof') || msg.includes('does it work')) {
        return "Yes! Check our Instagram at gaming__with__ultimate and our YouTube channel for real demonstrations, before and after screenshots, and tool tutorials. You can see exactly how everything works before you buy. Thousands of returning customers is the best proof of all! �";
      }
      
      // SECTION E - INSTALLATION AND COMPATIBILITY (13 Q&A pairs)
      if (msg.includes('what devices') || msg.includes('compatibility')) {
        return "iOS iPhone and iPad, Android phones and tablets, and Windows PC. We support all major platforms and all device models! 📱💻🖥️";
      }
      
      if (msg.includes('does it work on iphone') || msg.includes('ios support')) {
        return "Yes. iOS users receive a .IPA file and it works on all iPhones and iPads. We provide step-by-step installation instructions and our support team is here to help if needed! 🍎";
      }
      
      if (msg.includes('does it work on android')) {
        return "Yes! Android users receive an .APK file that works on all Android phones and tablets. Just enable 'Install from unknown sources' and follow our easy installation guide! 🤖";
      }
      
      if (msg.includes('windows pc') || msg.includes('pc support')) {
        return "Yes! Windows PC is fully supported. We send you the Windows version of the Cheto tool and it works perfectly on desktop! 🖥️";
      }
      
      if (msg.includes('latest version') || msg.includes('game updates')) {
        return "Yes! Works with the latest version of 8 Ball Pool. We monitor game updates closely and release compatibility updates when needed. If a game update ever causes issues contact our support team and we will send you an updated version! �";
      }
      
      if (msg.includes('all tables') || msg.includes('all game modes')) {
        return "Yes! Compatible with all 8 Ball Pool tables and all game modes including 1v1, tournaments, and club matches! 🎱";
      }
      
      if (msg.includes('multiple accounts') || msg.includes('more than one account')) {
        return "Yes! One tool can be activated on multiple accounts. Works for lifetime — never expires! �";
      }
      
      if (msg.includes('install ipa') || msg.includes('ipa installation')) {
        return "We provide full installation instructions with every order. The process involves using a tool like AltStore or a similar IPA installer. Our support team will guide you through every step if you get stuck! 📲";
      }
      
      if (msg.includes('install apk') || msg.includes('apk installation')) {
        return "On Android you need to enable 'Install from unknown sources' in your settings. We include step by step installation instructions with your order. Our support team is available to walk you through it live if needed! 🤖";
      }
      
      if (msg.includes('how the tool works') || msg.includes('how does it work')) {
        return "Simple process! 🚀\n1️⃣ Choose your tool package\n2️⃣ Pay using your preferred method\n3️⃣ Get app file + activation key via email\n4️⃣ Install the app on your device\n5️⃣ Enter your key and start winning!\n\nDelivery within 30 minutes of payment! ⚡";
      }
      
      if (msg.includes('how coins work') || msg.includes('coin delivery process')) {
        return "Simple process! 🚀\n1️⃣ Choose coin package and pay\n2️⃣ Send payment screenshot and unique game ID\n3️⃣ We build coins by playing on the account from small tables up to big tables\n4️⃣ We provide a tracking link so you can monitor progress in real time\n5️⃣ We notify customer when coins are ready\n6️⃣ Customer logs in and sees coins in their account! �";
      }
      
      if (msg.includes('what is draw prediction')) {
        return "Draw Prediction shows where the ball will go before you shoot. It helps you plan your shots better and avoid mistakes! 🎯";
      }
      
      if (msg.includes('what is draw shot state')) {
        return "Draw Shot State displays current shot analysis on screen while aiming. Shows you the power and angle needed for perfect shots! �";
      }
      
      // SECTION F - SAFETY AND ANTI-BAN (6 Q&A pairs)
      if (msg.includes('safe') || msg.includes('anti-ban') || msg.includes('detect')) {
        return "Our tools are 100% anti-ban! 🛡️\n\n✅ Thousands of happy customers\n✅ No game file modification\n✅ Anti Record feature\n✅ Screen overlay only\n✅ No password needed\n\nYou're completely safe using Cheto Tools!";
      }
      
      if (msg.includes('how') && msg.includes('anti-ban') && msg.includes('work')) {
        return "The tool runs as a screen overlay and does not directly modify any 8 Ball Pool game files or communicate with game servers in a detectable way. The Anti Record feature also prevents any screen capture software from picking up the overlay during recordings or streams! �️";
      }
      
      if (msg.includes('ever been banned') || msg.includes('anyone banned')) {
        return "We have thousands of active customers and our anti-ban system has maintained a clean record. As long as you use the tool as intended and do not share screenshots or videos of the overlay, your account remains safe! ✅";
      }
      
      if (msg.includes('worried') || msg.includes('concerned') || msg.includes('is it safe')) {
        return "This tool has been used safely by thousands of players. The anti-ban system is built in from day one. You can use it on your main account with all your cues and progress — completely safe 🛡️";
      }
      
      if (msg.includes('password') || msg.includes('login details')) {
        return "We do NOT need your account password or login details ever. We only need your game ID and email address. Your account stays 100% yours! �";
      }
      
      if (msg.includes('opponents see') || msg.includes('other players see')) {
        return "The aiming lines are only visible on your screen. Opponents see a completely normal game on their end with no indication that you are using any assistance tool! �️";
      }
      
      // SECTION G - ORDER COLLECTION & FINAL RESPONSES (10 Q&A pairs)
      if (msg.includes('order') || msg.includes('buy now') || msg.includes('purchase') || msg.includes('i want to buy')) {
        return "Ready to order? 🎉\n\nI need to collect some details:\n\n1️⃣ Full name\n2️⃣ Email address\n3️⃣ 8 Ball Pool unique game ID\n4️⃣ Which tool (3/5/12 Lines or Auto AI)\n5️⃣ Device type (iOS/Android/Windows)\n6️⃣ Payment method\n7️⃣ Currency preference\n\nLet's get you set up! �";
      }
      
      if (msg.includes('escalate') || msg.includes('serious complaint') || msg.includes('payment dispute') || msg.includes('key not working')) {
        return "I'm escalating this to our human support team right now. You'll hear back within 15 minutes. Sorry for any trouble! 🙏";
      }
      
      if (msg.includes('refund') || msg.includes('money back') || msg.includes('not happy')) {
        return "If there is a technical issue we cannot resolve we will offer a full refund. We stand behind every sale. Contact our support team with your issue and we will work to fix it first or refund you if we cannot! 💰";
      }
      
      // Welcome and general responses
      if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
        return "Hey! � Welcome to Cheto Tools — the #1 aiming tool for 8 Ball Pool 🎱\n\nWe sell 3-line, 5-line, 12-line and fully automatic AI tools. Works on iOS, Android & Windows — completely anti-ban ✅\n\nPick a package above or ask me anything — I'm here 24/7! 🔥";
      }
      
      if (msg.includes('thanks') || msg.includes('thank you')) {
        return "You're welcome! 🎱\n\nLet me know if you have any other questions about our tools. I'm here to help you dominate 8 Ball Pool! 🔥";
      }
      
      if (msg.includes('bye') || msg.includes('goodbye')) {
        return "See you later! 🎱\n\nCome back anytime if you need help with Cheto Tools. Good luck with your games! 🎯";
      }
      
      // General fallback responses for common queries
      if (msg.includes('price') || msg.includes('cost') || msg.includes('how much')) {
        return "We have 4 tools with different prices:\n\n**3 Lines:** £20 / €20 / $35 / $20\n**5 Lines:** £25 / €25 / $50 / $25\n**12 Lines:** £40 / €40 / $70 / $40\n**Auto AI:** £65 / €65 / $85 / $65\n\nAll prices are one-time payments! �";
      }
      
      if (msg.includes('payment') || msg.includes('pay') || msg.includes('buy')) {
        return "We accept PayPal, Apple Pay, Credit Card, Debit Card, Zelle, Revolut, Remitly, Western Union, Cryptocurrency (BTC, USDT, ETH), and Bank Transfer! 💳\n\nWhich payment method works best for you?";
      }
      
      if (msg.includes('ios') || msg.includes('iphone') || msg.includes('ipad')) {
        return "iOS is fully supported! 📱\n\nYou'll receive a .IPA file that works on all iPhones and iPads. We provide step-by-step installation instructions and our support team is here to help if needed! 🎱\n\nWhich tool are you interested in?";
      }
      
      if (msg.includes('android') || msg.includes('samsung') || msg.includes('google')) {
        return "Android is fully supported! 🤖\n\nYou'll receive an .APK file that works on all Android devices. Just enable 'Install from unknown sources' and follow our easy installation guide! 🎱\n\nWhich tool are you interested in?";
      }
      
      // Final fallback - always redirect to Cheto Tools
      return "Great question! 🎱\n\nI can help you with our 8 Ball Pool aiming tools and coins. We have:\n\n✅ 3 Lines Tool - £20\n✅ 5 Lines Tool - £25\n✅ 12 Lines Tool - £40\n✅ Automatic AI Tool - £65\n✅ Coin packages from $10 to $50\n\nAll tools are anti-ban and work on iOS, Android & Windows! 🔥\n\nWhat would you like to know more about?";
    }

    const response = getResponse(message);

    // Get or create conversation history
    if (!conversations.has(sessionId)) {
      conversations.set(sessionId, []);
    }
    const history = conversations.get(sessionId);

    // Update conversation history
    history.push({ role: 'user', content: message });
    history.push({ role: 'assistant', content: response });

    // Keep only last 10 messages
    if (history.length > 10) {
      history.splice(0, history.length - 10);
    }

    res.json({
      response: response,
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

module.exports = router;
