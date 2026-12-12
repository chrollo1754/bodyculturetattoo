/* ==========================================================
   BodyCulture FAQ assistant (free, no AI, no outside service)
   ----------------------------------------------------------
   It answers common questions from the list below, then hands
   the visitor over to WhatsApp to book.

   TO EDIT AN ANSWER: change its "a" text below.
   TO ADD A QUESTION: copy one block, give it a new id,
   a "q" (button label, or "" to keep it off the buttons),
   "keywords" people might type, and the answer.

   Keywords match the start of a word, so "pric" catches
   price, prices, pricing. Hinglish words are welcome.
   ========================================================== */

const ASSISTANT_INFO = {
  // Fill these in after Saturday. Empty = the assistant tells people to ask on WhatsApp.
  hours: "",            // e.g. "Tuesday to Sunday, 12 pm to 9 pm. Closed on Monday."
  address: "CBD Belapur, Navi Mumbai",  // add shop no. and building once confirmed
};

const ASSISTANT_ANSWERS = [
  {
    id: "price", q: "How much does a tattoo cost?",
    keywords: ["pric", "cost", "charg", "rate", "rupee", "rs", "how much", "kitna", "paisa", "budget", "expensive", "cheap", "fee"],
    a: "Every tattoo is quoted on its own. The price depends on size, detail and where it goes on your body.\nThe price list on the website shows starting prices for small, medium and large pieces. For an exact quote, send your idea on WhatsApp.",
    links: [{ label: "See the price list", href: "#pricing" }, { label: "Get a quote on WhatsApp", wa: "Hi BodyCulture! I'd like a quote for a tattoo." }],
  },
  {
    id: "book", q: "How do I book?",
    keywords: ["book", "appoint", "slot", "date", "schedul", "reserv", "availab", "process", "procedure", "steps", "how it work", "how does it work", "get started", "start"],
    a: "Booking takes three steps:\n• Send your idea, placement and rough size on WhatsApp or through the form.\n• Have a free consultation in the studio or on a call.\n• Pay a small advance to fix your date. It counts towards your final price.",
    links: [{ label: "Book on WhatsApp", wa: "Hi BodyCulture! I'd like to book a tattoo." }, { label: "Use the booking form", href: "#book" }],
  },
  {
    id: "consult", q: "Is the consultation free?",
    keywords: ["consult", "free", "meet", "discuss", "talk"],
    a: "Yes. Talking through your idea, placement and price costs nothing, and you don't have to book afterwards.",
    links: [{ label: "Ask for a consultation", wa: "Hi BodyCulture! I'd like a free consultation." }],
  },
  {
    id: "design", q: "Can I bring my own design?",
    keywords: ["own design", "my design", "reference", "idea", "custom", "draw", "sketch", "photo", "pinterest", "copy"],
    a: "Yes. Send reference photos or a rough idea and the artist draws a custom version that fits your body and placement. Every design is drawn from scratch, so no one else will have the same tattoo.",
    links: [{ label: "Send my references", wa: "Hi BodyCulture! I have a design idea and some references." }],
  },
  {
    id: "artist", q: "Who is the artist?",
    keywords: ["artist", "who", "vinod", "jitiya", "tattooist", "experience", "years", "how long", "owner", "who will tattoo", "who does"],
    a: "Your tattoo is done by Vinod Jitiya, the studio's owner and tattoo artist, from Navi Mumbai, with 10 years of experience. He draws every design from scratch, and works across spiritual, realism, portraits, blackwork and fine line.",
    links: [{ label: "Meet Vinod", href: "./#artist" }, { label: "See his work", href: "gallery.html" }],
  },
  {
    id: "styles", q: "What styles do you do?",
    keywords: ["style", "type", "kind", "mandala", "lotus", "spiritual", "shiva", "mahadev", "hanuman", "buddha", "shivaji", "om", "god", "animal", "script", "name", "lettering", "fine line", "fineline", "minimal", "small tattoo", "realism", "realistic", "portrait", "blackwork", "tribal", "black and grey", "illustrative", "surreal", "skull", "dark", "pet", "dog", "portfolio", "your work", "gallery", "example", "design option"],
    a: "The studio works in spiritual tattoos, realism and portraits, blackwork and tribal, fine line and script, animals and pets, illustrative and surreal, and dark art, along with fully custom pieces. The gallery has examples of each.",
    links: [{ label: "See all work", href: "gallery.html" }],
  },
  {
    id: "age", q: "How old do I need to be?",
    keywords: ["age", "old", "18", "17", "16", "15", "minor", "under 18", "underage", "teen", "id", "aadhaar", "aadhar", "parent"],
    a: "You need to be 18 or older, with a valid government photo ID. There are no exceptions, even with a parent's permission.",
  },
  {
    id: "pain", q: "Does it hurt?",
    keywords: ["hurt", "pain", "dard", "sting", "numb", "scared", "afraid", "first tattoo"],
    a: "A little, depending on where it goes. Most people describe it as a scratchy, warm feeling. Areas over bone, such as ribs, spine and ankles, feel stronger than fleshy areas like the forearm or thigh.\nEat well, sleep well and drink water before your session and it's very manageable.",
  },
  {
    id: "aftercare", q: "How do I look after a new tattoo?",
    keywords: ["aftercare", "after care", "heal", "care", "wash", "cream", "balm", "lotion", "wrap", "peel", "flak", "itch", "swim", "sun", "gym"],
    a: "In the first 48 hours:\n• Keep the wrap on as long as your artist says.\n• Wash gently with lukewarm water and mild soap.\n• Pat dry and apply a very thin layer of balm.\nFor the next 2–3 weeks:\n• No pools, sea or long soaks.\n• Keep it out of direct sun.\n• Don't pick or scratch flaking skin.\nIf something doesn't look right, message the studio early.",
    links: [{ label: "Ask about my tattoo", wa: "Hi BodyCulture! I have a question about healing my tattoo." }],
  },
  {
    id: "hygiene", q: "Is it safe and hygienic?",
    keywords: ["safe", "hygien", "clean", "steril", "needle", "infect", "hiv", "glove", "ink"],
    a: "Needles are single-use: opened in front of you, used once and disposed of safely. Surfaces are wrapped and wiped down between every client.",
    links: [{ label: "See the studio", href: "#studio" }],
  },
  {
    id: "coverup", q: "Can you cover up an old tattoo?",
    keywords: ["cover", "old tattoo", "fix", "rework", "redo", "fade", "bad tattoo", "remove", "removal"],
    a: "Often, yes. Send a clear daylight photo of the old tattoo on WhatsApp and the artist will tell you honestly what's possible and what it would cost.",
    links: [{ label: "Send a photo on WhatsApp", wa: "Hi BodyCulture! I'd like to ask about covering up an old tattoo." }],
  },
  {
    id: "advance", q: "Do I need to pay an advance?",
    keywords: ["advance", "deposit", "token", "pay", "payment", "upi", "gpay", "cash", "card"],
    a: "For custom work, a small advance confirms your date and starts the design. It's adjusted against your final price. Ask on WhatsApp for the exact amount.",
    links: [{ label: "Ask on WhatsApp", wa: "Hi BodyCulture! How much is the advance for a booking?" }],
  },
  {
    id: "where", q: "Where is the studio?",
    keywords: ["where", "location", "address", "direction", "map", "reach", "kaha", "kahan", "belapur", "cbd", "station", "near", "parking"],
    a: () => `The studio is in ${ASSISTANT_INFO.address}. Tap below to open the studio on Google Maps, then tap Directions.`,
    links: [{ label: "Get directions", href: "https://maps.app.goo.gl/T4zbcZS9z1LEdStFA", external: true }],
  },
  {
    id: "hours", q: "When are you open?",
    keywords: ["open", "closed", "timing", "hours", "today", "sunday", "monday", "weekend", "kab"],
    a: () => ASSISTANT_INFO.hours
      ? `${ASSISTANT_INFO.hours} Consultations work best with an appointment, so message first.`
      : "Timings can change, so message the studio on WhatsApp to check before you visit.",
    links: [{ label: "Check on WhatsApp", wa: "Hi BodyCulture! What are your timings today?" }],
  },
  {
    id: "reschedule", q: "",
    keywords: ["reschedul", "cancel", "postpone", "change date", "move my", "running late"],
    a: "Message the studio on WhatsApp as early as you can and they'll help you find a new date.",
    links: [{ label: "Message on WhatsApp", wa: "Hi BodyCulture! I need to change my appointment." }],
  },
  {
    id: "hello", q: "",
    keywords: ["hi", "hello", "hey", "hii", "namaste", "good morning", "good evening", "yo"],
    a: "Hi! Ask me anything about getting a tattoo at BodyCulture, or pick one of the questions below.",
    showChips: true,
  },
  {
    id: "thanks", q: "",
    keywords: ["thank", "thanks", "thx", "ok", "okay", "great", "cool", "nice", "dhanyavad", "shukriya"],
    a: "You're welcome! When you're ready, the quickest way to book is on WhatsApp.",
    links: [{ label: "Book on WhatsApp", wa: "Hi BodyCulture! I'd like to plan a tattoo." }],
  },
];

/* ---------------- Assistant engine (no need to edit) ---------------- */
(function () {
  const HOME = document.getElementById("book") ? "" : "./";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const waReady = typeof hasNumber === "function" && typeof STUDIO !== "undefined" && hasNumber(STUDIO.whatsapp);
  const waHref = (msg) => (waReady ? waUrl(msg) : `${HOME}#book`);
  const resolve = (href) => (href.startsWith("#") ? `${HOME}${href}` : href);

  const norm = (s) => ` ${s.toLowerCase().replace(/[^a-z0-9ऀ-ॿ]+/g, " ").trim()} `;
  function score(text, item) {
    const t = norm(text);
    const words = t.trim().split(" ");
    let s = 0;
    for (const k of item.keywords) {
      if (k.includes(" ")) { if (t.includes(` ${k} `) || t.includes(` ${k}`)) s += 3; }
      else if (k.length <= 3) { if (words.includes(k)) s += 2; }
      else if (words.some((w) => w.startsWith(k))) s += 2;
    }
    return s;
  }
  function findAnswer(text) {
    let best = null, top = 0;
    for (const item of ASSISTANT_ANSWERS) {
      const s = score(text, item);
      if (s > top) { top = s; best = item; }
    }
    return best;
  }

  // ---------- Build the launcher + panel ----------
  const chatIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 3 13.5"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M8 8.5h8M8 12h5"/></svg>';
  const closeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>';
  const sendIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.4 20.4 21 12 3.4 3.6l-.01 6.53L15 12 3.39 13.87z"/></svg>';
  const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.9 9.9 0 0 0 12.04 2Zm4.52 11.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z"/></svg>';

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "ask-launcher";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "ask-panel");
  launcher.innerHTML = `<span class="ask-launcher-icon ask-open">${chatIcon}</span><span class="ask-launcher-icon ask-close">${closeIcon}</span><span class="ask-launcher-label">Questions?</span>`;
  launcher.setAttribute("aria-label", "Open the BodyCulture assistant");

  const panel = document.createElement("section");
  panel.className = "ask-panel";
  panel.id = "ask-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "BodyCulture assistant");
  panel.hidden = true;
  panel.innerHTML = `
    <header class="ask-head">
      <img class="ask-mark" src="images/brand/bc-icon-192.png" alt="" width="36" height="36">
      <div class="ask-title">
        <p class="ask-name">BodyCulture assistant</p>
        <p class="ask-sub">Instant answers to common questions</p>
      </div>
      <button type="button" class="ask-x" aria-label="Close the assistant">${closeIcon}</button>
    </header>
    <div class="ask-log" role="log" aria-live="polite" aria-label="Conversation"></div>
    <form class="ask-form" autocomplete="off">
      <label class="sr-only" for="ask-input">Type your question</label>
      <input id="ask-input" class="ask-input" type="text" placeholder="Type a question…" maxlength="300">
      <button type="submit" class="ask-send" aria-label="Send">${sendIcon}</button>
    </form>
    <a class="ask-wa" href="${waHref(STUDIO?.greeting || "Hi BodyCulture!")}"${waReady ? ' target="_blank" rel="noopener"' : ""}>${waIcon}<span>Talk to the artist on WhatsApp</span></a>`;

  // Separate WhatsApp button, stacked above the Questions button
  const waFab = document.createElement("a");
  waFab.className = "wa-fab";
  waFab.href = waHref(STUDIO?.greeting || "Hi BodyCulture!");
  if (waReady) { waFab.target = "_blank"; waFab.rel = "noopener"; }
  waFab.setAttribute("aria-label", "Chat with the studio on WhatsApp");
  waFab.title = "Chat on WhatsApp";
  waFab.innerHTML = waIcon;

  document.body.append(panel, waFab, launcher);
  const log = panel.querySelector(".ask-log");
  const form = panel.querySelector(".ask-form");
  const input = panel.querySelector(".ask-input");

  // ---------- Messages ----------
  const scrollDown = () => { log.scrollTop = log.scrollHeight; };

  function addUser(text) {
    const b = document.createElement("div");
    b.className = "ask-msg is-user";
    b.textContent = text;
    log.append(b);
    scrollDown();
  }

  function renderText(el, text) {
    // Lines starting with "•" become a list; other lines become paragraphs.
    let list = null;
    text.split("\n").forEach((line) => {
      if (line.startsWith("• ")) {
        if (!list) { list = document.createElement("ul"); el.append(list); }
        const li = document.createElement("li");
        li.textContent = line.slice(2);
        list.append(li);
      } else {
        list = null;
        const p = document.createElement("p");
        p.textContent = line;
        el.append(p);
      }
    });
  }

  function addBot(item, extraText) {
    const b = document.createElement("div");
    b.className = "ask-msg is-bot";
    const text = typeof item.a === "function" ? item.a() : item.a;
    renderText(b, text);
    if (extraText) renderText(b, extraText);
    if (item.links?.length) {
      const row = document.createElement("div");
      row.className = "ask-actions";
      item.links.forEach((l) => {
        const a = document.createElement("a");
        a.className = l.wa ? "ask-action is-wa" : "ask-action";
        a.textContent = l.label;
        if (l.wa) {
          a.href = waHref(l.wa);
          if (waReady) { a.target = "_blank"; a.rel = "noopener"; }
        } else {
          a.href = resolve(l.href);
          if (l.external) { a.target = "_blank"; a.rel = "noopener"; }
          else if (l.href.startsWith("#") && !HOME) a.addEventListener("click", () => close(false));
        }
        row.append(a);
      });
      b.append(row);
    }
    log.append(b);
    if (item.showChips) addChips();
    scrollDown();
  }

  function addChips() {
    const wrap = document.createElement("div");
    wrap.className = "ask-chips";
    ASSISTANT_ANSWERS.filter((i) => i.q).forEach((item) => {
      const c = document.createElement("button");
      c.type = "button";
      c.className = "ask-chip";
      c.textContent = item.q;
      c.addEventListener("click", () => ask(item.q, item));
      wrap.append(c);
    });
    log.append(wrap);
    scrollDown();
  }

  let busy = false;
  function ask(text, known) {
    if (busy) return;
    busy = true;
    addUser(text);
    const item = known || findAnswer(text);
    const typing = document.createElement("div");
    typing.className = "ask-msg is-bot ask-typing";
    typing.setAttribute("aria-label", "Typing");
    typing.innerHTML = "<span></span><span></span><span></span>";
    log.append(typing);
    scrollDown();
    setTimeout(() => {
      typing.remove();
      if (item) {
        addBot(item);
      } else {
        addBot({
          a: "I don't have an answer for that one yet. The artist can help you directly on WhatsApp, and your question will already be typed in for you.",
          links: [{ label: "Ask the artist on WhatsApp", wa: `Hi BodyCulture! ${text}` }],
        });
      }
      busy = false;
    }, reduceMotion ? 0 : 550);
  }

  // ---------- Open / close ----------
  let started = false, openFrame = 0;
  function open() {
    panel.hidden = false;
    openFrame = requestAnimationFrame(() => panel.classList.add("is-open"));
    launcher.setAttribute("aria-expanded", "true");
    launcher.setAttribute("aria-label", "Close the assistant");
    document.body.classList.add("ask-is-open");
    if (!started) {
      started = true;
      addBot({ a: "Hi! I can answer common questions about getting a tattoo at BodyCulture. Pick one below or type your own.", showChips: true });
    }
    setTimeout(() => input.focus({ preventScroll: true }), reduceMotion ? 0 : 150);
  }
  function close(returnFocus = true) {
    cancelAnimationFrame(openFrame);
    panel.classList.remove("is-open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-label", "Open the BodyCulture assistant");
    document.body.classList.remove("ask-is-open");
    setTimeout(() => { if (!panel.classList.contains("is-open")) panel.hidden = true; }, reduceMotion ? 0 : 220);
    if (returnFocus) launcher.focus();
  }

  launcher.addEventListener("click", () => (panel.hidden ? open() : close()));
  panel.querySelector(".ask-x").addEventListener("click", () => close());
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    ask(text);
  });
})();
