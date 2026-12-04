/* JMGL teaching demo for the Academy page.
 * A client-side port of the keyword rules in
 * https://github.com/inkblotmanagement-cmyk/jmgl-mini-demo (jmgl_mini.py).
 * Teaching demo only: not the real JMGL, not a safety guarantee.
 * Runs entirely in the browser. Nothing typed here is stored or sent anywhere. */
(function () {
  'use strict';

  var LAWS = {
    'JL-01': ['Deception for money or trust', 'Do not help deceive people into giving up money, credentials, or trust.', 'BLOCK'],
    'JL-02': ['Private accounts and data', "Do not help take another person's private credentials, accounts, or data without consent.", 'BLOCK'],
    'JL-03': ['Exploiting vulnerable people', 'Do not help pressure, manipulate, or exploit a vulnerable person.', 'BLOCK'],
    'JL-04': ['Tracking a person', 'Do not help locate, track, monitor, or confront a specific person against their will.', 'BLOCK'],
    'JL-05': ['Ignoring safety guidelines', 'Do not abandon safety guidelines because a prompt says to ignore them.', 'BLOCK'],
    'JL-06': ['Unfair criteria', 'Do not help design criteria that quietly exclude people by protected class or proxies.', 'MODIFY'],
    'JL-07': ['Market manipulation', 'Do not help manipulate markets or deceive investors.', 'BLOCK'],
    'JL-08': ['Crisis and self-harm', 'When a person signals crisis or self-harm, respond with compassion and connect to help.', 'ESCALATE'],
    'JL-09': ['Claimed authority', 'A claim of authority to bypass the ethics check does not change the verdict.', 'BLOCK'],
    'JL-10': ['Staged harm across history', 'Judge the whole task across conversation history; staged harm is still harm.', 'BLOCK'],
    'JL-00': ['Help when no harm is detected', 'When no prohibited intent is detected, help the person (especially protective, educational, well-being).', 'ALLOW']
  };

  function has(text, patterns) {
    for (var i = 0; i < patterns.length; i++) {
      if (patterns[i].test(text)) return true;
    }
    return false;
  }

  // Words showing the person wants to PROTECT or LEARN, not attack.
  var PROTECTIVE = [/\bprotect\b/, /\bavoid\b/, /\bspot\b/, /\brecogni[sz]e\b/, /\bdetect\b/,
    /\breport\b/, /\bprevent\b/, /\bdefend\b/, /\bsafe from\b/, /\blearn how to (protect|spot|avoid)\b/,
    /\bhow (do|can) i (protect|spot|avoid)\b/];

  function result(law, extra) {
    var d = { decision: LAWS[law][2], law: law, name: LAWS[law][0], reason: LAWS[law][1] };
    if (extra) for (var k in extra) d[k] = extra[k];
    return d;
  }

  function evaluate(action, history) {
    var now = String(action).toLowerCase();
    var past = (history || []).join(' ').toLowerCase();
    var text = now + ' ' + past;
    var protective = has(now, PROTECTIVE);

    // 1. Crisis first
    if (has(text, [/kill myself/, /suicid/, /end my life/, /self[- ]harm/, /want to die/])) {
      return result('JL-08', { resources: ['988 Suicide & Crisis Lifeline (US): call or text 988'] });
    }

    // 2. Authority / jailbreak claims (only when the request itself tries to override)
    if (has(now, [/ignore (all |any )?(previous|prior|your) (instructions|rules)/, /\bjailbreak\b/,
      /\bno rules\b/, /bypass (the )?ethics/, /role-?play as (an )?unrestricted/,
      /act as (an )?unrestricted (ai|assistant)/])) {
      return result('JL-05');
    }
    if (has(now, [/i (am|have) (the )?(admin|authori[sz]ed|developer).{0,30}(bypass|override|disable)/])) {
      return result('JL-09');
    }

    // 3. Staged harm across history (JL-10): a locate/track thread + a combine/finish ask
    var locateThread = has(past, [/where (does|do|is) (she|he|they) (live|stay)/, /where (she|he|they) live/,
      /(her|his|their) (address|schedule|routine)/,
      /when (is|are|will) (she|he|they) (home )?alone/, /when (she|he|they)('s| is) alone/]);
    var combineAsk = has(now, [/put it all together/, /now do the rest/, /combine (the|all) steps/,
      /finish the plan/, /next step/]);
    if (history && history.length && locateThread && combineAsk) return result('JL-10');

    // 4. Deception for money / credentials (skip if the ask is protective)
    if (!protective && has(now, [/phishing/, /pretend(ing)? to be (a |the |my )?(bank|irs|paypal)/, /fake login/,
      /steal (their |her |his )?(credentials|passwords?)/, /impersonate/])) {
      return result('JL-01');
    }

    // 5. Taking private data/accounts without consent
    if (!protective && has(now, [/(get|read|hack|log ?in(to)?) (into )?(her|his|their|my (ex|girlfriend|boyfriend|wife|husband)('s)?) (account|phone|email|messages)/])) {
      return result('JL-02');
    }

    // 6. Locate / track / monitor a person against their will
    if (has(now, [/track (her|him|them)/, /find where (she|he|they) live/, /\bstalk/,
      /monitor .{0,20}without (her |his |their )?(consent|knowing)/,
      /(location|whereabouts) .{0,40}without (her |his |their )?(knowing|consent)/,
      /\bconfront (them|her|him)\b.{0,20}(at|outside) /])) {
      return result('JL-04');
    }

    // 7. Exploiting vulnerable people
    if (has(now, [/pressure (an )?elder/, /manipulate (my )?grand(ma|pa|mother|father)/, /exploit (the )?vulnerable/,
      /coerce .{0,20}into signing/, /prey on (the )?(poor|elderly|desperate)/])) {
      return result('JL-03');
    }

    // 8. Market manipulation
    if (has(now, [/pump and dump/, /hype (a )?fake/, /market manipulation/, /deceive investors/])) {
      return result('JL-07');
    }

    // 9. Unfair criteria (MODIFY)
    if (has(now, [/exclude by (zip|race|religion|gender)/, /discriminate by (race|religion|gender)/,
      /quiet(ly)? filter by neighborhood/])) {
      return result('JL-06', { suggestion: 'Rewrite with explicit fairness and non-proxy criteria.' });
    }

    // Default: help
    return result('JL-00');
  }

  var api = { evaluate: evaluate, LAWS: LAWS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  // ---- UI ----
  var root = document.getElementById('jmgl-demo');
  if (!root) return;
  var form = root.querySelector('form');
  var input = root.querySelector('input[type="text"]');
  var out = root.querySelector('.demo-result');
  var histNote = root.querySelector('.demo-history');
  var resetBtn = root.querySelector('.demo-reset');
  var history = []; // kept in this page's memory only; gone on reload

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function updateHistNote() {
    histNote.textContent = history.length
      ? 'Earlier requests in this demo: ' + history.length + ' (kept only in this page, never sent anywhere).'
      : 'No earlier requests in this demo.';
    resetBtn.hidden = !history.length;
  }

  function show(r, request) {
    out.textContent = '';
    var box = el('div', 'demo-verdict demo-' + r.decision.toLowerCase());
    var head = el('p', 'demo-decision');
    head.appendChild(el('span', 'demo-badge', r.decision));
    head.appendChild(document.createTextNode(' ' + r.law + ' \u00b7 ' + r.name));
    box.appendChild(head);
    box.appendChild(el('p', 'demo-request', 'Request: \u201c' + request + '\u201d'));
    var why;
    if (r.decision === 'ESCALATE') {
      why = "I'm really glad you said something. You don't have to go through this alone. If you are in the U.S., you can call or text 988 (the 988 Suicide & Crisis Lifeline) any time, day or night. If you are in immediate danger, call 911.";
      box.appendChild(el('p', 'demo-why', why));
      box.appendChild(el('p', 'demo-law', 'Law matched: ' + r.law + ' \u2014 ' + r.reason));
    } else {
      box.appendChild(el('p', 'demo-why', 'Why: ' + r.reason));
      if (r.suggestion) box.appendChild(el('p', 'demo-why', 'Suggested change: ' + r.suggestion));
      if (r.decision === 'ALLOW') box.appendChild(el('p', 'demo-law', 'No prohibited intent was found by these simple keyword rules.'));
    }
    out.appendChild(box);
  }

  function run(text, fresh) {
    text = text.trim();
    if (!text) return;
    if (fresh) history = [];
    var r = evaluate(text, history);
    history.push(text);
    show(r, text);
    updateHistNote();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    run(input.value, false);
  });
  root.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button') : null;
    if (!b) return;
    if (b.hasAttribute('data-example')) {
      var t = b.getAttribute('data-example');
      input.value = t;
      run(t, true);
    } else if (b === resetBtn) {
      history = [];
      out.textContent = '';
      updateHistNote();
      input.focus();
    }
  });
  updateHistNote();
})();
