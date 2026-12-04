/* Guided Companion chat for the Academy page.
 * Scripted, pre-written answers matched by keyword. Not a live AI.
 * Runs entirely in the browser. What you type is shown on screen only:
 * it is never stored and never sent anywhere. */
(function () {
  'use strict';

  var KEYS3 = 'Key 1, investing to establish financial longevity; Key 2, expanding your capital base; and Key 3, building winning relationships';

  var TOPICS = [
    { id: 'budget', q: 'Budgeting basics', k: ['budget', 'spending plan', 'track my spending', 'paycheck', 'bills', '50/30/20'],
      a: 'Start simple. Write down your take-home pay, list fixed bills (rent, utilities, transportation), then food and other needs, and give every remaining dollar a job. A common teaching framework is 50/30/20: about half for needs, 30% for wants, and 20% for savings and debt payoff. Adjust it to your real life. Track your spending for one month, then fix the leaks. Education only, not financial advice.' },
    { id: 'savings', q: 'Build savings and an emergency fund', k: ['saving', 'savings', 'save money', 'emergency fund', 'rainy day', 'emergency'],
      a: 'Start with a small cushion, even a few hundred dollars, then build toward several months of essential expenses over time. Set an automatic transfer on payday, even if it is small, and keep the money in a separate account that is easy to reach but not part of your daily spending. Education only, not financial advice.' },
    { id: 'debt', q: 'Pay down debt: snowball or avalanche?', k: ['debt', 'snowball', 'avalanche', 'credit card', 'pay off', 'payoff', 'owe', 'loan'],
      a: 'Both methods start the same way: pay the minimum on every debt. Snowball puts your extra money on the smallest balance first, which gives quick wins and motivation. Avalanche puts it on the highest interest rate first, which usually costs less interest over time. Pick the one you will stick with. Never skip minimums, and if you are falling behind, contact your lender early. Education only, not financial advice.' },
    { id: 'career', q: 'Career steps', k: ['career', 'job', 'promotion', 'promoted', 'move up', 'resume', 'skills', 'raise', 'work goals'],
      a: 'Write down the role you want next and the skills or certificates it needs. Ask your supervisor what it takes to move up, learn one skill at a time, and keep a simple list of your accomplishments. Building winning relationships with coworkers and mentors matters too. Small steps, repeated, add up.' },
    { id: 'routine', q: 'Daily routines', k: ['routine', 'habit', 'daily', 'every day', 'morning', 'discipline', 'focus'],
      a: 'Keep it small enough to do on your hardest day. Five minutes to check your spending, one action toward your goal, one thing to learn, and a short review at night. Say your vision in one clear sentence each morning. That is what the 30-Second Success Coaching session is about.' },
    { id: 'companion', q: 'What is the Workforce Companion?', k: ['companion', 'workforce companion', 'what is mindful oracle', 'program', 'practice tool'],
      a: 'The Mindful Oracle Workforce Companion is a financial literacy and workforce development program for everyday workers. Its guidance is shaped by the 10 Keys from Get Rich and Grow Wealth (\u00a92005). Use it for budgeting, saving, debt payoff, career steps, and daily routines.' },
    { id: 'jmgl', q: 'What is JMGL?', k: ['jmgl', 'jackson moral', 'governance', 'safety filter', 'ethical laws', '11 laws', 'eleven laws', 'ai safety'],
      a: 'JMGL, the Jackson Moral Governance Layer, is an open-source, pilot-stage AI safety filter that puts human values first. It checks every request against 11 ethical laws and explains each decision. Try the teaching demo further down this page, and read the code on GitHub.' },
    { id: 'grace', q: 'What is Grace Force?', k: ['grace force', 'grace', '0.7', 'score', 'passing line'],
      a: 'Grace Force is a score from 0 to 1 with a 0.7 passing line. It is based on human benefit, harm avoided, and long-term flourishing. The teaching demo on this page uses simple keyword rules and does not compute a Grace Force score.' },
    { id: 'keys', q: 'What are the 10 Keys?', k: ['10 keys', 'ten keys', 'keys', 'get rich and grow wealth', 'key 1', 'key 2', 'key 3'],
      a: 'The 10 Keys come from the book Get Rich and Grow Wealth (\u00a92005). The first three are: ' + KEYS3 + '. I will not list the rest here; they are taught in the Academy course.' },
    { id: 'webinar', q: 'Next webinar and how to join', k: ['webinar', 'join', 'sign up', 'signup', 'register', 'registration', 'reserve', 'class', 'coaching', 'when is', 'december'],
      a: 'Two free live sessions are listed on this page: "My Solutions to Poverty" on Thursday, December 10, 2026 at 2:00 PM ET, and "30-Second Success Coaching" on Thursday, December 17, 2026 at 2:00 PM ET. To reserve a spot, email inkblotmanagement@gmail.com or use the Sign up buttons in the Free webinars section above.' },
    { id: 'contact', q: 'How to contact Terrance', k: ['contact', 'email', 'reach terrance', 'talk to terrance', 'phone', 'message terrance', 'x.com', 'twitter'],
      a: 'You can email inkblotmanagement@gmail.com, find Terrance on X at @Terranc34045610, or see his work on GitHub at inkblotmanagement-cmyk. The Contact section at the bottom of this page has the links.' },
    { id: 'advice', q: 'Should I invest in something?', k: ['should i invest', 'what stock', 'which stock', 'crypto', 'financial advice', 'invest in', 'best investment'],
      a: 'I cannot give personal financial advice, and this chat is not a live AI. For a decision about your own money, talk with a qualified, licensed professional. What I can share is education: budgeting, saving, and debt payoff basics, and the 10 Keys from Get Rich and Grow Wealth.' },
    { id: 'ai', q: 'Am I talking to a real AI?', k: ['are you ai', 'real ai', 'are you real', 'are you a bot', 'live ai', 'chatgpt', 'who are you'],
      a: 'No. This is a guided chat with pre-written answers. It matches your words to a topic and shows the answer written ahead of time. It is not a live AI and it does not learn from or keep what you type.' },
    { id: 'help', q: 'What can I ask?', k: ['hello', 'hi', 'hey', 'help', 'what can i ask', 'topics', 'menu'],
      a: 'You can ask about budgeting, savings, paying down debt, career steps, daily routines, the Workforce Companion, JMGL, Grace Force, the 10 Keys, the next webinar, or how to contact Terrance. Tap a suggested question or type your own.' }
  ];

  var FALLBACK = "I don't have an answer for that yet. Join the free webinar and ask Terrance live, or email inkblotmanagement@gmail.com. You can also tap one of the suggested questions.";


  function match(text) {
    var t = ' ' + String(text).toLowerCase().replace(/[^a-z0-9.\/' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    var best = null, bestScore = 0;
    for (var i = 0; i < TOPICS.length; i++) {
      var score = 0;
      for (var j = 0; j < TOPICS[i].k.length; j++) {
        var kw = TOPICS[i].k[j];
        var hit = kw.length <= 3 ? t.indexOf(' ' + kw + ' ') !== -1 : t.indexOf(' ' + kw) !== -1;
        if (hit) score += kw.length;
      }
      if (score > bestScore) { bestScore = score; best = TOPICS[i]; }
    }
    return best ? best.a : FALLBACK;
  }

  var api = { match: match, TOPICS: TOPICS, FALLBACK: FALLBACK };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  var root = document.getElementById('companion-chat');
  if (!root) return;
  var log = root.querySelector('.chat-log');
  var form = root.querySelector('form');
  var input = root.querySelector('input[type="text"]');
  var chips = root.querySelector('.chat-chips');
  var MAX = 40;

  function add(who, text) {
    var m = document.createElement('p');
    m.className = 'chat-msg chat-' + who;
    var label = document.createElement('span');
    label.className = 'chat-who';
    label.textContent = who === 'you' ? 'You: ' : 'Companion: ';
    m.appendChild(label);
    m.appendChild(document.createTextNode(text));
    log.appendChild(m);
    while (log.children.length > MAX) log.removeChild(log.firstChild);
    log.scrollTop = log.scrollHeight;
  }

  function ask(text, reply) {
    text = text.trim();
    if (!text) return;
    add('you', text);
    add('bot', reply !== undefined ? reply : match(text));
  }

  TOPICS.slice(0, 11).forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = t.q;
    b.addEventListener('click', function () { ask(t.q, t.a); });
    chips.appendChild(b);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = '';
    input.focus();
  });

  add('bot', 'Hi! I am a guided chat with pre-written answers. Tap a question below or type your own.');
})();
