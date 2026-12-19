/* Bijli Bill Bachao — all calculations run in the browser. The bill photo goes to api/read-bill.php once and is not stored. */
(() => {
"use strict";

/* ---------- defaults (NEPRA / Power Division, Dec 2026) ---------- */
const DEFAULTS = { limit: 200, penalty: 6, r1: 10.54, r2: 13.01, r3: 28.91 }; // r3: "Variable upto 200 units (Unprotected)" base rate on a Nov 2026 K-Electric bill
const STORE = "bbb:v1";
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/* ---------- copy ---------- */
const T = {
en: {
  skip:"Skip to content", kicker:"For every Pakistani household on the 200-unit tariff", heroTitle:"One unit over 200 can double your bill.", cliffTag:"Try it: drag the meter", cliffBill:"This month’s energy charge", cliffSix:"Extra over the next 6 months", cliffCap:"Base energy rate before taxes: Rs 10.54 and 13.01 a unit while protected, Rs 28.91 after crossing.", protectedWord:"Protected", notProtectedWord:"Protection lost", howTitle:"Your bill, read in eight seconds.", tick1:"8.8 million households lost the protected rate in one year", tick2:"Rs 13 a unit becomes Rs 29 at 201 units", tick3:"One bad month means six months of higher bills", tick4:"Late meter readings push bills over 200", tick5:"Check your bill before you pay it",
  heroLede:"Cross 200 once and you pay the higher rate for six months. Snap your bill and see your units left, your daily limit, and whether you were overbilled.",
  snapBill:"Check my bill", trySample:"See a sample bill", typeUnits:"Type my units",
  formats:"Photo, screenshot or the PDF e-bill from your email. Read once, never stored.", privacy:"Your photo is read once and never stored. Names and reference numbers are not kept.",
  demoCap:"9 units away from paying triple.",
  fact1:"households lost the protected rate in a single year.", fact2:"rupees per unit, base rate, the day you go from 200 to 201.", fact3:"of higher bills after crossing once, even if you use less later.",
  how1t:"Snap the bill", how1:"Any company: LESCO, K-Electric, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO and more.",
  how2t:"Get your budget", how2:"Units left, a daily limit, and the date you’ll cross at your current pace.",
  how3t:"Catch overbilling", how3:"Late readings, numbers that don’t add up, and bills just over 200. We write the complaint for you.",
  reading1:"Reading your bill…", step1:"Finding units and reading dates", step2:"Reading 12 months of history", step3:"Checking for overbilling",
  back:"Back", manualTitle:"Type it from your bill", manualLede:"Units this month are enough. Add the history for a sharper forecast and the overbilling check.",
  fUnits:"Units on this bill", fReadDate:"Reading date", fPres:"Present meter reading", fAmount:"Bill amount (Rs)", fDisco:"Electricity company", other:"Other",
  fHistory:"Last 12 months (from the history table on your bill)", seeResult:"See my budget",
  updateReading:"Enter today’s meter reading", unitsLeft:"Units left", daysLeft:"Days to next reading", perDay:"Your daily limit",
  todayReading:"What does your meter show today?", saveReading:"Save reading", cancel:"Cancel",
  costTitle:"What crossing the limit would cost you", costFine:"Energy charges only, before taxes, fixed charges and fuel adjustment. Change the rates in settings.",
  histTitle:"Your last 12 months", lgOver:"over the limit", lgLine:"the limit",
  checkTitle:"Overbilling check", writeComplaint:"Write my complaint letter",
  tipsTitle:"Where your units can go", tipsLede:"Roughly what each habit adds in a month. Tap one you can cut and watch your forecast move.",
  share:"Share on WhatsApp", newBill:"Check another bill",
  errTitle:"We couldn’t read that bill", tryAnother:"Try another photo",
  footNote:"Rates and rules from NEPRA and the Power Division, December 2026. Estimates, not your official bill.",
  footBuilt:"Built for Banao Express by Kreative Splash.",
  setTitle:"Rates and limits", setLede:"The government is discussing moving the limit to 250 units. If it changes, change it here.",
  sLimit:"Protected limit (units a month)", sPenalty:"Months you stay unprotected after crossing", sR1:"Rs/unit, 1–100", sR2:"Rs/unit, 101–limit", sR3:"Rs/unit after crossing (average)",
  save:"Save", reset:"Reset to defaults", clearData:"Delete my saved bill from this phone",
  letterTitle:"Your complaint letter", letterLede:"Fill in your name and reference number, then submit it at your SDO office, or file it with your DISCO’s complaint service or NEPRA’s online complaint portal.",
  copy:"Copy letter", close:"Close",
  /* dynamic */
  billOf:"{disco} bill for {month}", sampleTag:"Sample bill",
  titleSafe:"{units} units. You’re protected.", titleOver:"{units} units. Over the limit.", titlePen:"{units} units, still charged at the higher rate.", tmPaid:"higher rate", tmNext:"still higher", tmBack:"protected", chkLostT:"Lost protection by {over} units in {month}", chkLostD:"{units} units in {month} moved you to the higher rate for {pen} months. Ask for that reading to be checked.", titleNear:"{units} units. Too close to {limit}.",
  badgeSafe:"Protected", badgeOver:"Not protected", badgeBack:"Protected again from {month}",
  labelForecast:"Forecast for your {month} bill", labelSoFar:"Used since {date}, forecast {proj}",
  vCross:"At this pace you’ll cross {limit} around {date}. Keep under {daily} units a day to stay safe.",
  vTight:"Tight. Your {month} bill is heading for {proj} units. Keep under {daily} units a day.",
  vSafe:"You’re on track for about {proj} units, {spare} under the limit.",
  vPenalty:"You’re on the higher rate until your {month} bill. Keep every month under {limit} until then; this month is heading for about {proj} units.",
  vOverNow:"You’ve already used {used} units this cycle. This bill will be charged at the higher rate.",
  costSafeK:"At {limit} units", costOverK:"At {over} units",
  costTotal:"One extra unit adds <b>Rs {month}</b> to this bill, and about <b>Rs {six}</b> over {pen} months at your usual {usual} units.",
  penOver:"{units} units in {month}, just {over} over {limit}, moved you to the higher rate for {pen} months. That has cost you about Rs {cost} extra so far. The protected rate comes back with your {back} bill if you stay under every month.",
  penClear:"No month over {limit} in the last {pen} months. Your protected rate is safe as long as this month stays under.",
  penNoHist:"Add your 12-month history to check the six-month rule.",
  readHint:"Your last bill was read at {reading} on {date}.", readHintNo:"Add the present reading from your bill first, so we can count units since then.",
  chkDaysT:"Billed for {days} days", chkDaysD:"A normal cycle is about 30 days. Spread over 30 days this bill would be {adj} units.", chkDaysCross:"That would have kept you under {limit}.",
  chkJustT:"Just over the limit after months under it", chkJustD:"{units} units after {n} months at or under {limit}. Ask for a meter check and a photo of the reading.",
  chkSpikeT:"Big jump from last year", chkSpikeD:"{units} units this {month}, against {last} last {month}. Check for a faulty meter or a misread.",
  chkMathT:"Readings don’t add up", chkMathD:"{pres} − {prev} = {diff}, but the bill charges {units} units.",
  chkRateT:"Charged like a non-protected bill", chkRateD:"About Rs {rate} a unit for {units} units. Protected bills are usually far lower, even with taxes.",
  chkEstT:"Estimated reading", chkEstD:"This bill wasn’t read from your meter. Ask for a real reading and a corrected bill.",
  okDays:"Reading period looks normal", okDaysD:"{days} days between readings.", okDaysNo:"Reading dates weren’t on the bill, so we couldn’t check the period.",
  okMath:"Meter readings match the units", okSpike:"No unusual jump from last year", okRate:"Rate looks right for your units",
  shareText:"My {month} bill: {units} units. Units left this month: {left}. Daily limit: {daily}. Check yours before you cross 200 👉 {url}",
  shareOk:"Card ready to share", copied:"Copied", saved:"Saved", deleted:"Deleted from this phone",
  resume:"Continue with your {month} bill ({units} units)",
  errNotBill:"That photo doesn’t look like an electricity bill. Take a photo of the whole bill in good light, or type your units.",
  errUnread:"The photo was too blurry or cropped to read the units. Take it flat, in good light, with the history table in view.",
  errSetup:"Bill reading isn’t switched on yet. You can still try the sample bill or type your units.",
  errBusy:"Too many bills in the last few minutes. Wait a minute and try again, or type your units.",
  errNet:"Couldn’t reach the server. Check your internet and try again.",
  errBig:"That photo is too large. Try a screenshot or a smaller photo.",
  needUnits:"Enter the units on your bill.",
  reading2:"Almost there…",
  cut:"Cut", perMonth:"{u} units",
  tipIron:"Ironing, 1 hour a day", tipHeater:"Electric heater, 2 hours a day", tipGeyser:"Electric geyser, 1 hour a day", tipMotor:"Water motor, 1 hour a day", tipFridge:"Old non-inverter fridge", tipPC:"Desktop PC, 4 hours a day", tipAC:"1.5-ton AC, 2 hours a day", tipBulbs:"Five old bulbs instead of LEDs, 5 hours", tipWash:"Washing machine, 4 times a week", tipFan:"Two ceiling fans, 10 hours a day",
  daysWord:"{n} days", dayWord:"{n} day", unitsWord:"{n}", perDayV:"{n}/day",
  letter:`To,
The Sub Divisional Officer (SDO)
{disco}, Sub Division: ______________

Subject: Complaint about the electricity bill for {month}

Respected Sir/Madam,

I am writing about my electricity bill for {month}.

Consumer name: ______________
Reference number: ______________
Units billed: {units}
{amountLine}
I believe this bill is wrong for these reasons:
{reasons}
Over the last months my consumption has been: {history}.

I request you to:
1. Check my meter and take a fresh reading in my presence, with a photo of the reading.
2. Correct the bill to my actual consumption{protLine}.
3. Not disconnect my supply while this complaint is under review.

Thank you.

Yours sincerely,
______________
Phone: ______________
Date: {today}`,
  amountLine:"Bill amount: Rs {amount}\n", protLine:" and restore my protected consumer status if I was moved out of it because of this bill"
},
ur: {
  skip:"Content par jaayein", kicker:"200 units wale har Pakistani ghar ke liye", heroTitle:"200 se ek unit upar, aur bill double.", cliffTag:"Meter ko kheench kar dekhein", cliffBill:"Is mahine ka bijli ka kharcha", cliffSix:"Agle 6 mahine ka izafi kharcha", cliffCap:"Tax se pehle base rate: protected mein Rs 10.54 aur 13.01 fi unit, cross karne ke baad Rs 28.91.", protectedWord:"Protected", notProtectedWord:"Protection khatam", howTitle:"Aap ka bill, aath second mein.", tick1:"Ek saal mein 88 lakh gharon ka protected rate khatam hua", tick2:"201 units par Rs 13 ka unit Rs 29 ka ho jata hai", tick3:"Ek bura mahina, chhe mahine mehnga bill", tick4:"Late meter reading bill ko 200 se upar le jaati hai", tick5:"Bill bharne se pehle check karein",
  heroLede:"Ek dafa 200 cross kiya to chhe mahine mehnga rate. Bill ki photo lein aur dekhein kitne units baqi hain, roz ki hadd kya hai, aur kahin zyada bill to nahi aaya.",
  snapBill:"Mera bill check karein", trySample:"Sample bill dekhein", typeUnits:"Units khud likhein",
  formats:"Photo, screenshot ya email wala PDF bill. Sirf ek dafa parha jata hai, save nahi hota.", privacy:"Aap ki photo sirf ek dafa parhi jaati hai, save nahi hoti. Naam aur reference number nahi rakhe jaate.",
  demoCap:"Teen guna bill se sirf 9 units door.",
  fact1:"gharon ka protected rate pichle saal khatam hua.", fact2:"fi unit base rate, tax se pehle, jab 200 se 201 hote hain.", fact3:"tak mehnga bill, ek dafa cross karne par, chahe baad mein kam chalayein.",
  how1t:"Bill ki photo lein.", how1:"Har company: LESCO, K-Electric, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO waghera.",
  how2t:"Apna budget dekhein.", how2:"Baqi units, roz ki hadd, aur kis din aap cross karenge.",
  how3t:"Zyada bill pakrein", how3:"Late reading, ghalat hisaab, aur 200 se zara upar wale bill. Shikayat ka khat hum likh denge.",
  reading1:"Bill parha ja raha hai…", step1:"Units aur reading ki tareekhein", step2:"12 mahine ki history", step3:"Zyada bill ki jaanch",
  back:"Wapas", manualTitle:"Bill se khud likhein", manualLede:"Is mahine ke units kaafi hain. History daalein to forecast aur overbilling check behtar hoga.",
  fUnits:"Is bill ke units", fReadDate:"Reading ki tareekh", fPres:"Maujooda meter reading", fAmount:"Bill ki raqam (Rs)", fDisco:"Bijli company", other:"Koi aur",
  fHistory:"Pichle 12 mahine (bill par history table se)", seeResult:"Mera budget dikhayein",
  updateReading:"Aaj ki meter reading likhein", unitsLeft:"Baqi units", daysLeft:"Agli reading tak din", perDay:"Roz ki hadd",
  todayReading:"Aaj meter par kya likha hai?", saveReading:"Reading save karein", cancel:"Rehne dein",
  costTitle:"Hadd cross karne ka kharcha", costFine:"Sirf bijli ke units ka kharcha, tax, fixed charges aur fuel adjustment ke baghair. Rates settings mein badal sakte hain.",
  histTitle:"Pichle 12 mahine", lgOver:"hadd se upar", lgLine:"hadd",
  checkTitle:"Overbilling check", writeComplaint:"Shikayat ka khat likhein",
  tipsTitle:"Units kahan ja rahe hain", tipsLede:"Har aadat mahine mein taqreeban itne units leti hai. Jo kam kar sakte hain us par tap karein.",
  share:"WhatsApp par share karein", newBill:"Doosra bill check karein",
  errTitle:"Yeh bill parha nahi gaya", tryAnother:"Doosri photo lein",
  footNote:"Rates aur qanoon NEPRA aur Power Division se, December 2026. Yeh andaza hai, official bill nahi.",
  footBuilt:"Banao Express ke liye Kreative Splash ne banaya.",
  setTitle:"Rates aur hadd", setLede:"Hukoomat hadd ko 250 units karne par ghaur kar rahi hai. Badle to yahan badal dein.",
  sLimit:"Protected hadd (units fi mahina)", sPenalty:"Cross karne ke baad kitne mahine mehnga rate", sR1:"Rs/unit, 1–100", sR2:"Rs/unit, 101–hadd", sR3:"Cross karne ke baad Rs/unit (average)",
  save:"Save karein", reset:"Pehle wale rates", clearData:"Is phone se mera bill mita dein",
  letterTitle:"Aap ka shikayat ka khat", letterLede:"Apna naam aur reference number likhein, phir SDO office mein jama karwayein, ya apni company ki complaint service ya NEPRA ke online complaint portal par darj karein.",
  copy:"Khat copy karein", close:"Band karein",
  billOf:"{disco} bill, {month}", sampleTag:"Sample bill",
  titleSafe:"{units} units. Aap protected hain.", titleOver:"{units} units. Hadd se upar.", titlePen:"{units} units, phir bhi mehnga rate.", tmPaid:"mehnga", tmNext:"abhi mehnga", tmBack:"protected", chkLostT:"{month} mein sirf {over} units se protection gayi", chkLostD:"{month} ke {units} units ne {pen} mahine ke liye mehnga rate laga diya. Us reading ki jaanch karwayein.", titleNear:"{units} units. {limit} ke bohat qareeb.",
  badgeSafe:"Protected", badgeOver:"Protected nahi", badgeBack:"{month} se dobara protected",
  labelForecast:"{month} ke bill ka andaza", labelSoFar:"{date} se ab tak, andaza {proj}",
  vCross:"Isi raftaar se aap {date} ke aas paas {limit} cross kar lenge. Roz {daily} units se kam rakhein.",
  vTight:"Mamla tight hai. {month} ka bill {proj} units ki taraf ja raha hai. Roz {daily} units se kam rakhein.",
  vSafe:"Aap taqreeban {proj} units par hain, hadd se {spare} kam.",
  vPenalty:"{month} ke bill tak aap mehnge rate par hain. Tab tak har mahina {limit} se kam rakhein; is mahine taqreeban {proj} units ki taraf ja rahe hain.",
  vOverNow:"Is cycle mein {used} units ho chuke hain. Yeh bill mehnge rate par aayega.",
  costSafeK:"{limit} units par", costOverK:"{over} units par",
  costTotal:"Sirf ek unit zyada se is bill mein <b>Rs {month}</b> barhenge, aur {pen} mahine mein aap ke aam {usual} units par taqreeban <b>Rs {six}</b>.",
  penOver:"{month} mein {units} units, hadd se sirf {over} zyada, aur {pen} mahine ka mehnga rate. Ab tak taqreeban Rs {cost} zyada de chuke hain. Har mahina hadd se kam rakhein to {back} ke bill se protected rate wapas aa jayega.",
  penClear:"Pichle {pen} mahine mein koi mahina {limit} se upar nahi. Yeh mahina bhi kam raha to protected rate mehfooz hai.",
  penNoHist:"Chhe mahine wala rule check karne ke liye 12 mahine ki history daalein.",
  readHint:"Pichli reading {date} ko {reading} thi.", readHintNo:"Pehle bill se maujooda reading daalein, taa ke us ke baad ke units gine ja sakein.",
  chkDaysT:"{days} din ka bill", chkDaysD:"Aam cycle 30 din ki hoti hai. 30 din ke hisaab se yeh bill {adj} units banta.", chkDaysCross:"Is se aap {limit} se neeche rehte.",
  chkJustT:"Kayi mahine baad hadd se zara upar", chkJustD:"{n} mahine {limit} ya kam ke baad {units} units. Meter check aur reading ki photo maangein.",
  chkSpikeT:"Pichle saal se bohat zyada", chkSpikeD:"Is {month} {units} units, pichle {month} {last}. Meter kharab ya ghalat reading ho sakti hai.",
  chkMathT:"Readings ka hisaab nahi milta", chkMathD:"{pres} − {prev} = {diff}, lekin bill {units} units ka hai.",
  chkRateT:"Non-protected jaisa rate", chkRateD:"{units} units par taqreeban Rs {rate} fi unit. Protected bill tax ke saath bhi kaafi kam hota hai.",
  chkEstT:"Andaze ki reading", chkEstD:"Yeh bill meter se parh kar nahi bana. Asal reading aur theek bill maangein.",
  okDays:"Reading ka arsa theek hai", okDaysD:"Readings ke darmiyan {days} din.", okDaysNo:"Bill par reading ki tareekhein nahi theen, is liye arsa check nahi hua.",
  okMath:"Meter readings aur units match hain", okSpike:"Pichle saal se koi ghair mamooli izafa nahi", okRate:"Units ke hisaab se rate theek lagta hai",
  shareText:"Mera {month} ka bill: {units} units. Is mahine baqi units: {left}. Roz ki hadd: {daily}. 200 cross hone se pehle apna check karein 👉 {url}",
  shareOk:"Card share ke liye tayyar", copied:"Copy ho gaya", saved:"Save ho gaya", deleted:"Is phone se mita diya",
  resume:"Apne {month} ke bill par wapas jaayein ({units} units)",
  errNotBill:"Yeh photo bijli ka bill nahi lagti. Achi roshni mein poore bill ki photo lein, ya units khud likhein.",
  errUnread:"Photo dhundli ya kati hui thi. Bill seedha rakh kar, achi roshni mein, history table samet photo lein.",
  errSetup:"Bill parhne ki service abhi on nahi. Sample bill dekhein ya units khud likhein.",
  errBusy:"Abhi bohat zyada bills aa rahe hain. Ek minute baad try karein, ya units khud likhein.",
  errNet:"Server tak nahi pohanch sake. Internet check kar ke dobara try karein.",
  errBig:"Photo bohat bari hai. Screenshot ya choti photo try karein.",
  needUnits:"Bill ke units likhein.",
  reading2:"Bas thora sa aur…",
  cut:"Kam karein", perMonth:"{u} units",
  tipIron:"Istri, roz 1 ghanta", tipHeater:"Bijli ka heater, roz 2 ghante", tipGeyser:"Bijli ka geyser, roz 1 ghanta", tipMotor:"Paani ki motor, roz 1 ghanta", tipFridge:"Purana non-inverter fridge", tipPC:"Desktop computer, roz 4 ghante", tipAC:"1.5 ton AC, roz 2 ghante", tipBulbs:"LED ki jagah 5 purane bulb, 5 ghante", tipWash:"Washing machine, hafte mein 4 dafa", tipFan:"Do pankhe, roz 10 ghante",
  daysWord:"{n} din", dayWord:"{n} din", unitsWord:"{n}", perDayV:"{n}/din",
  letter:null, amountLine:null, protLine:null
}
};
let lang = "en";
const t = (k, v = {}) => {
  let s = (T[lang] && T[lang][k] != null) ? T[lang][k] : T.en[k];
  if (s == null) return k;
  return s.replace(/\{(\w+)\}/g, (_, n) => v[n] != null ? v[n] : "");
};

/* ---------- state ---------- */
let S = load();
function load(){
  try { const s = JSON.parse(localStorage.getItem(STORE)); if (s && typeof s === "object") return Object.assign({ settings:{...DEFAULTS}, bill:null, readings:[], cuts:[] }, s); } catch(e){}
  return { settings:{...DEFAULTS}, bill:null, readings:[], cuts:[] };
}
function persist(){ try { localStorage.setItem(STORE, JSON.stringify(S)); } catch(e){} }
const cfg = () => Object.assign({...DEFAULTS}, S.settings || {});

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = n => Math.round(n).toLocaleString("en-PK");
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const pad = n => String(n).padStart(2, "0");
const ym = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const parseYM = s => { const m = /^(\d{4})-(\d{1,2})/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, 1) : null; };
const parseD = s => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const addM = (s, n) => { const d = parseYM(s); d.setMonth(d.getMonth() + n); return ym(d); };
const mLabel = s => { const d = parseYM(s); return d ? `${MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}` : ""; };
const mLong = s => { const d = parseYM(s); return d ? `${MONTHS[d.getMonth()]} ${d.getFullYear()}` : ""; };
const mShort = s => { const d = parseYM(s); return d ? MONTHS[d.getMonth()] : ""; };
const dLabel = d => d ? `${d.getDate()} ${MONTHS[d.getMonth()]}` : "–";
const today0 = () => { const d = new Date(); d.setHours(0,0,0,0); return d; };
const daysBetween = (a, b) => Math.round((b - a) / 864e5);
const num = v => { if (v === null || v === undefined || v === "") return null; const n = Number(String(v).replace(/[^\d.\-]/g, "")); return Number.isFinite(n) ? n : null; };

function toast(msg){ const el = $("#toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("on"), 2400); }

/* ---------- views ---------- */
function show(view){
  $$(".view").forEach(v => v.hidden = v.dataset.view !== view);
  if (view === "home") renderResume();
  if (view === "manual") buildManual();
  requestAnimationFrame(headerState);
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  const h = $(`[data-view="${view}"] h1, [data-view="${view}"] h2`); if (h) { h.setAttribute("tabindex","-1"); h.focus({ preventScroll:true }); }
  if (history.state?.view !== view) history.pushState({ view }, "", view === "home" ? location.pathname : `#${view}`);
}
window.addEventListener("popstate", e => { const v = e.state?.view || "home"; if (v === "result" && !S.bill) return show("home"); $$(".view").forEach(x => x.hidden = x.dataset.view !== v); if (v === "result") render(); });
window.addEventListener("hashchange", () => { const v = location.hash.slice(1); if (v === "manual") show("manual"); else if (v === "result" && S.bill) { show("result"); render(); } });
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (!g) return; e.preventDefault(); const v = g.dataset.go; if (v === "result") { show("result"); render(); } else show(v); });

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = lang === "ur" ? "ur-Latn" : "en";
  $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n; const s = t(k); if (s !== k) el.textContent = s; });
  $$("#langBtn [data-lang]").forEach(s => s.classList.toggle("on", s.dataset.lang === lang));
  if (!$("#view-result").hidden) render();
  renderResume(); renderTicker(); cliffUpdate();
  try { localStorage.setItem("bbb:lang", lang); } catch(e){}
}
$("#langBtn").addEventListener("click", () => { lang = lang === "en" ? "ur" : "en"; applyLang(); });

/* ---------- sample bill ---------- */
function sampleBill(){
  // A LESCO household that stays just under 200 most months, read late this cycle.
  const now = today0();
  const read = new Date(now); read.setDate(read.getDate() - 25);
  const prevRead = new Date(read); prevRead.setDate(prevRead.getDate() - 34);
  const cur = ym(read);
  const units = [205,162,128,119,147,188,197,199,194,183,176,191]; // oldest → current
  const history = units.map((u, i) => ({ month: addM(cur, i - 11), units: u }));
  return normalize({ sample:true, disco:"LESCO", bill_month:cur, reading_date:fmtD(read), prev_reading_date:fmtD(prevRead), prev_reading:8412, pres_reading:8603, mf:1, units:191, amount:3870, history, estimated:false });
}
const fmtD = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;

/* ---------- normalize any bill (AI, manual, sample) ---------- */
function normalize(b){
  const out = { sample: !!b.sample, disco: (b.disco || "").toString().trim() || "Your", units: num(b.units), amount: num(b.amount), mf: num(b.mf) || 1, estimated: !!b.estimated,
    prevReading: num(b.prev_reading), presReading: num(b.pres_reading), readingDate: b.reading_date || null, prevReadingDate: b.prev_reading_date || null, billMonth: null, history: [] };
  const rd = parseD(out.readingDate);
  out.billMonth = (parseYM(b.bill_month) && b.bill_month.slice(0,7)) || (rd ? ym(rd) : ym(today0()));
  if (rd && !parseYM(b.bill_month)) out.billMonth = ym(rd);
  if (!rd) { // reading date not printed: assume the meter was read around the 25th of the bill month, never in the future
    const bm = parseYM(out.billMonth); let g = new Date(bm.getFullYear(), bm.getMonth(), 25); const T0 = today0();
    if (g > T0) { g = new Date(T0); g.setDate(g.getDate() - 3); }
    out.readingDate = fmtD(g); out.readingDateGuessed = true;
  }
  const map = new Map();
  (Array.isArray(b.history) ? b.history : []).forEach(h => { const m = parseYM(h.month); const u = num(h.units); if (m && u != null && u >= 0 && u < 20000) map.set(ym(m), u); });
  if (out.units != null) map.set(out.billMonth, out.units);
  const months = []; for (let i = 11; i >= 0; i--) months.push(addM(out.billMonth, -i));
  out.history = months.map(m => ({ month: m, units: map.has(m) ? map.get(m) : null }));
  return out;
}

/* ---------- the analysis ---------- */
const protCost = (u, c) => Math.min(u, 100) * c.r1 + clamp(u - 100, 0, c.limit - 100) * c.r2;
const overCost = (u, c) => u * c.r3;

function analyse(bill){
  const c = cfg(), L = c.limit, P = c.penalty;
  const T0 = today0();
  const hist = bill.history.filter(h => h.units != null);
  const known = m => (bill.history.find(h => h.month === m) || {}).units;

  // cycle: start at reading date and move in ~30-day steps up to today
  let start = parseD(bill.readingDate) || new Date(T0.getFullYear(), T0.getMonth(), 1);
  let gap = 30;
  const pr = parseD(bill.prevReadingDate);
  if (pr && parseD(bill.readingDate)) { const g = daysBetween(pr, parseD(bill.readingDate)); if (g >= 26 && g <= 36) gap = g; }
  let rolled = 0;
  while (daysBetween(start, T0) >= gap && rolled < 24) { start = new Date(start); start.setDate(start.getDate() + 30); rolled++; }
  const next = new Date(start); next.setDate(next.getDate() + 30);
  const elapsed = clamp(daysBetween(start, T0), 0, 30);
  const daysLeft = Math.max(1, daysBetween(T0, next));
  const nextMonth = ym(next);

  // base forecast: same month last year blended with the latest bill
  const lastYear = known(addM(nextMonth, -12));
  const latest = rolled === 0 ? bill.units : (known(addM(bill.billMonth, rolled)) ?? bill.units);
  let base = lastYear != null ? 0.6 * lastYear + 0.4 * latest : latest;
  const cutUnits = (S.cuts || []).reduce((a, id) => a + ((TIPS.find(x => x.id === id) || {}).u || 0), 0);

  // meter reading this cycle, if typed
  const reading = (S.readings || []).filter(r => r.cycle === fmtD(start)).slice(-1)[0];
  let used, proj, hasReading = false;
  const baseReading = rolled === 0 ? bill.presReading : null;
  if (reading && baseReading != null && reading.value >= baseReading) {
    hasReading = true;
    used = (reading.value - baseReading) * (bill.mf || 1);
    const el = Math.max(1, daysBetween(start, parseD(reading.date)));
    proj = used + (used / el) * Math.max(0, daysBetween(parseD(reading.date), next)) - cutUnits * (daysLeft / 30);
    proj = Math.max(used, proj);
  } else {
    proj = Math.max(0, base - cutUnits);
    used = proj * elapsed / 30;
  }
  proj = Math.round(proj); used = Math.round(used);
  const left = Math.max(0, L - used);
  const daily = left / daysLeft;
  const rate = hasReading ? used / Math.max(1, elapsed) : proj / 30;
  const crossDate = rate > 0 ? new Date(start.getTime() + (L / rate) * 864e5) : null;

  // six-month rule: any month over L in the last P months (including this one)
  let penaltyFrom = null;
  if (P > 0) for (let i = 0; i < P; i++) { const m = addM(bill.billMonth, -i); const u = known(m); if (u != null && u > L) { penaltyFrom = m; break; } }
  const backMonth = penaltyFrom ? addM(penaltyFrom, P + 1) : null;
  let penaltyCost = 0; // extra paid on bills after the crossing month, up to this bill
  if (penaltyFrom) for (let m = addM(penaltyFrom, 1); m <= bill.billMonth; m = addM(m, 1)) { const u = known(m); if (u != null) penaltyCost += Math.max(0, overCost(u, c) - protCost(u, c)); }
  const unprotected = !!penaltyFrom;

  // costs
  const usualPool = hist.slice(-6).map(h => h.units).filter(u => u <= L).sort((a,b) => a - b);
  const usual = usualPool.length ? usualPool[Math.floor(usualPool.length / 2)] : Math.min(bill.units || L, L);
  const atLimit = protCost(L, c), atOver = overCost(L + 1, c);
  const sixExtra = (overCost(L + 1, c) - protCost(L, c)) + Math.max(0, P - 1) * (overCost(usual, c) - protCost(usual, c));

  return { c, L, P, start, next, nextMonth, elapsed, daysLeft, used, proj, left, daily, crossDate, hasReading, reading, baseReading, rolled, unprotected, penaltyFrom, backMonth, penaltyCost, usual, atLimit, atOver, sixExtra, hist, known, cutUnits };
}

/* ---------- overbilling checks ---------- */
function checks(bill, a){
  const out = [], L = a.L;
  const pr = parseD(bill.prevReadingDate), rd = parseD(bill.readingDate);
  if (pr && rd) {
    const d = daysBetween(pr, rd);
    if (d > 31) { const adj = Math.round(bill.units * 30 / d); out.push({ k:"flag", t:t("chkDaysT",{days:d}), d: t("chkDaysD",{adj}) + (bill.units > L && adj <= L ? " " + t("chkDaysCross",{limit:L}) : ""), reason:`The bill covers ${d} days between readings instead of about 30. Spread over 30 days it would be ${adj} units${bill.units > L && adj <= L ? `, which is under the ${L}-unit limit` : ""}.` }); }
    else out.push({ k:"ok", t:t("okDays"), d:t("okDaysD",{days:d}) });
  } else out.push({ k:"info", t:t("okDays"), d:t("okDaysNo") });

  if (bill.prevReading != null && bill.presReading != null && bill.units != null) {
    const diff = Math.round((bill.presReading - bill.prevReading) * (bill.mf || 1));
    if (Math.abs(diff - bill.units) > 2) out.push({ k:"flag", t:t("chkMathT"), d:t("chkMathD",{pres:bill.presReading,prev:bill.prevReading,diff,units:bill.units}), reason:`Present reading ${bill.presReading} minus previous reading ${bill.prevReading} is ${diff} units, but the bill charges ${bill.units} units.` });
    else out.push({ k:"ok", t:t("okMath"), d:`${bill.presReading} − ${bill.prevReading} = ${diff}` });
  }

  const prev5 = [1,2,3,4,5].map(i => a.known(addM(bill.billMonth, -i))).filter(u => u != null);
  if (bill.units > L && bill.units <= L + 15 && prev5.length >= 3 && prev5.every(u => u <= L)) out.push({ k:"flag", t:t("chkJustT"), d:t("chkJustD",{units:bill.units,n:prev5.length,limit:L}), reason:`I was charged ${bill.units} units after ${prev5.length} months at or under ${L} units, just enough to lose my protected status.` });

  if (a.penaltyFrom && a.penaltyFrom !== bill.billMonth) {
    const pu = a.known(a.penaltyFrom);
    if (pu <= L + 15) out.push({ k:"flag", t:t("chkLostT",{ over: pu - L, month: mLong(a.penaltyFrom) }), d:t("chkLostD",{ units: pu, month: mLong(a.penaltyFrom), pen: a.P }), reason:`In ${mLong(a.penaltyFrom)} I was billed ${pu} units, only ${pu - L} over the ${L}-unit limit, which moved me out of the protected category for ${a.P} months. I request that this reading be verified.` });
  }
  const ly = a.known(addM(bill.billMonth, -12));
  if (ly != null && bill.units != null) {
    if (bill.units > ly * 1.4 && bill.units - ly > 40) out.push({ k:"flag", t:t("chkSpikeT"), d:t("chkSpikeD",{units:bill.units,last:ly,month:mShort(bill.billMonth)}), reason:`${bill.units} units this ${mShort(bill.billMonth)} against ${ly} units in the same month last year, with no change in my household.` });
    else out.push({ k:"ok", t:t("okSpike"), d:`${mLabel(addM(bill.billMonth,-12))}: ${ly} → ${mLabel(bill.billMonth)}: ${bill.units}` });
  }

  if (bill.amount && bill.units && bill.units <= L && !a.unprotected) {
    const rate = bill.amount / bill.units;
    if (rate > 34) out.push({ k:"flag", t:t("chkRateT"), d:t("chkRateD",{rate:Math.round(rate),units:bill.units}), reason:`The bill works out to about Rs ${Math.round(rate)} a unit for ${bill.units} units, which looks like the non-protected rate although I used ${L} units or fewer.` });
    else out.push({ k:"ok", t:t("okRate"), d:`≈ Rs ${Math.round(rate)}/unit` });
  }
  if (bill.estimated) out.push({ k:"flag", t:t("chkEstT"), d:t("chkEstD"), reason:"The bill is marked as an estimated or average reading, not an actual meter reading." });
  return out;
}

/* ---------- appliance tips ---------- */
const TIPS = [
  { id:"heater", k:"tipHeater", u:60, w:"winter" }, { id:"geyser", k:"tipGeyser", u:60, w:"winter" },
  { id:"ac", k:"tipAC", u:90, w:"summer" }, { id:"fan", k:"tipFan", u:45, w:"summer" },
  { id:"iron", k:"tipIron", u:30 }, { id:"motor", k:"tipMotor", u:22 },
  { id:"fridge", k:"tipFridge", u:25 }, { id:"pc", k:"tipPC", u:24 },
  { id:"bulbs", k:"tipBulbs", u:9 }, { id:"wash", k:"tipWash", u:8 }
];
function tipsFor(month){
  const m = parseYM(month).getMonth(); const winter = m <= 1 || m >= 10; const summer = m >= 4 && m <= 8;
  return TIPS.filter(x => !x.w || (x.w === "winter" && winter) || (x.w === "summer" && summer)).slice(0, 6);
}

/* ---------- render result ---------- */
let lastA = null;
function render(){
  const bill = S.bill; if (!bill) return show("home");
  const a = analyse(bill); lastA = a;
  const L = a.L;
  // header
  $("#resMeta").textContent = (bill.sample ? t("sampleTag") + " · " : "") + t("billOf",{ disco: bill.disco, month: mLong(bill.billMonth) });
  const near = bill.units > L - 15 && bill.units <= L;
  $("#resTitle").textContent = a.unprotected && bill.units <= L ? t("titlePen",{units:bill.units}) : bill.units > L ? t("titleOver",{units:bill.units}) : near ? t("titleNear",{units:bill.units,limit:L}) : t("titleSafe",{units:bill.units});
  const badge = $("#resBadge");
  badge.className = "badge " + (a.unprotected ? "danger" : "safe");
  badge.textContent = a.unprotected ? t("badgeBack",{ month: mLong(a.backMonth) }) : t("badgeSafe");

  // meter
  const meter = $("#meterMain");
  const shown = a.hasReading ? a.used : a.proj;
  meter.classList.toggle("over", (a.hasReading ? a.proj : a.proj) > L);
  animateDigits($("#mainDigits"), shown);
  $("#meterLabel").textContent = a.hasReading ? t("labelSoFar",{ date: dLabel(a.start), proj: a.proj }) : t("labelForecast",{ month: mLong(a.nextMonth) });
  $("#limitLabel").textContent = L;
  const fill = $("#mainFill");
  const pFill = (a.hasReading ? a.used : a.proj) / L;
  fill.style.setProperty("--p", Math.min(pFill, 1.15).toFixed(3));
  fill.className = "bar-fill" + (a.proj > L ? " over" : a.proj > L - 15 ? " warn" : "");
  const pj = $("#mainProj");
  if (a.hasReading) { pj.style.display = "block"; pj.style.setProperty("--p", Math.min(a.proj / L, 1.15).toFixed(3)); pj.dataset.label = `${a.proj}`; } else pj.style.display = "none";

  let v;
  if (a.unprotected) v = t("vPenalty",{ month: mLong(a.backMonth), limit: L, proj: a.proj });
  else if (a.used > L) v = t("vOverNow",{ used: a.used });
  else if (a.proj > L) v = t("vCross",{ limit: L, date: a.crossDate ? dLabel(a.crossDate) : "–", daily: Math.max(0, Math.floor(a.daily)) });
  else if (a.proj > L - 15) v = t("vTight",{ month: mLong(a.nextMonth), proj: a.proj, daily: Math.max(0, Math.floor(a.daily)) });
  else v = t("vSafe",{ proj: a.proj, spare: L - a.proj });
  $("#verdict").textContent = v;
  $("#bLeft").textContent = fmt(a.left);
  $("#bDays").textContent = t(a.daysLeft === 1 ? "dayWord" : "daysWord",{ n: a.daysLeft });
  $("#bDaily").textContent = t("perDayV",{ n: Math.max(0, Math.floor(a.daily * 10) / 10) });

  // cost
  $("#costSafeK").textContent = t("costSafeK",{ limit: L });
  $("#costOverK").textContent = t("costOverK",{ over: L + 1 });
  $("#costSafe").textContent = "Rs " + fmt(a.atLimit);
  $("#costOver").textContent = "Rs " + fmt(a.atOver);
  $("#costTotal").innerHTML = t("costTotal",{ month: fmt(a.atOver - a.atLimit), six: fmt(a.sixExtra), pen: a.P, usual: a.usual });

  renderChart(bill, a);
  const pen = $("#penalty");
  const haveSix = [...Array(a.P)].map((_, i) => a.known(addM(bill.billMonth, -i))).filter(u => u != null).length;
  if (a.unprotected) { pen.className = "penalty danger"; pen.textContent = t("penOver",{ limit: L, month: mLong(a.penaltyFrom), back: mLong(a.backMonth), pen: a.P, units: a.known(a.penaltyFrom), over: a.known(a.penaltyFrom) - L, cost: fmt(a.penaltyCost) }); }
  else if (haveSix >= Math.min(a.P, 3)) { pen.className = "penalty safe"; pen.textContent = t("penClear",{ limit: L, pen: a.P }); }
  else { pen.className = "penalty"; pen.textContent = t("penNoHist"); }

  // penalty timeline: each bill at the higher rate, then the month protection returns
  const tl = $("#timeline");
  if (a.unprotected) {
    const cells = [];
    for (let m = addM(a.penaltyFrom, 1); m <= a.backMonth; m = addM(m, 1)) {
      const cls = m === a.backMonth ? "tm-back" : m <= bill.billMonth ? "tm-paid" : "tm-next";
      const lab = cls === "tm-back" ? t("tmBack") : cls === "tm-paid" ? t("tmPaid") : t("tmNext");
      cells.push(`<div class="tm ${cls}"><b>${mShort(m)}</b>${esc(lab)}</div>`);
    }
    tl.innerHTML = cells.join(""); tl.hidden = false;
  } else tl.hidden = true;

  // checks
  const ch = checks(bill, a);
  $("#checks").innerHTML = ch.map(x => `<li class="${x.k}"><span class="ic" aria-hidden="true">${x.k === "flag" ? "!" : x.k === "ok" ? "✓" : "i"}</span><div><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div></li>`).join("");
  $("#letterBtn").hidden = !ch.some(x => x.k === "flag");
  lastChecks = ch;

  // tips
  const tips = tipsFor(a.nextMonth);
  $("#tips").innerHTML = tips.map(x => `<li><button type="button" data-tip="${x.id}" aria-pressed="${(S.cuts||[]).includes(x.id)}"><span class="n">${esc(t(x.k))}</span><span class="u">−${x.u}</span></button></li>`).join("");

  // reading box hint
  $("#readingHint").textContent = a.baseReading != null ? t("readHint",{ reading: a.baseReading, date: dLabel(parseD(bill.readingDate)) }) : t("readHintNo");
}
let lastChecks = [];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));

function animateDigits(el, target){
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const to = clamp(Math.round(target), 0, 999);
  if (reduce) { el.textContent = String(to); return; }
  const from = Number(el.textContent) || 0, t0 = performance.now(), dur = 900;
  cancelAnimationFrame(animateDigits._r);
  const step = now => { const p = Math.min(1, (now - t0) / dur); const e = 1 - Math.pow(1 - p, 3); el.textContent = String(Math.round(from + (to - from) * e)); if (p < 1) animateDigits._r = requestAnimationFrame(step); };
  animateDigits._r = requestAnimationFrame(step);
}

function renderChart(bill, a){
  const el = $("#chart"); const L = a.L;
  const vals = bill.history.map(h => h.units);
  const max = Math.max(L * 1.25, ...vals.filter(v => v != null));
  el.innerHTML = bill.history.map((h, i) => {
    const u = h.units; const cls = u == null ? "" : u > L ? "over" : u > L - 15 ? "near" : "";
    const hgt = u == null ? 0 : (u / max) * 100;
    return `<div class="bar-c"><span class="v">${u == null ? "–" : u}</span><div class="col ${cls} ${i === 11 ? "now" : ""}" style="height:${hgt}%;animation-delay:${i * 35}ms"></div><span class="m">${mShort(h.month)}</span></div>`;
  }).join("") + `<div class="limit" style="bottom:calc(26px + (100% - 48px) * ${L / max})" aria-hidden="true"></div>`;
  el.setAttribute("aria-label", bill.history.map(h => `${mLabel(h.month)}: ${h.units ?? "no data"}`).join(", "));
}

/* ---------- interactions on result ---------- */
$("#tips").addEventListener("click", e => {
  const b = e.target.closest("[data-tip]"); if (!b) return;
  const id = b.dataset.tip; S.cuts = S.cuts || [];
  S.cuts = S.cuts.includes(id) ? S.cuts.filter(x => x !== id) : [...S.cuts, id];
  persist(); render();
});
$("#editRead").addEventListener("click", () => { $("#readingBox").hidden = false; $("#todayReading").focus(); });
$("#cancelReading").addEventListener("click", () => { $("#readingBox").hidden = true; });
$("#readingBox").addEventListener("submit", e => {
  e.preventDefault();
  const v = num($("#todayReading").value); const a = lastA;
  if (v == null || a.baseReading == null) { toast(t("readHintNo")); return; }
  if (v < a.baseReading) { toast(t("readHint",{ reading:a.baseReading, date: dLabel(parseD(S.bill.readingDate)) })); return; }
  S.readings = (S.readings || []).filter(r => r.cycle !== fmtD(a.start));
  S.readings.push({ cycle: fmtD(a.start), date: fmtD(today0()), value: v });
  persist(); $("#readingBox").hidden = true; $("#todayReading").value = ""; render(); toast(t("saved"));
});

/* ---------- complaint letter ---------- */
$("#letterBtn").addEventListener("click", () => {
  const b = S.bill; const flags = lastChecks.filter(x => x.k === "flag");
  const reasons = flags.map((f, i) => `${i + 1}. ${f.reason}`).join("\n");
  const history = b.history.filter(h => h.units != null).slice(-6).map(h => `${mLabel(h.month)}: ${h.units}`).join(", ");
  const T0 = today0();
  const txt = T.en.letter.replace(/\{(\w+)\}/g, (_, k) => ({
    disco: b.disco === "Your" ? "______________" : b.disco, month: mLong(b.billMonth), units: b.units,
    amountLine: b.amount ? T.en.amountLine.replace("{amount}", fmt(b.amount)) : "", reasons, history,
    protLine: T.en.protLine, today: `${T0.getDate()} ${MONTHS[T0.getMonth()]} ${T0.getFullYear()}`
  }[k] ?? ""));
  $("#letterText").value = txt; $("#letter").showModal();
});
$("#copyLetter").addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#letterText").value); toast(t("copied")); } catch(e){ $("#letterText").select(); document.execCommand("copy"); toast(t("copied")); } });
$("#closeLetter").addEventListener("click", () => $("#letter").close());

/* ---------- settings ---------- */
$("#settingsBtn").addEventListener("click", () => {
  const f = $("#settingsForm"); const c = cfg();
  ["limit","penalty","r1","r2","r3"].forEach(k => f.elements[k].value = c[k]);
  $("#settings").showModal();
});
$("#settingsForm").addEventListener("submit", e => {
  const f = e.target; const btn = e.submitter;
  if (btn && btn.value === "reset") { S.settings = {...DEFAULTS}; }
  else { const n = {}; ["limit","penalty","r1","r2","r3"].forEach(k => { const v = num(f.elements[k].value); n[k] = v != null && v >= 0 ? v : DEFAULTS[k]; }); n.limit = clamp(n.limit, 50, 1000); n.penalty = clamp(Math.round(n.penalty), 0, 12); S.settings = n; }
  persist(); toast(t("saved")); if (!$("#view-result").hidden) render();
});
$("#clearData").addEventListener("click", () => { S.bill = null; S.readings = []; S.cuts = []; persist(); $("#settings").close(); toast(t("deleted")); show("home"); });

/* ---------- upload + AI read ---------- */
$("#billInput").addEventListener("change", async e => {
  const file = e.target.files && e.target.files[0]; e.target.value = "";
  if (!file) return;
  let dataUrl;
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  if (isPdf) {
    if (file.size > 6e6) return fail(t("errBig"));
    try { dataUrl = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).replace(/^data:[^;]*;/, "data:application/pdf;")); r.onerror = rej; r.readAsDataURL(file); }); } catch(err) { return fail(t("errUnread")); }
    $("#scanImg").src = "assets/sample-bill.svg";
  } else {
    try { dataUrl = await shrink(file, 1800, 0.85); } catch(err) { return fail(t("errUnread")); }
    $("#scanImg").src = dataUrl;
  }
  show("reading"); runSteps();
  let bill;
  try {
    const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 60000);
    const res = await fetch("api/read-bill.php", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ image: dataUrl }), signal: ctrl.signal });
    clearTimeout(to);
    let j = null; try { j = await res.json(); } catch(_){}
    if (!res.ok || !j || j.error) {
      const code = j && j.error;
      return fail(code === "not_configured" ? t("errSetup") : code === "not_a_bill" ? t("errNotBill") : code === "rate_limited" ? t("errBusy") : code === "too_large" ? t("errBig") : t("errUnread"));
    }
    if (!j.bill || j.bill.is_bill === false) return fail(t("errNotBill"));
    if (num(j.bill.units) == null) return fail(t("errUnread"));
    bill = normalize(j.bill);
  } catch(err) { console.error(err); return fail(t("errNet")); }
  finally { stopSteps(); }
  try { setBill(bill); } catch(err) { console.error(err); fail(t("errUnread")); }
});
let stepTimer;
function runSteps(){
  const li = $$("#scanSteps li"); li.forEach(x => x.className = ""); let i = 0; li[0].className = "on";
  $("#scanStatus").textContent = t("reading1");
  stepTimer = setInterval(() => { if (i < li.length) li[i].className = "done"; i++; if (i < li.length) li[i].className = "on"; else { $("#scanStatus").textContent = t("reading2"); clearInterval(stepTimer); } }, 2200);
}
function stopSteps(){ clearInterval(stepTimer); }
function fail(msg){ stopSteps(); $("#errMsg").textContent = msg; show("error"); }

function shrink(file, maxSide, q){
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => { const s = Math.min(1, maxSide / Math.max(img.width, img.height)); const cv = document.createElement("canvas"); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s); cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url); resolve(cv.toDataURL("image/jpeg", q)); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("img")); };
    img.src = url;
  });
}

function setBill(b){ S.bill = b; S.readings = []; S.cuts = []; persist(); show("result"); render(); }
$("#sampleBtn").addEventListener("click", () => { $("#scanImg").src = "assets/sample-bill.svg"; show("reading"); runSteps(); setTimeout(() => { stopSteps(); setBill(sampleBill()); }, 2600); });

/* ---------- manual entry ---------- */
function buildManual(){
  const f = $("#manualForm"); const rd = f.elements.readingDate;
  if (!rd.value) { const d = today0(); d.setDate(d.getDate() - 20); rd.value = fmtD(d); }
  const base = ym(parseD(rd.value) || today0());
  const box = $("#histInputs"); const old = {}; $$("input", box).forEach(i => old[i.name] = i.value);
  box.innerHTML = [...Array(11)].map((_, i) => { const m = addM(base, i - 11); return `<label>${mLabel(m)}<input name="h-${m}" type="number" inputmode="numeric" min="0" value="${old["h-" + m] || ""}"></label>`; }).join("");
}
$("#manualForm").elements.readingDate.addEventListener("change", buildManual);
$("#manualForm").addEventListener("submit", e => {
  e.preventDefault(); const f = e.target; const units = num(f.elements.units.value);
  if (units == null) { toast(t("needUnits")); f.elements.units.focus(); return; }
  const rd = f.elements.readingDate.value || fmtD(today0());
  const history = $$("#histInputs input").map(i => ({ month: i.name.slice(2), units: num(i.value) })).filter(h => h.units != null);
  const pres = num(f.elements.presReading.value);
  setBill(normalize({ disco: f.elements.disco.value === "Other" ? "Your" : f.elements.disco.value, units, amount: num(f.elements.amount.value), reading_date: rd, pres_reading: pres, prev_reading: pres != null ? pres - units : null, history }));
});

/* ---------- share card ---------- */
$("#shareBtn").addEventListener("click", async () => {
  const b = S.bill, a = lastA; const url = location.origin + location.pathname.replace(/index\.html$/, "");
  const text = t("shareText",{ month: mShort(b.billMonth), units: b.units, left: a.left, daily: Math.floor(a.daily), url });
  try {
    const blob = await card(b, a);
    const file = new File([blob], "bijli-bill-bachao.png", { type:"image/png" });
    if (navigator.canShare && navigator.canShare({ files:[file] })) { await navigator.share({ files:[file], text }); return; }
  } catch(err) { if (err && err.name === "AbortError") return; }
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
});

function card(b, a){
  return new Promise(async resolve => {
    await document.fonts.ready;
    const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
    x.fillStyle = "#F3F4EF"; x.fillRect(0, 0, W, H);
    // tape strip top
    for (let i = -H; i < W + H; i += 36) { x.fillStyle = "#FFD21F"; x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 18, 0); x.lineTo(i + 18 - 40, 40); x.lineTo(i - 40, 40); x.fill(); }
    x.fillStyle = "#0E1530"; x.globalCompositeOperation = "destination-over"; x.fillRect(0, 0, W, 40); x.globalCompositeOperation = "source-over";
    x.fillStyle = "#0E1530"; x.font = "800 60px Archivo"; x.fillText("Bijli Bill Bachao", 70, 140);
    x.font = "500 34px Archivo"; x.fillStyle = "#4B5675"; x.fillText(`${b.disco} · ${mLong(b.billMonth)}`, 70, 195);
    // meter
    roundRect(x, 70, 250, W - 140, 330, 28, "#0B1330");
    x.textAlign = "right"; x.font = "700 230px DSEG7"; x.fillStyle = "rgba(255,210,31,.08)"; x.fillText("888", W - 170, 500);
    x.fillStyle = (a.proj > a.L) ? "#FF7A6B" : "#FFD21F"; x.fillText(String(clamp(a.hasReading ? a.used : a.proj, 0, 999)), W - 170, 500);
    x.font = "600 34px Archivo"; x.fillText("kWh", W - 100, 500); x.textAlign = "left";
    x.font = "500 30px Archivo"; x.fillStyle = "rgba(255,210,31,.75)"; x.fillText(a.hasReading ? "used this cycle" : `forecast, ${mLong(a.nextMonth)}`, 110, 310);
    // bar
    const bx = 70, by = 640, bw = W - 140, bh = 40; roundRect(x, bx, by, bw, bh, 20, "#E8EBF2");
    const p = Math.min((a.hasReading ? a.used : a.proj) / a.L, 1.15) / 1.15; roundRect(x, bx, by, Math.max(40, bw * p), bh, 20, a.proj > a.L ? "#FF4B3A" : a.proj > a.L - 15 ? "#F2A200" : "#18B26B");
    const lx = bx + bw / 1.15; x.fillStyle = "#FFD21F"; x.fillRect(lx - 9, by - 18, 18, bh + 36); x.fillStyle = "#0E1530"; for (let i = 0; i < 5; i++) x.fillRect(lx - 9, by - 18 + i * 16 + 4, 18, 6);
    x.font = "800 30px Archivo"; x.textAlign = "center"; x.fillText(String(a.L), lx, by - 30); x.textAlign = "left";
    // stats
    const stats = [["Units left", fmt(a.left)], ["Days to reading", String(a.daysLeft)], ["Daily limit", String(Math.floor(a.daily))]];
    stats.forEach((s, i) => { const sx = 70 + i * 320; x.fillStyle = "#4B5675"; x.font = "500 30px Archivo"; x.fillText(s[0], sx, 790); x.fillStyle = "#0E1530"; x.font = "800 84px Archivo"; x.fillText(s[1], sx, 880); });
    x.fillStyle = "#0E1530"; x.fillRect(70, 950, W - 140, 3);
    x.font = "700 40px Archivo"; wrap(x, `Crossing ${a.L} once costs about Rs ${fmt(a.sixExtra)} over ${a.P} months.`, 70, 1020, W - 140, 52);
    x.fillStyle = "#FFD21F"; roundRect(x, 70, 1170, W - 140, 100, 18, "#FFD21F"); x.fillStyle = "#0E1530"; x.font = "800 40px Archivo"; x.textAlign = "center"; x.fillText("Check yours: " + location.host, W / 2, 1234);
    cv.toBlob(resolve, "image/png");
  });
}
function roundRect(x, X, Y, w, h, r, fill){ x.fillStyle = fill; x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); x.fill(); }
function wrap(x, s, X, Y, w, lh){ const words = s.split(" "); let line = ""; for (const wd of words) { const tst = line ? line + " " + wd : wd; if (x.measureText(tst).width > w && line) { x.fillText(line, X, Y); line = wd; Y += lh; } else line = tst; } x.fillText(line, X, Y); }

/* ---------- home resume ---------- */
function renderResume(){
  const box = $("#resumeBox"); if (!S.bill) { box.hidden = true; return; }
  box.hidden = false; $("#resumeBtn").textContent = t("resume",{ month: mLong(S.bill.billMonth), units: S.bill.units });
}

/* ---------- the cliff: drag to feel the 200-unit jump ---------- */
const cliff = $("#cliff"), range = $("#cliffRange");
let wasOver = false;
function cliffUpdate(){
  const c = cfg(), L = c.limit, u = Number(range.value);
  range.max = Math.round(L * 1.3); const max = Number(range.max);
  const over = u > L;
  $("#cliffDigits").textContent = String(u);
  $("#cliffFill").style.width = (u / max * 100) + "%";
  cliff.querySelector(".cliff-tape").style.left = (L / max * 100) + "%";
  cliff.querySelector(".cliff-tape span").textContent = L;
  const bill = over ? overCost(u, c) : protCost(u, c);
  $("#cliffBill").textContent = "Rs " + fmt(bill);
  const six = over ? (overCost(u, c) - protCost(Math.min(u, L), c)) + Math.max(0, c.penalty - 1) * (overCost(Math.min(u, L) - 10, c) - protCost(Math.min(u, L) - 10, c)) : 0;
  $("#cliffSixV").textContent = "Rs " + fmt(six);
  $("#cliffState").textContent = over ? t("notProtectedWord") : t("protectedWord");
  cliff.classList.toggle("over", over);
  if (over && !wasOver) { cliff.classList.remove("shake"); void cliff.offsetWidth; cliff.classList.add("shake"); if (navigator.vibrate) try { navigator.vibrate(30); } catch(e){} }
  wasOver = over;
}
range.addEventListener("input", cliffUpdate);
// a short demo sweep the first time the hero is seen, so people notice it moves
(function demo(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let touched = false; range.addEventListener("pointerdown", () => touched = true, { once:true }); range.addEventListener("keydown", () => touched = true, { once:true });
  const path = [180,186,192,197,199,200,201,203,203,203,201,196,190,186];
  let i = 0; setTimeout(function step(){ if (touched || i >= path.length) return; range.value = path[i++]; cliffUpdate(); setTimeout(step, i === 7 ? 1400 : 140); }, 1200);
})();

function renderTicker(){
  const items = ["tick1","tick2","tick3","tick4","tick5"].map(k => `<span>${esc(t(k))}</span>`).join("");
  $("#tickerIn").innerHTML = items + items;
}

// header turns light once the blue hero has scrolled away, and on light views
function headerState(){
  const v = $$(".view").find(x => !x.hidden); const id = v ? v.dataset.view : "home";
  const blueTop = id === "home" ? $(".hero") : id === "result" ? $(".report-hero") : null;
  const onPaper = !blueTop || blueTop.getBoundingClientRect().bottom < 64;
  document.body.classList.toggle("on-paper", onPaper);
}
addEventListener("scroll", headerState, { passive:true });

/* ---------- boot ---------- */
try { const l = localStorage.getItem("bbb:lang"); if (l === "ur" || l === "en") lang = l; } catch(e){}
applyLang();
const start = location.hash.slice(1);
history.replaceState({ view: "home" }, "", location.pathname);
if (start === "result" && S.bill) { show("result"); render(); }
else if (start === "manual") show("manual");
else show("home");
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
