/* BrightSmile Dental — clinic platform. All data lives in your browser (localStorage). */
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem("bs_"+k));localStorage.setItem("bs_"+k,JSON.stringify(v))}catch(e){return null}}
function hash(p,salt){var h=5381,s=salt+"::"+p;for(var i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))>>>0}for(var j=0;j<400;j++){h=((h<<5)+h+j)>>>0}return "h"+h.toString(36)}
function toast(msg){var t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},3600)}
function stars(r){var f=Math.round(r),s="";for(var i=1;i<=5;i++)s+=i<=f?"★":"☆";return s}
function money(n){return "$"+(Math.round(n*100)/100).toFixed(2).replace(/\.00$/,"").replace(/\B(?=(\d{3})+(?!\d))/g,",")}
function money2(n){return "$"+(Math.round(n*100)/100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,",")}
function uid(p){return p+"-"+Math.random().toString(36).slice(2,8).toUpperCase()}
var MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
var DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function isoOf(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function fmtDate(iso){var d=new Date(iso+"T12:00:00");return DAYS[d.getDay()].slice(0,3)+", "+d.getDate()+" "+MONTHS[d.getMonth()]+" "+d.getFullYear()}
function qs(name){return new URLSearchParams(location.search).get(name)}

/* ---------- Treatments ---------- */
/* id,name,category,price,unit,mins,visits,rating,reviews,img,desc,suits[],steps[],aftercare */
var TREATMENTS=[
["new-patient-exam","New Patient Exam & X-Rays","General",89,"",60,1,4.9,2140,"images/mirror-check.jpg","A complete first visit: gentle examination, digital X-rays, gum health check and a clear treatment plan explained in plain language — with honest prices before anything begins.",["New to BrightSmile","Not seen a dentist in over a year","Want a second opinion on a treatment plan"],["Medical history and concerns chat","Full mouth examination and gum screening","Low-dose digital X-rays","Photos of your smile for your records","Personal treatment plan with fixed prices"],"No recovery needed. Your plan and X-rays are saved to your account so you can review them at home."],
["hygiene-clean","Hygiene Clean & Polish","General",120,"",45,1,4.9,3265,"images/exam-close.jpg","Ultrasonic scaling to lift tartar, gentle hand finishing, stain-removing polish and personalised brushing coaching. The visit that keeps small problems small.",["Due your six-month clean","Bleeding gums when brushing","Tea, coffee or wine staining"],["Gum health measurement","Ultrasonic tartar removal","Hand scaling in delicate areas","Polish and fluoride finish","Home-care routine tailored to you"],"Gums may feel tender for a day. Keep brushing twice daily and floss gently — bleeding settles as gums heal."],
["composite-filling","Tooth-Coloured Filling","General",180,"per tooth",45,1,4.8,1492,"images/dental-close.jpg","Mercury-free composite fillings matched to your natural shade, shaped to restore the bite and polished until they disappear into the tooth.",["Chipped or cracked tooth","Old metal filling to replace","Early decay caught on X-ray"],["Numbing and comfort check","Decay removed, tooth cleaned","Shade-matched composite layered and cured","Bite adjusted and polished"],"Avoid very hot food until numbness fades (about 2 hours). Mild sensitivity for a few days is normal."],
["root-canal","Root Canal Therapy","General",650,"per tooth",75,2,4.8,864,"images/exam-light.jpg","Save a painful, infected tooth instead of losing it. Microscope-guided cleaning of the root canals, sealed and protected — most patients are surprised how calm it feels.",["Deep throbbing toothache","Pain that lingers after hot or cold","Abscess or swelling near a tooth"],["Diagnosis and 3D imaging","Comfortable numbing, rubber dam isolation","Canals cleaned, disinfected and sealed","Temporary seal, then a crown to protect"],"Take over-the-counter pain relief as directed for 2–3 days. A crown within a month protects the treated tooth long-term."],
["crown","Porcelain Crown","General",950,"per tooth",60,2,4.9,731,"images/shade-guide.jpg","A custom-milled porcelain crown that rebuilds a weak, broken or root-treated tooth — colour-matched in our in-house lab for a result nobody can spot.",["Broken or heavily filled tooth","After root canal therapy","Worn-down teeth from grinding"],["Tooth shaped and scanned digitally","Shade matched with you in daylight","Temporary crown fitted","Final crown bonded and bite-checked"],"Avoid sticky foods on the temporary crown. Your final crown brushes and flosses like a natural tooth."],
["whitening","Professional Teeth Whitening","Cosmetic",349,"",90,1,4.9,1876,"images/smile-2.jpg","In-clinic whitening that lifts teeth up to eight shades in one visit, with gum protection and desensitising gel throughout. Includes a take-home top-up kit.",["Stained or yellowing teeth","Wedding, photos or a big event ahead","Want a brighter smile fast"],["Shade recorded and gums protected","Whitening gel applied in three cycles","Desensitising treatment","Before-and-after shade comparison"],"For 48 hours avoid coffee, red wine, curry and berries — the white-diet window keeps your result at its brightest."],
["veneers","Porcelain Veneers","Cosmetic",899,"per tooth",90,3,5.0,642,"images/smile-1.jpg","Handcrafted porcelain shells that transform shape, colour and alignment in as little as two weeks. Preview your new smile digitally before we touch a tooth.",["Gaps, chips or uneven edges","Stubborn discolouration","A complete smile transformation"],["Smile design consultation and digital preview","Minimal tooth preparation and scan","Trial smile fitted for your approval","Final veneers bonded and polished"],"Treat veneers like your own teeth, avoid biting very hard objects, and wear your night guard if you grind."],
["bonding","Composite Bonding","Cosmetic",320,"per tooth",60,1,4.8,918,"images/smile-5.jpg","Sculpted tooth-coloured resin that repairs chips, closes small gaps and reshapes edges in a single visit — no drilling, no injections in most cases.",["Chipped front tooth","Small gap between teeth","Uneven tooth edges"],["Shade selection together","Tooth surface gently prepared","Resin sculpted by hand and cured","Polished to a natural shine"],"Bonding can stain over time — a polish at your hygiene visits keeps it bright. Avoid biting nails or pens."],
["smile-makeover","Complete Smile Makeover","Cosmetic",2900,"from",120,4,5.0,388,"images/smile-4.jpg","A planned combination of whitening, veneers, bonding and alignment designed around your face — with a digital preview, staged visits and one clear total price.",["Multiple concerns at once","A milestone event on the calendar","Want a designed, natural result"],["Full smile design and digital preview","Treatment plan staged to your schedule","Trial smile review with adjustments","Final fitting and aftercare plan"],"You will receive a personalised care kit and review appointments at 1 week, 1 month and 6 months."],
["clear-aligners","Clear Aligners","Orthodontics",3400,"full course",45,6,4.9,1127,"images/patient-chair.jpg","Nearly invisible removable aligners that straighten teeth in 6–14 months. 3D-planned, with progress scans at every check-in and retainers included.",["Crooked or crowded teeth","Gaps you want closed discreetly","Adults who do not want visible braces"],["3D scan and outcome simulation","Aligner series custom-made for you","Check-ins every 6–8 weeks","Retainers and whitening to finish"],"Wear aligners 20–22 hours a day, remove for eating, and brush before putting them back in."],
["braces","Fixed Braces","Orthodontics",3900,"full course",60,10,4.8,695,"images/family-home.jpg","Modern low-profile brackets for teens and adults, including complex bite correction. Monthly adjustments, emergency wire care and retainers included.",["Complex crowding or bite issues","Teenagers still growing","Cases aligners cannot treat"],["Orthodontic records and planning","Brackets fitted in one visit","Monthly adjustment appointments","Removal, polish and retainers"],"Soft foods for a few days after each adjustment. Use the interdental brushes we provide after every meal."],
["retainer","Retainer & Night Guard","Orthodontics",250,"",30,2,4.8,540,"images/clinic-room.jpg","Custom retainers to hold your straightened smile, and slim night guards that protect teeth from grinding — scanned digitally for a precise, comfortable fit.",["Finished aligners or braces","Waking with jaw ache or headaches","Chipped edges from grinding"],["Digital scan of your teeth","Guard milled in our lab","Fitting and bite check"],"Rinse after use, store dry in its case, and bring it to check-ups so we can verify the fit."],
["implant","Dental Implant & Crown","Implants & Surgery",2400,"per tooth",90,3,4.9,823,"images/implant-model.jpg","A titanium implant that replaces the root of a missing tooth, topped with a natural porcelain crown. Eat, speak and smile with complete confidence again.",["One or more missing teeth","Loose denture you want to retire","A tooth that cannot be saved"],["3D scan and implant planning","Implant placed under local anaesthetic","Healing and integration (8–12 weeks)","Custom crown fitted and checked"],"Soft diet for the first week and prescribed rinses keep healing on track. Most patients return to work the next day."],
["wisdom-tooth","Wisdom Tooth Removal","Implants & Surgery",450,"per tooth",60,2,4.8,1104,"images/surgery-team.jpg","Gentle surgical removal of impacted or painful wisdom teeth, with sedation options, clear recovery guidance and a follow-up check included.",["Pain or swelling at the back of the jaw","Repeated gum infections","Wisdom tooth pushing other teeth"],["X-ray and nerve assessment","Removal with your chosen comfort option","Stitches if needed, recovery kit provided","Review appointment at one week"],"Rest for 24 hours, cold compresses for swelling, and soft cool foods for 3–4 days. No straws or smoking while healing."],
["gum-treatment","Gum Disease Treatment","Implants & Surgery",780,"full mouth",75,3,4.8,456,"images/two-dentists.jpg","Deep cleaning below the gumline, bacterial control and a maintenance programme that stops gum disease progressing — protecting the bone that holds your teeth.",["Bleeding, swollen or receding gums","Loose-feeling teeth","Persistent bad breath"],["Full gum charting and diagnosis","Deep cleaning in two sessions","Antibacterial therapy","Maintenance plan every 3 months"],"Gums tighten and bleeding reduces within weeks. Daily interdental cleaning is the single biggest factor in long-term success."],
["kids-checkup","Kids Check-Up & Clean","Kids",75,"",40,1,5.0,1348,"images/family-home.jpg","A friendly first-dental-home visit for children: gentle exam, clean, fluoride, brushing games and a bravery certificate. Parents welcome in the room throughout.",["First dental visit","Six-month routine check","Nervous young patients"],["Ride in the chair and meet the tools","Gentle exam and clean","Fluoride varnish","Brushing coaching and certificate"],"Keep the twice-daily two-minute brushing routine going — supervise until age seven."],
["kids-sealants","Kids Fluoride & Sealants","Kids",140,"",35,1,4.9,612,"images/consult-chair.jpg","Protective sealant coatings painted into the grooves of back teeth, plus fluoride treatment — reducing childhood decay by up to 80% where it starts most.",["New adult molars coming through","Deep grooves that trap food","Higher decay risk"],["Teeth cleaned and dried","Sealant painted and light-cured","Fluoride varnish applied","Bite checked together"],"Avoid hard sticky sweets for 24 hours. Sealants are checked and topped up free at routine visits."],
["emergency-pain","Emergency Pain Relief Visit","Emergency",99,"",45,1,4.9,2291,"images/toothache.jpg","Same-day assessment for toothache, swelling, broken teeth and lost fillings — with pain relief on the spot and a clear plan for definitive treatment.",["Severe or worsening toothache","Facial swelling","Broken tooth or lost filling/crown"],["Focused exam and X-ray","Immediate pain relief measures","Stabilising treatment where possible","Written plan and cost for next steps"],"Follow the aftercare sheet we give you and call us immediately if swelling spreads or fever develops."]
].map(function(a){return{id:a[0],name:a[1],cat:a[2],price:a[3],unit:a[4],mins:a[5],visits:a[6],rating:a[7],reviews:a[8],img:a[9],desc:a[10],suits:a[11],steps:a[12],aftercare:a[13]}});
function treatmentById(id){for(var i=0;i<TREATMENTS.length;i++)if(TREATMENTS[i].id===id)return TREATMENTS[i];return null}
var CATEGORIES=["General","Cosmetic","Orthodontics","Implants & Surgery","Kids","Emergency"];

/* ---------- Dentists ---------- */
var DENTISTS=[
{id:"amara",name:"Dr Amara Chen",role:"Principal Dentist",spec:"Cosmetic & Restorative",img:"images/dentist-1.jpg",years:16,rating:5.0,patients:9200,langs:"English · Mandarin",bio:"Amara founded BrightSmile in 2012 after a decade in restorative dentistry. Her veneer and smile-design work is known for looking like you on your best day — never like dentistry.",treats:["veneers","smile-makeover","crown","whitening"]},
{id:"sofia",name:"Dr Sofia Marino",role:"Orthodontist",spec:"Orthodontics",img:"images/dentist-2.jpg",years:13,rating:4.9,patients:7400,langs:"English · Italian · Spanish",bio:"Sofia has straightened over 2,000 smiles with aligners and fixed braces. She plans every case in 3D and shows you the expected result before you commit.",treats:["clear-aligners","braces","retainer"]},
{id:"james",name:"Dr James Okafor",role:"Implant Surgeon",spec:"Implants & Surgery",img:"images/dentist-3.jpg",years:15,rating:4.9,patients:6800,langs:"English · French",bio:"James places implants with guided-surgery precision and a famously calm chairside manner. He also leads our wisdom-tooth and sedation service.",treats:["implant","wisdom-tooth","gum-treatment"]},
{id:"liam",name:"Dr Liam Walker",role:"General Dentist",spec:"General Dentistry",img:"images/dentist-4.jpg",years:9,rating:4.8,patients:8100,langs:"English",bio:"Liam believes most dentistry should be prevention. His new-patient exams are thorough, unhurried and explained in language that actually makes sense.",treats:["new-patient-exam","composite-filling","root-canal","emergency-pain"]},
{id:"priya",name:"Dr Priya Nair",role:"Paediatric Dentist",spec:"Kids Dentistry",img:"images/dentist-5.jpg",years:11,rating:5.0,patients:5600,langs:"English · Hindi · Malayalam",bio:"Priya turns first dental visits into adventures. Her gentle, tell-show-do approach means children ask to come back — and parents finally relax.",treats:["kids-checkup","kids-sealants","hygiene-clean"]},
{id:"margaret",name:"Dr Margaret Ellis",role:"Periodontist",spec:"Gum Health",img:"images/dentist-6.jpg",years:22,rating:4.9,patients:4900,langs:"English · German",bio:"Margaret has spent two decades saving teeth others wanted to remove. Her gum-disease programme pairs deep therapy with coaching that actually sticks.",treats:["gum-treatment","implant","hygiene-clean"]},
{id:"yuki",name:"Dr Yuki Tanaka",role:"Endodontist",spec:"Root Canal Specialist",img:"images/dentist-7.jpg",years:12,rating:4.9,patients:4300,langs:"English · Japanese",bio:"Yuki performs microscope-guided root canal therapy that patients describe as 'easier than a filling'. Saving natural teeth is her whole philosophy.",treats:["root-canal","crown","emergency-pain"]},
{id:"nora",name:"Dr Nora Haddad",role:"Cosmetic Dentist",spec:"Cosmetic Dentistry",img:"images/dentist-consult.jpg",years:10,rating:4.9,patients:6200,langs:"English · Arabic",bio:"Nora specialises in bonding and whitening — the conservative art of big changes with minimal drilling. Her shade-matching eye is second to none.",treats:["bonding","whitening","veneers","smile-makeover"]}
];
function dentistById(id){for(var i=0;i<DENTISTS.length;i++)if(DENTISTS[i].id===id)return DENTISTS[i];return null}

/* ---------- Reviews, locations, plans, insurers, FAQ ---------- */
var REVIEW_POOL=[
["Hannah R.",5,"I had avoided dentists for six years out of fear. The team never judged, explained everything, and I genuinely did not feel a thing."],
["Marcus T.",5,"Booked in the morning, seen the same day, pain gone by lunch. The price quoted was the price I paid."],
["Elena V.",5,"My smile looks like mine, just better. Friends keep asking if I have been on holiday. Worth every cent."],
["David K.",4,"Thorough, honest and no upselling. They talked me out of treatment I did not need yet, which says everything."],
["Aisha M.",5,"My daughter asks when her next visit is. Dr Priya is magic with nervous kids."],
["Tom W.",5,"Aligners finished two months early. Every check-in was on time and the 3D preview matched the result exactly."],
["Grace L.",5,"The implant feels like my own tooth. I forgot which side it was on within a month."],
["Oliver P.",5,"Whitening before my wedding — eight shades brighter and zero sensitivity. The photos speak for themselves."]
];
var LOCATIONS=[
{name:"BrightSmile Riverside",addr:"128 Riverbend Avenue",img:"images/clinic-room.jpg",hours:"Mon–Fri 8:00–19:00 · Sat 9:00–17:00 · Sun closed",phone:"+1 (555) 014-8800"},
{name:"BrightSmile Northgate",addr:"42 Northgate Plaza, Suite 6",img:"images/bright-surgery.jpg",hours:"Mon–Fri 8:00–18:00 · Sat 9:00–15:00 · Sun closed",phone:"+1 (555) 014-8812"},
{name:"BrightSmile Harborview",addr:"9 Harborview Terrace",img:"images/consult-chair.jpg",hours:"Mon–Thu 8:30–18:30 · Fri 8:30–17:00 · Sat by appointment · Sun closed",phone:"+1 (555) 014-8825"}
];
var PLANS=[
{id:"essential",name:"Essential Care",price:19,tag:"",features:["2 hygiene cleans a year","1 full exam with X-rays","10% off all treatments","Emergency visit fee waived once a year","Free fluoride at every clean"]},
{id:"complete",name:"Complete Smile",price:39,tag:"Most popular",features:["2 hygiene cleans + 2 exams a year","20% off all treatments","Free whitening top-up yearly","Priority same-day emergency slots","Free retainer checks for life"]},
{id:"family",name:"Family Circle",price:69,tag:"Best for families",features:["Covers 2 adults + 2 children","Kids check-ups and sealants included","25% off all treatments","Free family whitening consultation","Saturday family appointments"]}
];
var INSURERS=[
["Aetna Dental",80,"Preventive care covered at 100%, major work at 50% after deductible."],
["Delta Dental",85,"In-network for all three BrightSmile locations."],
["Cigna Dental",75,"Annual maximum $1,500 per person on most plans."],
["MetLife Dental",80,"Orthodontics covered on selected employer plans."],
["Guardian Dental",70,"Implants covered at 50% on premium tiers."],
["UnitedHealthcare Dental",75,"No waiting period for preventive and basic care."],
["No insurance — self-pay",0,"Membership plans and 0% instalments usually beat insurance value."]
];
var FAQS=[
["How often should I visit the dentist?","For most adults, every six months for an exam and hygiene clean. If you have gum disease, a history of decay or ongoing treatment, we may recommend every three to four months. Your dentist will set your personal recall interval at your first visit."],
["Does teeth whitening damage enamel?","No. Professional whitening gel is pH-balanced and applied with gum protection, and decades of research show no enamel damage when used as directed. You may feel brief sensitivity, which our desensitising treatment minimises."],
["How long do clear aligners take?","Most cases finish in 6–14 months depending on complexity. At your consultation we 3D-scan your teeth and simulate the outcome, so you see the expected timeline before you start."],
["What should I do if a tooth is knocked out?","Hold the tooth by the crown (not the root), rinse briefly if dirty, and try to place it back in the socket. If that is not possible, store it in milk and call us immediately — re-implantation works best within 30–60 minutes."],
["Do you offer payment plans?","Yes. Treatments over $500 can be split into monthly instalments, including 0% options over 12 months for members. Use the estimator on our pricing page to see exact monthly figures."],
["Is root canal treatment painful?","Modern root canal therapy is performed under thorough local anaesthetic and most patients report it feels no different from a filling. It relieves the severe pain of an infected tooth rather than causing it."],
["At what age should my child first see a dentist?","By their first birthday, or when the first tooth appears. Early visits are short, playful and build a lifetime of calm dental habits."],
["How long do implants last?","With good home care and regular reviews, implants commonly last 25 years or more — often a lifetime. The crown on top may need renewal after 10–15 years of wear."],
["Can I book an emergency appointment today?","Yes — we hold same-day emergency slots at all three locations every day we are open. Book online choosing Emergency Pain Relief, or call us from 8:00 and we will fit you in."],
["What is included in the new patient exam?","A full examination, gum health screening, low-dose digital X-rays, smile photos and a written treatment plan with fixed prices. If you need a clean, we will usually do it the same visit."],
["Do you accept my insurance?","We work with all major insurers and bill them directly. Use the insurance checker on our contact page, or bring your card and we will verify your exact coverage before treatment."],
["What is your cancellation policy?","Life happens — reschedule or cancel free of charge up to 24 hours before your appointment, online from your dashboard or by phone. Late cancellations may incur a $40 fee."],
["Are veneers permanent?","Veneers are a long-term commitment: a thin layer of enamel is shaped to fit them, and they typically last 10–15 years before renewal. If you want a reversible option, ask about composite bonding."],
["How do I know if I need a filling replaced?","Old fillings that leak, crack or show decay underneath on X-ray should be replaced before the tooth breaks. At your exam we photograph and show you exactly what we see, so the decision is always yours."]
];

/* ---------- Accounts & state ---------- */
function users(){return store("users")||[]}
function currentUser(){var e=store("session");if(!e)return null;var u=users();for(var i=0;i<u.length;i++)if(u[i].email===e)return u[i];return null}
function saveUser(u){var all=users(),found=false;all=all.map(function(x){if(x.email===u.email){found=true;return u}return x});if(!found)all.push(u);store("users",all)}
function appointments(){return store("appointments")||[]}
function membership(){return store("membership")}
function planById(id){for(var i=0;i<PLANS.length;i++)if(PLANS[i].id===id)return PLANS[i];return null}
function memberDiscount(){var m=membership();if(!m)return 0;return m.planId==="family"?25:m.planId==="complete"?20:10}
function userReviews(){return store("reviews")||[]}

/* ---------- Header / footer ---------- */
function headerHTML(){
  var page=document.body.getAttribute("data-page")||"";
  var u=currentUser();
  var links=[["treatments.html","Treatments"],["dentists.html","Dentists"],["pricing.html","Pricing"],["smile.html","Smile Results"],["emergency.html","Emergency"],["about.html","About"],["contact.html","Contact"]];
  var nav=links.map(function(l){return '<a href="'+l[0]+'"'+(page===l[0]?' class="active"':'')+">"+l[1]+"</a>"}).join("");
  var auth=u?'<a class="btn teal small" href="dashboard.html">My BrightSmile</a>'
            :'<a href="login.html" style="font-weight:700;padding:8px 4px">Log in</a>';
  return '<div class="emergency-strip"><div class="wrap"><span>Tooth pain right now? Same-day emergency slots held every day.</span><span><a href="emergency.html">Emergency care</a> · <a href="tel:+15550148800">Call +1 (555) 014-8800</a></span></div></div>'
  +'<div class="wrap navbar"><a class="logo" href="index.html"><span class="mark">✦</span>Bright<em>Smile</em></a>'
  +'<nav class="main" id="mainNav">'+nav+'</nav>'
  +'<div class="head-actions"><a class="head-phone" href="tel:+15550148800">+1 (555) 014-8800</a>'
  +'<button class="icon-btn" id="themeBtn" aria-label="Toggle dark mode" title="Dark / light">◐</button>'+auth
  +'<a class="btn small" href="book.html">Book a visit</a>'
  +'<button class="icon-btn menu-btn" id="menuBtn" aria-label="Menu">☰</button></div></div>';
}
function footerHTML(){
  return '<div class="wrap"><div class="foot-grid">'
  +'<div><a class="logo" href="index.html"><span class="mark">✦</span>Bright<em>Smile</em></a>'
  +'<p class="small" style="max-width:300px">Calm, honest dentistry across three neighbourhood clinics. Clear prices, gentle hands and smiles that still look like you.</p>'
  +'<p class="small">128 Riverbend Avenue<br>hello@brightsmile.dental<br>+1 (555) 014-8800</p></div>'
  +'<div><h4>Care</h4><a href="treatments.html">All treatments</a><a href="book.html">Book a visit</a><a href="emergency.html">Emergency care</a><a href="pricing.html">Pricing &amp; membership</a><a href="smile.html">Smile results</a></div>'
  +'<div><h4>Clinic</h4><a href="about.html">About us</a><a href="dentists.html">Meet the dentists</a><a href="contact.html">Contact &amp; locations</a><a href="faq.html">FAQ</a><a href="policies.html">Policies</a></div>'
  +'<div><h4>The Bright Letter</h4><p class="small">One short email a month: seasonal smile tips, member offers and first access to Saturday slots. New subscribers save 10% on a first visit with code SMILE10.</p>'
  +'<form class="news-form" id="newsForm"><input type="email" id="newsEmail" placeholder="you@example.com" aria-label="Email for newsletter"><button class="btn small" type="submit">Join</button></form></div>'
  +'</div><div class="foot-bottom"><span>© 2027 BrightSmile Dental. Smile like you mean it.</span><span><a href="policies.html" style="display:inline">Privacy</a> · <a href="policies.html" style="display:inline">Terms</a> · <a href="faq.html" style="display:inline">Help</a></span></div></div>'
  +'<div class="mobile-bar"><a class="btn ghost" href="tel:+15550148800">Call clinic</a><a class="btn" href="book.html">Book a visit</a></div>';
}
function mountChrome(){
  var h=$("#siteHeader"),f=$("#siteFooter");
  if(h)h.innerHTML=headerHTML();
  if(f)f.innerHTML=footerHTML();
  var tb=$("#themeBtn");
  if(tb)tb.addEventListener("click",function(){var t=(store("theme")==="dark")?"light":"dark";store("theme",t);document.documentElement.setAttribute("data-theme",t);toast(t==="dark"?"Dark theme on":"Light theme on")});
  var mb=$("#menuBtn");
  if(mb)mb.addEventListener("click",function(){$("#mainNav").classList.toggle("open")});
  var nf=$("#newsForm");
  if(nf)nf.addEventListener("submit",function(e){e.preventDefault();var em=$("#newsEmail").value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast("Please enter a valid email address");return}
    var list=store("newsletter")||[];if(list.indexOf(em)<0)list.push(em);store("newsletter",list);
    nf.innerHTML='<p class="small" style="color:#fff">Welcome aboard — your SMILE10 code is ready to use at booking.</p>';toast("Subscribed to The Bright Letter")});
}

/* ---------- Shared cards ---------- */
function treatmentCard(t){
  return '<article class="card"><a href="treatment.html?id='+t.id+'"><img class="ph" src="'+t.img+'" alt="'+esc(t.name)+' at BrightSmile Dental"></a>'
  +'<div class="body"><span class="tag">'+esc(t.cat)+'</span><h3><a href="treatment.html?id='+t.id+'" style="color:inherit">'+esc(t.name)+'</a></h3>'
  +'<div class="meta-row"><span class="stars">'+stars(t.rating)+'</span><span>'+t.rating.toFixed(1)+' ('+t.reviews.toLocaleString()+' reviews)</span></div>'
  +'<div class="meta-row"><span>'+t.mins+' min</span><span>'+t.visits+(t.visits>1?' visits':' visit')+'</span></div>'
  +'<div class="foot"><span class="price">'+money(t.price)+(t.unit?' <span class="tiny muted">'+esc(t.unit)+'</span>':'')+'</span>'
  +'<a class="btn small" href="book.html?treatment='+t.id+'">Book</a></div></div></article>';
}
function dentistCard(d){
  return '<article class="card"><img class="ph" src="'+d.img+'" alt="Portrait of '+esc(d.name)+'">'
  +'<div class="body"><span class="tag">'+esc(d.spec)+'</span><h3>'+esc(d.name)+'</h3>'
  +'<p class="muted small" style="margin:0">'+esc(d.role)+' · '+d.years+' years · '+esc(d.langs)+'</p>'
  +'<div class="meta-row"><span class="stars">'+stars(d.rating)+'</span><span>'+d.rating.toFixed(1)+' · '+d.patients.toLocaleString()+' patients</span></div>'
  +'<div class="foot"><button class="btn ghost small" data-dentist="'+d.id+'">View profile</button>'
  +'<a class="btn small" href="book.html?dentist='+d.id+'">Book</a></div></div></article>';
}
function reviewCard(r,sub){
  return '<div class="quote"><span class="stars">'+stars(r[1])+'</span><p>“'+esc(r[2])+'”</p><b>'+esc(r[0])+'</b>'+(sub?' <span class="muted small">· '+esc(sub)+'</span>':'')+'</div>';
}
function validField(input,test,msg){
  var field=input.closest(".field");
  var ok=test(input.value.trim());
  if(field){field.classList.toggle("invalid",!ok);var e=field.querySelector(".err");if(e&&msg)e.textContent=msg}
  return ok;
}
var emailOk=function(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)};

/* ---------- Home ---------- */
function initHome(){
  var feat=["whitening","clear-aligners","implant","new-patient-exam"];
  var g=$("#featuredGrid");if(g)g.innerHTML=feat.map(function(id){return treatmentCard(treatmentById(id))}).join("");
  var dg=$("#homeDentists");if(dg)dg.innerHTML=DENTISTS.slice(0,4).map(dentistCard).join("");
  bindDentistButtons();
  var rg=$("#homeReviews");if(rg)rg.innerHTML=[REVIEW_POOL[0],REVIEW_POOL[2],REVIEW_POOL[5]].map(function(r){return reviewCard(r)}).join("");
  var loc=$("#homeLocations");if(loc)loc.innerHTML=LOCATIONS.map(function(l){
    return '<article class="card loc-card"><img src="'+l.img+'" alt="'+esc(l.name)+' clinic"><div class="body"><h3>'+esc(l.name)+'</h3>'
    +'<p class="muted small" style="margin:0">'+esc(l.addr)+'<br>'+esc(l.hours)+'</p>'
    +'<div class="foot"><a href="tel:'+l.phone.replace(/[^+\d]/g,"")+'">'+esc(l.phone)+'</a><a class="btn small ghost" href="contact.html">Directions &amp; hours</a></div></div></article>'}).join("");
}

/* ---------- Treatments list ---------- */
function initTreatments(){
  var q=qs("q")||"",cat=qs("cat")||"All",sort="featured";
  var search=$("#treatSearch"),sortSel=$("#treatSort"),chips=$("#catChips"),grid=$("#treatGrid"),count=$("#treatCount");
  if(search)search.value=q;
  function renderChips(){
    chips.innerHTML=["All"].concat(CATEGORIES).map(function(c){
      return '<button class="chip'+(c===cat?" on":"")+'" data-cat="'+esc(c)+'">'+esc(c)+'</button>'}).join("");
    $$(".chip",chips).forEach(function(b){b.addEventListener("click",function(){cat=b.getAttribute("data-cat");renderChips();render()})});
  }
  function render(){
    var list=TREATMENTS.filter(function(t){
      return (cat==="All"||t.cat===cat)&&(!q||(t.name+" "+t.cat+" "+t.desc).toLowerCase().indexOf(q.toLowerCase())>=0)});
    if(sort==="price-asc")list=list.slice().sort(function(a,b){return a.price-b.price});
    if(sort==="price-desc")list=list.slice().sort(function(a,b){return b.price-a.price});
    if(sort==="rating")list=list.slice().sort(function(a,b){return b.rating-a.rating||b.reviews-a.reviews});
    if(sort==="duration")list=list.slice().sort(function(a,b){return a.mins-b.mins});
    count.textContent=list.length+" treatment"+(list.length===1?"":"s")+(cat!=="All"?" in "+cat:"")+(q?' matching "'+q+'"':"");
    grid.innerHTML=list.length?list.map(treatmentCard).join("")
      :'<div class="empty" style="grid-column:1/-1"><h3>No treatments match that search</h3><p>Try a shorter word, or call us — if it involves teeth, we almost certainly treat it.</p><a class="btn teal" href="contact.html">Ask the clinic</a></div>';
  }
  if(search)search.addEventListener("input",function(){q=search.value.trim();render()});
  if(sortSel)sortSel.addEventListener("change",function(){sort=sortSel.value;render()});
  renderChips();render();
}

/* ---------- Treatment detail ---------- */
function initTreatment(){
  var t=treatmentById(qs("id"))||TREATMENTS[0];
  document.title=t.name+" — BrightSmile Dental";
  var host=$("#treatmentDetail");if(!host)return;
  var dentists=DENTISTS.filter(function(d){return d.treats.indexOf(t.id)>=0});
  if(!dentists.length)dentists=DENTISTS.slice(0,3);
  var pool=REVIEW_POOL.slice(TREATMENTS.indexOf(t)%4).concat(REVIEW_POOL).slice(0,3);
  var mine=userReviews().filter(function(r){return r.treatmentId===t.id});
  host.innerHTML=
  '<div class="split"><div><p class="eyebrow">'+esc(t.cat)+'</p><h1>'+esc(t.name)+'</h1>'
  +'<div class="meta-row" style="margin-bottom:12px"><span class="stars">'+stars(t.rating)+'</span><span>'+t.rating.toFixed(1)+' · '+t.reviews.toLocaleString()+' patient reviews</span><span>'+t.mins+' minutes</span><span>'+t.visits+(t.visits>1?' visits':' visit')+'</span></div>'
  +'<p class="lede" style="font-size:1.08rem;color:var(--muted)">'+esc(t.desc)+'</p>'
  +'<p><span class="price" style="font-size:1.6rem">'+money(t.price)+'</span>'+(t.unit?' <span class="muted">'+esc(t.unit)+'</span>':'')
  +(memberDiscount()?' <span class="tag">Members pay '+money(t.price*(100-memberDiscount())/100)+'</span>':'')+'</p>'
  +'<p><a class="btn" href="book.html?treatment='+t.id+'">Book this treatment</a> <a class="btn ghost" href="pricing.html?estimate='+t.id+'">Estimate my cost</a></p>'
  +'<p class="small muted">First visit? Code <b>SMILE10</b> saves 10% at booking. 0% monthly instalments available on treatments over $500.</p></div>'
  +'<img src="'+t.img+'" alt="'+esc(t.name)+' at BrightSmile Dental"></div>'
  +'<div class="grid-3" style="margin-top:44px">'
  +'<div class="panel" style="margin:0"><h3>Who it suits</h3><ul class="check-list">'+t.suits.map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ul></div>'
  +'<div class="panel" style="margin:0"><h3>What happens</h3><ol style="padding-left:20px;margin:8px 0">'+t.steps.map(function(s){return '<li style="padding:4px 0">'+esc(s)+'</li>'}).join("")+'</ol></div>'
  +'<div class="panel" style="margin:0"><h3>Aftercare</h3><p class="muted">'+esc(t.aftercare)+'</p><p class="small">Questions afterwards? Call <a href="tel:+15550148800">+1 (555) 014-8800</a> — a dentist, not a call centre, answers.</p></div>'
  +'</div>'
  +'<div class="sec-head" style="margin-top:48px"><div><p class="eyebrow">Your clinicians</p><h2>Dentists for '+esc(t.name)+'</h2></div><a class="btn ghost" href="dentists.html">All dentists</a></div>'
  +'<div class="grid">'+dentists.map(dentistCard).join("")+'</div>'
  +'<div class="sec-head" style="margin-top:48px"><div><p class="eyebrow">Patient reviews</p><h2>What patients say</h2></div></div>'
  +'<div class="grid-3" id="treatReviews">'+mine.map(function(r){return reviewCard([r.name,r.rating,r.text],t.name)}).join("")+pool.map(function(r){return reviewCard(r,t.name)}).join("")+'</div>'
  +'<div class="form-card" style="margin-top:26px;max-width:640px"><h3>Share your experience</h3>'
  +'<form id="reviewForm"><div class="grid-2"><div class="field"><label for="revName">Your name</label><input id="revName" placeholder="e.g. Jordan M."><p class="err">Please add your name.</p></div>'
  +'<div class="field"><label for="revRating">Rating</label><select id="revRating"><option value="5">★★★★★ Excellent</option><option value="4">★★★★ Very good</option><option value="3">★★★ Good</option><option value="2">★★ Fair</option><option value="1">★ Poor</option></select></div></div>'
  +'<div class="field"><label for="revText">Your review</label><textarea id="revText" rows="3" placeholder="How was your visit?"></textarea><p class="err">Please write a few words (at least 10 characters).</p></div>'
  +'<button class="btn teal" type="submit">Publish review</button></form></div>';
  bindDentistButtons();
  $("#reviewForm").addEventListener("submit",function(e){
    e.preventDefault();
    var ok1=validField($("#revName"),function(v){return v.length>=2});
    var ok2=validField($("#revText"),function(v){return v.length>=10});
    if(!ok1||!ok2)return;
    var r={treatmentId:t.id,name:$("#revName").value.trim(),rating:+$("#revRating").value,text:$("#revText").value.trim(),date:isoOf(new Date())};
    var all=userReviews();all.unshift(r);store("reviews",all);
    $("#treatReviews").insertAdjacentHTML("afterbegin",reviewCard([r.name,r.rating,r.text],t.name));
    e.target.reset();toast("Thank you — your review is live");
  });
  var rel=TREATMENTS.filter(function(x){return x.cat===t.cat&&x.id!==t.id}).slice(0,4);
  var rh=$("#relatedGrid");if(rh)rh.innerHTML=rel.map(treatmentCard).join("");
}

/* ---------- Dentists ---------- */
function dentistModal(d){
  var bg=$("#dentistModal");
  if(!bg){bg=document.createElement("div");bg.id="dentistModal";bg.className="modal-bg";document.body.appendChild(bg);
    bg.addEventListener("click",function(e){if(e.target===bg)bg.classList.remove("show")})}
  bg.innerHTML='<div class="modal"><button class="icon-btn x" aria-label="Close">✕</button>'
  +'<div class="split" style="gap:24px"><img src="'+d.img+'" alt="Portrait of '+esc(d.name)+'" style="min-height:260px">'
  +'<div><span class="tag">'+esc(d.spec)+'</span><h2 style="margin-top:10px">'+esc(d.name)+'</h2>'
  +'<p class="muted" style="margin:0">'+esc(d.role)+' · '+d.years+' years experience<br>Speaks '+esc(d.langs)+'</p>'
  +'<p><span class="stars">'+stars(d.rating)+'</span> '+d.rating.toFixed(1)+' · '+d.patients.toLocaleString()+' patients cared for</p>'
  +'<p class="muted">'+esc(d.bio)+'</p></div></div>'
  +'<h3 style="margin-top:22px">Treatments with '+esc(d.name.split(" ")[1])+'</h3>'
  +'<div class="chips">'+d.treats.map(function(id){var t=treatmentById(id);return '<a class="chip" href="treatment.html?id='+id+'">'+esc(t.name)+' · '+money(t.price)+'</a>'}).join("")+'</div>'
  +'<p><a class="btn" href="book.html?dentist='+d.id+'">Book with '+esc(d.name)+'</a></p></div>';
  bg.classList.add("show");
  $(".x",bg).addEventListener("click",function(){bg.classList.remove("show")});
}
function bindDentistButtons(){
  $$("[data-dentist]").forEach(function(b){b.addEventListener("click",function(){dentistModal(dentistById(b.getAttribute("data-dentist")))})});
}
function initDentists(){
  var specs=["All specialties"];DENTISTS.forEach(function(d){if(specs.indexOf(d.spec)<0)specs.push(d.spec)});
  var sel=$("#specFilter"),grid=$("#dentistGrid");
  sel.innerHTML=specs.map(function(s){return '<option>'+esc(s)+'</option>'}).join("");
  function render(){
    var v=sel.value;
    var list=DENTISTS.filter(function(d){return v==="All specialties"||d.spec===v});
    grid.innerHTML=list.map(dentistCard).join("");
    bindDentistButtons();
  }
  sel.addEventListener("change",render);render();
}

/* ---------- Booking ---------- */
var SLOT_TIMES=["08:00","08:45","09:30","10:15","11:00","11:45","13:00","13:45","14:30","15:15","16:00","16:45","17:30","18:15"];
function slotBooked(dateIso,time,dentistId){
  var seed=0,s=dateIso+time+(dentistId||"any");
  for(var i=0;i<s.length;i++)seed=(seed*31+s.charCodeAt(i))>>>0;
  if(seed%10<3)return true;
  return appointments().some(function(a){return a.status==="confirmed"&&a.date===dateIso&&a.time===time&&(dentistId==="any"||a.dentistId===dentistId||a.dentistId==="any")});
}
function nextDays(n){
  var out=[],d=new Date();d.setHours(12,0,0,0);
  while(out.length<n){d.setDate(d.getDate()+1);if(d.getDay()!==0)out.push(isoOf(d))}
  return out;
}
function initBook(){
  var host=$("#bookFlow");if(!host)return;
  var u=currentUser();
  var state={step:1,treatmentId:qs("treatment")||"",dentistId:qs("dentist")||"any",date:"",time:"",
    name:u?u.name:"",email:u?u.email:"",phone:u?(u.phone||""):"",notes:"",promo:"",promoApplied:false,location:LOCATIONS[0].name};
  if(state.dentistId!=="any"&&!dentistById(state.dentistId))state.dentistId="any";
  if(state.treatmentId&&!treatmentById(state.treatmentId))state.treatmentId="";
  var STEP_NAMES=["Treatment","Dentist","Date & time","Your details","Confirmed"];
  function totals(){
    var t=treatmentById(state.treatmentId);if(!t)return null;
    var base=t.price,member=Math.round(base*memberDiscount())/100;
    var promo=state.promoApplied?Math.round((base-member)*0.10*100)/100:0;
    return{base:base,member:member,promo:promo,due:Math.round((base-member-promo)*100)/100};
  }
  function summaryHTML(){
    var t=treatmentById(state.treatmentId);if(!t)return "";
    var d=state.dentistId==="any"?null:dentistById(state.dentistId);
    var tot=totals();
    return '<div class="summary-box"><h3 style="margin-top:0">Your visit</h3>'
    +'<div class="row"><span>'+esc(t.name)+'</span><b>'+money2(tot.base)+'</b></div>'
    +(d?'<div class="row"><span>Dentist</span><span>'+esc(d.name)+'</span></div>':'<div class="row"><span>Dentist</span><span>First available</span></div>')
    +(state.date?'<div class="row"><span>When</span><span>'+fmtDate(state.date)+(state.time?" · "+state.time:"")+'</span></div>':"")
    +'<div class="row"><span>Location</span><span>'+esc(state.location.replace("BrightSmile ",""))+'</span></div>'
    +(tot.member?'<div class="row"><span>Membership saving ('+memberDiscount()+'%)</span><span>−'+money2(tot.member)+'</span></div>':"")
    +(tot.promo?'<div class="row"><span>SMILE10 first-visit saving</span><span>−'+money2(tot.promo)+'</span></div>':"")
    +'<div class="row total"><span>Due at visit</span><span>'+money2(tot.due)+'</span></div>'
    +'<p class="small muted">Nothing to pay today. Free rescheduling up to 24 hours before.</p></div>';
  }
  function render(){
    var steps='<div class="book-steps">'+STEP_NAMES.map(function(n,i){
      var cls=state.step===i+1?"on":(state.step>i+1?"done":"");
      return '<span class="'+cls+'">'+(i+1)+'. '+n+'</span>'}).join("")+'</div>';
    var body="";
    if(state.step===1){
      body='<h2>What brings you in?</h2><div class="field"><label for="bookSearch">Search treatments</label><input id="bookSearch" placeholder="Try whitening, implant, kids…"></div>'
      +'<div class="pick-grid" id="bookTreatments"></div>';
    }else if(state.step===2){
      body='<h2>Choose your dentist</h2><div class="pick-grid">'
      +'<button class="pick'+(state.dentistId==="any"?" on":"")+'" data-dentist-pick="any"><h3>First available</h3><p class="muted small">The earliest appointment with any of our dentists — usually the fastest route out of pain.</p><span class="tag coral">Fastest</span></button>'
      +DENTISTS.map(function(d){return '<button class="pick'+(state.dentistId===d.id?" on":"")+'" data-dentist-pick="'+d.id+'"><img src="'+d.img+'" alt="Portrait of '+esc(d.name)+'"><h3>'+esc(d.name)+'</h3><p class="muted small" style="margin:0">'+esc(d.spec)+' · '+d.years+' yrs</p><span class="stars">'+stars(d.rating)+'</span> <span class="small">'+d.rating.toFixed(1)+'</span></button>'}).join("")
      +'</div>';
    }else if(state.step===3){
      var days=nextDays(14);
      body='<h2>Pick a day</h2><p class="muted small">Clinics are closed on Sundays. Showing the next 14 open days.</p><div class="date-grid">'
      +days.map(function(iso){var d=new Date(iso+"T12:00:00");
        return '<button class="slot'+(state.date===iso?" on":"")+'" data-date="'+iso+'">'+DAYS[d.getDay()].slice(0,3)+'<br><b>'+d.getDate()+' '+MONTHS[d.getMonth()]+'</b></button>'}).join("")
      +'</div><div id="slotArea"></div>';
    }else if(state.step===4){
      body='<h2>Your details</h2><form id="bookDetails" novalidate>'
      +'<div class="grid-2"><div class="field"><label for="bkName">Full name</label><input id="bkName" value="'+esc(state.name)+'" placeholder="e.g. Jordan Mitchell"><p class="err">Please enter your full name.</p></div>'
      +'<div class="field"><label for="bkPhone">Mobile number</label><input id="bkPhone" value="'+esc(state.phone)+'" placeholder="+1 555 000 1234"><p class="err">Please enter a valid phone number (at least 7 digits).</p></div></div>'
      +'<div class="grid-2"><div class="field"><label for="bkEmail">Email for confirmation</label><input id="bkEmail" type="email" value="'+esc(state.email)+'" placeholder="you@example.com"><p class="err">Please enter a valid email address.</p></div>'
      +'<div class="field"><label for="bkLocation">Clinic location</label><select id="bkLocation">'+LOCATIONS.map(function(l){return '<option'+(state.location===l.name?" selected":"")+'>'+esc(l.name)+'</option>'}).join("")+'</select></div></div>'
      +'<div class="field"><label for="bkNotes">Anything we should know? (optional)</label><textarea id="bkNotes" rows="3" placeholder="Anxiety, allergies, medical conditions, access needs…">'+esc(state.notes)+'</textarea></div>'
      +'<div class="field"><label for="bkPromo">Promo code</label><div style="display:flex;gap:8px"><input id="bkPromo" value="'+esc(state.promo)+'" placeholder="SMILE10" style="flex:1"><button class="btn ghost" type="button" id="promoBtn">Apply</button></div><p class="small muted" id="promoMsg">'+(state.promoApplied?"SMILE10 applied — 10% off your first visit.":"New patients: SMILE10 saves 10%.")+'</p></div>'
      +'<label class="checkline"><input type="checkbox" id="bkConsent"> <span>I agree to be contacted about this appointment and accept the <a href="policies.html">cancellation policy</a>.</span></label>'
      +'<p class="err" id="consentErr" style="color:var(--bad);display:none">Please tick the box so we can confirm your visit.</p>'
      +'</form>';
    }else if(state.step===5){
      var t=treatmentById(state.treatmentId),d=state.dentistId==="any"?null:dentistById(state.dentistId),tot=totals();
      body='<div style="text-align:center"><div class="success-badge">✓</div><h2>You are booked in, '+esc(state.name.split(" ")[0])+'.</h2>'
      +'<p class="muted">Booking reference <b>'+esc(state.ref)+'</b>. A confirmation is on its way to '+esc(state.email)+'.</p></div>'
      +'<div class="summary-box" style="max-width:520px;margin:20px auto"><div class="row"><span>Treatment</span><b>'+esc(t.name)+'</b></div>'
      +'<div class="row"><span>Dentist</span><span>'+(d?esc(d.name):"First available")+'</span></div>'
      +'<div class="row"><span>When</span><span>'+fmtDate(state.date)+' · '+state.time+'</span></div>'
      +'<div class="row"><span>Where</span><span>'+esc(state.location)+'</span></div>'
      +'<div class="row total"><span>Due at visit</span><span>'+money2(tot.due)+'</span></div></div>'
      +'<p style="text-align:center"><a class="btn" href="dashboard.html">View in my dashboard</a> <a class="btn ghost" href="treatments.html">Browse treatments</a></p>'
      +'<p class="small muted" style="text-align:center">Please arrive 10 minutes early. Need to change anything? Reschedule free up to 24 hours before from your dashboard.</p>';
    }
    var nav="";
    if(state.step<5){
      nav='<div style="display:flex;justify-content:space-between;gap:12px;margin-top:26px">'
      +(state.step>1?'<button class="btn ghost" id="bookBack">Back</button>':'<span></span>')
      +'<button class="btn" id="bookNext">'+(state.step===4?"Confirm booking":"Continue")+'</button></div>';
    }
    host.innerHTML=steps+'<div class="dash-grid"><div class="form-card">'+body+nav+'</div><div id="bookSummary">'+summaryHTML()+'</div></div>';
    bindStep();
  }
  function refreshSummary(){var s=$("#bookSummary");if(s)s.innerHTML=summaryHTML()}
  function renderSlots(){
    var area=$("#slotArea");if(!area||!state.date)return;
    area.innerHTML='<h3 style="margin-top:26px">Available times — '+fmtDate(state.date)+'</h3><div class="slot-grid">'
    +SLOT_TIMES.map(function(time){var booked=slotBooked(state.date,time,state.dentistId);
      return '<button class="slot'+(state.time===time?" on":"")+'" data-time="'+time+'"'+(booked?" disabled":"")+'>'+time+(booked?'<br><span class="tiny">Booked</span>':"")+'</button>'}).join("")
    +'</div><p class="small muted">Greyed times are already taken. Running late on the day? Call us and we will do our best.</p>';
    $$("[data-time]",area).forEach(function(b){b.addEventListener("click",function(){state.time=b.getAttribute("data-time");renderSlots();refreshSummary()})});
  }
  function bindStep(){
    if(state.step===1){
      var grid=$("#bookTreatments"),search=$("#bookSearch");
      function renderTreats(){
        var q=search.value.trim().toLowerCase();
        var list=TREATMENTS.filter(function(t){return !q||(t.name+" "+t.cat).toLowerCase().indexOf(q)>=0});
        grid.innerHTML=list.length?list.map(function(t){
          return '<button class="pick'+(state.treatmentId===t.id?" on":"")+'" data-treatment-pick="'+t.id+'"><img src="'+t.img+'" alt=""><span class="tag">'+esc(t.cat)+'</span><h3>'+esc(t.name)+'</h3><p class="muted small" style="margin:0">'+t.mins+' min · '+t.visits+(t.visits>1?' visits':' visit')+'</p><span class="price">'+money(t.price)+'</span>'+(t.unit?' <span class="tiny muted">'+esc(t.unit)+'</span>':'')+'</button>'}).join("")
          :'<div class="empty" style="grid-column:1/-1">No treatment matches that search — try “clean”, “pain” or “kids”.</div>';
        $$("[data-treatment-pick]",grid).forEach(function(b){b.addEventListener("click",function(){state.treatmentId=b.getAttribute("data-treatment-pick");renderTreats();refreshSummary()})});
      }
      search.addEventListener("input",renderTreats);renderTreats();
    }
    if(state.step===2){
      $$("[data-dentist-pick]").forEach(function(b){b.addEventListener("click",function(){state.dentistId=b.getAttribute("data-dentist-pick");state.time="";render()})});
    }
    if(state.step===3){
      $$("[data-date]").forEach(function(b){b.addEventListener("click",function(){state.date=b.getAttribute("data-date");state.time="";render();renderSlots()})});
      renderSlots();
    }
    if(state.step===4){
      $("#promoBtn").addEventListener("click",function(){
        var code=$("#bkPromo").value.trim().toUpperCase();state.promo=code;
        if(code==="SMILE10"){state.promoApplied=true;$("#promoMsg").textContent="SMILE10 applied — 10% off your first visit.";toast("Promo applied: 10% off")}
        else{state.promoApplied=false;$("#promoMsg").textContent=code?"That code is not recognised. New patients can use SMILE10.":"Enter a code, or continue without one."}
        refreshSummary();
      });
      $("#bkLocation").addEventListener("change",function(){state.location=this.value;refreshSummary()});
    }
    var back=$("#bookBack");if(back)back.addEventListener("click",function(){state.step--;render()});
    var next=$("#bookNext");
    if(next)next.addEventListener("click",function(){
      if(state.step===1&&!state.treatmentId){toast("Please choose a treatment to continue");return}
      if(state.step===3&&(!state.date||!state.time)){toast("Please pick a day and a time");return}
      if(state.step===4){
        state.name=$("#bkName").value.trim();state.phone=$("#bkPhone").value.trim();
        state.email=$("#bkEmail").value.trim();state.notes=$("#bkNotes").value.trim();
        state.location=$("#bkLocation").value;
        var ok=true;
        ok=validField($("#bkName"),function(v){return v.length>=3})&&ok;
        ok=validField($("#bkPhone"),function(v){return v.replace(/\D/g,"").length>=7})&&ok;
        ok=validField($("#bkEmail"),emailOk)&&ok;
        var consent=$("#bkConsent").checked;
        $("#consentErr").style.display=consent?"none":"block";
        if(!ok||!consent){toast("Please check the highlighted fields");return}
        var tot=totals();
        state.ref=uid("BS");
        var all=appointments();
        all.unshift({ref:state.ref,treatmentId:state.treatmentId,dentistId:state.dentistId,date:state.date,time:state.time,
          name:state.name,email:state.email,phone:state.phone,notes:state.notes,location:state.location,
          price:tot.due,promo:state.promoApplied?"SMILE10":"",status:"confirmed",bookedOn:isoOf(new Date())});
        store("appointments",all);
        state.step=5;render();window.scrollTo({top:0,behavior:"smooth"});return;
      }
      state.step++;render();window.scrollTo({top:0,behavior:"smooth"});
    });
  }
  render();
}

/* ---------- Pricing, estimator, membership ---------- */
function initPricing(){
  var tbody=$("#priceRows");
  if(tbody)tbody.innerHTML=TREATMENTS.map(function(t){
    return '<tr><td><a href="treatment.html?id='+t.id+'"><b>'+esc(t.name)+'</b></a></td><td>'+esc(t.cat)+'</td>'
    +'<td>'+t.mins+' min · '+t.visits+(t.visits>1?' visits':' visit')+'</td>'
    +'<td class="price">'+money(t.price)+(t.unit?' <span class="tiny muted">'+esc(t.unit)+'</span>':'')+'</td>'
    +'<td><a class="btn small ghost" href="book.html?treatment='+t.id+'">Book</a></td></tr>'}).join("");
  var sel=$("#estTreatment");
  if(sel){
    sel.innerHTML=TREATMENTS.map(function(t){return '<option value="'+t.id+'">'+esc(t.name)+' — '+money(t.price)+'</option>'}).join("");
    var pre=qs("estimate");if(pre&&treatmentById(pre))sel.value=pre;
    function calc(){
      var t=treatmentById(sel.value);
      var qty=Math.max(1,Math.min(10,+$("#estQty").value||1));
      var sedation=$("#estSedation").checked?180:0;
      var premium=$("#estPremium").checked?Math.round(t.price*qty*0.15):0;
      var subtotal=t.price*qty+sedation+premium;
      var disc=Math.round(subtotal*memberDiscount())/100;
      var total=subtotal-disc;
      var months=+$("#estMonths").value;
      $("#estOut").innerHTML=
        '<div class="row"><span>'+esc(t.name)+(qty>1?' × '+qty:'')+'</span><span>'+money2(t.price*qty)+'</span></div>'
        +(sedation?'<div class="row"><span>Sedation (relaxed dentistry)</span><span>'+money2(sedation)+'</span></div>':"")
        +(premium?'<div class="row"><span>Premium material upgrade</span><span>'+money2(premium)+'</span></div>':"")
        +(disc?'<div class="row"><span>Membership saving ('+memberDiscount()+'%)</span><span>−'+money2(disc)+'</span></div>':"")
        +'<div class="row total"><span>Estimated total</span><span>'+money2(total)+'</span></div>'
        +'<div class="row"><span>Or '+months+' monthly payments</span><b>'+money2(total/months)+' / month</b></div>'
        +'<p class="small muted">0% interest for members on plans up to 12 months. Final price is confirmed in writing after your examination — it never changes mid-treatment.</p>'
        +'<a class="btn" href="book.html?treatment='+t.id+'">Book '+esc(t.name)+'</a>';
    }
    ["estTreatment","estQty","estSedation","estPremium","estMonths"].forEach(function(id){
      document.getElementById(id).addEventListener("change",calc);
      document.getElementById(id).addEventListener("input",calc);
    });
    calc();
  }
  var plansHost=$("#planGrid");
  if(plansHost){
    function renderPlans(){
      var m=membership();
      plansHost.innerHTML=PLANS.map(function(p){
        var active=m&&m.planId===p.id;
        return '<article class="card plan'+(p.tag==="Most popular"?" pop":"")+'"><div class="body">'
        +(p.tag?'<span class="tag coral pop-tag">'+esc(p.tag)+'</span>':"")
        +'<h3>'+esc(p.name)+'</h3><p><span class="amount">'+money(p.price)+'</span> <span class="muted">/ month</span></p>'
        +'<ul class="check-list">'+p.features.map(function(f){return '<li>'+esc(f)+'</li>'}).join("")+'</ul>'
        +'<div class="foot">'+(active?'<span class="tag">Your current plan</span><button class="btn danger small" data-cancel-plan>Cancel plan</button>'
          :'<button class="btn'+(p.tag==="Most popular"?"":" teal")+'" data-join-plan="'+p.id+'">Join '+esc(p.name)+'</button>')+'</div>'
        +'</div></article>'}).join("");
      $$("[data-join-plan]",plansHost).forEach(function(b){b.addEventListener("click",function(){
        var p=planById(b.getAttribute("data-join-plan"));
        store("membership",{planId:p.id,joinedOn:isoOf(new Date()),renews:"monthly"});
        toast("Welcome to "+p.name+" — your member prices now apply everywhere");
        renderPlans();initPricingEstimatorOnly();
      })});
      var cancel=$("[data-cancel-plan]",plansHost);
      if(cancel)cancel.addEventListener("click",function(){store("membership",null);toast("Membership cancelled — member prices removed");renderPlans();initPricingEstimatorOnly()});
    }
    renderPlans();
  }
}
function initPricingEstimatorOnly(){var s=$("#estTreatment");if(s)s.dispatchEvent(new Event("change"))}

/* ---------- Smile results, shade guide, quiz ---------- */
function initSmile(){
  var gallery=$("#smileGallery");
  if(gallery){
    var cases=[
      ["images/smile-1.jpg","Veneers · 6 teeth","Amara, 34","Chipped, uneven front teeth rebuilt with porcelain veneers over two weeks."],
      ["images/smile-2.jpg","Whitening · 1 visit","Jordan, 28","Eight shades brighter in a single 90-minute appointment before her wedding."],
      ["images/smile-3.jpg","Clear aligners · 9 months","Daniel, 41","Crowded lower teeth straightened discreetly, retainers and whitening included."],
      ["images/smile-4.jpg","Smile makeover · 4 visits","Marcus, 37","Bonding, whitening and gum contouring planned together for a natural result."],
      ["images/smile-5.jpg","Bonding · 1 visit","Sofia, 26","A chipped front tooth and small gap repaired in one visit, no drilling."],
      ["images/shade-guide.jpg","Shade matching","In our lab","Every crown and veneer is shade-matched with you in natural daylight."]
    ];
    gallery.innerHTML=cases.map(function(c){
      return '<article class="card ba-card"><img src="'+c[0]+'" alt="Smile result: '+esc(c[1])+'"><div class="ba-labels"><span>'+esc(c[1])+'</span></div>'
      +'<div class="body"><h3>'+esc(c[2])+'</h3><p class="muted small" style="margin:0">'+esc(c[3])+'</p></div></article>'}).join("");
  }
  var shadeHost=$("#shadeGuide");
  if(shadeHost){
    var shades=[["B1","#fffdf4"],["A1","#fdf6e3"],["A2","#f7ead0"],["A3","#efdcba"],["A3.5","#e6cda1"],["A4","#dabb8a"],["C2","#e8dcc4"],["C3","#d9c8a6"],["D3","#e2d2b2"]];
    var current=store("shade")||"A2",goal=store("shadeGoal")||"A1";
    function renderShades(){
      shadeHost.innerHTML='<p class="small muted">Tap your current shade, then the shade you would love. Most patients whiten 4–8 steps.</p>'
      +'<div class="shade-row">'+shades.map(function(s){
        var mark=s[0]===current?"You":(s[0]===goal?"Goal":"");
        return '<button class="shade'+((s[0]===current||s[0]===goal)?" on":"")+'" data-shade="'+s[0]+'" style="background:'+s[1]+'">'+s[0]+(mark?'<br>'+mark:"")+'</button>'}).join("")+'</div>'
      +'<p id="shadeMsg" style="margin-top:14px"></p>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost small" id="shadeModeCurrent">Set my current shade</button><button class="btn ghost small" id="shadeModeGoal">Set my goal shade</button><a class="btn small" href="book.html?treatment=whitening">Book whitening — $349</a></div>';
      var mode="current";
      function msg(){
        var ci=shades.findIndex(function(s){return s[0]===current}),gi=shades.findIndex(function(s){return s[0]===goal});
        var diff=ci-gi;
        $("#shadeMsg").innerHTML=diff>0?"From <b>"+current+"</b> to <b>"+goal+"</b> is about <b>"+diff+" shade step"+(diff>1?"s":"")+"</b> — well within one professional whitening visit for most patients."
          :diff===0?"You are already at your goal shade — a hygiene polish will keep it bright."
          :"Your goal is deeper than your current shade. Whitening only lightens; for a richer tone, talk to us about veneers or bonding.";
      }
      msg();
      $("#shadeModeCurrent").addEventListener("click",function(){mode="current";toast("Now tap your current shade")});
      $("#shadeModeGoal").addEventListener("click",function(){mode="goal";toast("Now tap your goal shade")});
      $$("[data-shade]",shadeHost).forEach(function(b){b.addEventListener("click",function(){
        if(mode==="current"){current=b.getAttribute("data-shade");store("shade",current)}
        else{goal=b.getAttribute("data-shade");store("shadeGoal",goal)}
        renderShades();
      })});
    }
    renderShades();
  }
  var quizHost=$("#smileQuiz");
  if(quizHost){
    var QUESTIONS=[
      ["What bothers you most about your smile?",[["Colour — my teeth look dull or stained","whitening"],["Shape — chips, gaps or uneven edges","bonding"],["Alignment — crooked or crowded teeth","clear-aligners"],["A missing or broken tooth","implant"]]],
      ["How quickly do you want results?",[["This week if possible","whitening"],["Within a month","veneers"],["I am happy to invest a few months","clear-aligners"],["No rush — I want the most durable fix","implant"]]],
      ["How do you feel about dental treatment?",[["Keep it gentle and minimal","bonding"],["Fine with a couple of visits","veneers"],["Nervous — sedation would help","implant"],["Totally relaxed","whitening"]]],
      ["What matters most to you?",[["Best value for money","whitening"],["A completely transformed smile","smile-makeover"],["Invisible, removable treatment","clear-aligners"],["A permanent, fixed result","implant"]]]
    ];
    var step=0,answers=[];
    var saved=store("quiz");
    function renderQuiz(){
      if(step>=QUESTIONS.length){
        var tally={};answers.forEach(function(a){tally[a]=(tally[a]||0)+1});
        var best=Object.keys(tally).sort(function(a,b){return tally[b]-tally[a]})[0];
        var t=treatmentById(best);
        store("quiz",{treatmentId:best,date:isoOf(new Date())});
        quizHost.innerHTML='<div style="text-align:center"><p class="eyebrow">Your smile match</p><h3 style="font-size:1.6rem">'+esc(t.name)+'</h3>'
        +'<p class="muted" style="max-width:520px;margin:0 auto 14px">'+esc(t.desc)+'</p>'
        +'<p><span class="price" style="font-size:1.3rem">'+money(t.price)+'</span>'+(t.unit?' <span class="muted">'+esc(t.unit)+'</span>':'')+' · '+t.mins+' min · <span class="stars">'+stars(t.rating)+'</span> '+t.rating.toFixed(1)+'</p>'
        +'<p><a class="btn" href="book.html?treatment='+t.id+'">Book '+esc(t.name)+'</a> <a class="btn ghost" href="treatment.html?id='+t.id+'">Learn more</a></p>'
        +'<button class="btn ghost small" id="quizRestart">Retake the quiz</button></div>';
        $("#quizRestart").addEventListener("click",function(){step=0;answers=[];renderQuiz()});
        return;
      }
      var q=QUESTIONS[step];
      quizHost.innerHTML='<p class="small muted">Question '+(step+1)+' of '+QUESTIONS.length+'</p>'
      +'<div class="progress" style="margin-bottom:18px"><i style="width:'+(step/QUESTIONS.length*100)+'%"></i></div>'
      +'<h3>'+esc(q[0])+'</h3>'
      +q[1].map(function(o){return '<button class="pick quiz-opt" data-quiz="'+o[1]+'">'+esc(o[0])+'</button>'}).join("")
      +(saved&&step===0?'<p class="small muted">Last time we matched you with <b>'+esc(treatmentById(saved.treatmentId).name)+'</b> — retake any time as your goals change.</p>':"");
      $$("[data-quiz]",quizHost).forEach(function(b){b.addEventListener("click",function(){answers.push(b.getAttribute("data-quiz"));step++;renderQuiz()})});
    }
    renderQuiz();
  }
}

/* ---------- Emergency triage ---------- */
function initEmergency(){
  var host=$("#triage");if(!host)return;
  var SYMPTOMS=[
    ["Knocked-out tooth","urgent","Time is everything. Hold the tooth by its crown, rinse briefly if dirty, push it gently back into the socket if you can, or store it in milk. Call us now and come straight in — re-implantation succeeds best within 30–60 minutes."],
    ["Facial swelling or fever","urgent","Swelling with fever can signal a spreading infection. Call us immediately for a same-day emergency visit. If swelling affects your eye, breathing or swallowing, go to urgent care or call emergency services first."],
    ["Severe throbbing toothache","urgent","Throbbing pain that wakes you at night usually means the nerve is infected. Book an Emergency Pain Relief visit today — we will relieve the pain first, then plan definitive treatment."],
    ["Broken or cracked tooth","soon","Rinse with warm water and keep any fragments. If there is sharp pain or a visible nerve, treat it as urgent. Otherwise book within 24 hours so we can protect the tooth before bacteria reach the nerve."],
    ["Lost filling or crown","soon","Keep the area clean and avoid chewing on that side. Temporary filling kits from a pharmacy can cover a few days, but book within 48 hours — the exposed tooth is vulnerable. Bring the crown with you if you have it."],
    ["Bleeding that will not stop","urgent","Apply firm pressure with clean gauze for 15 minutes without checking. If bleeding continues beyond 30 minutes, call us or seek urgent care."],
    ["Sensitive to hot and cold","routine","Brief sensitivity is common and usually manageable with sensitive toothpaste. If pain lingers more than 30 seconds after the stimulus, book an exam within the week — that pattern can mean nerve inflammation."],
    ["Wisdom tooth pain","soon","Warm salt-water rinses and over-the-counter pain relief help short-term. Book an assessment within a few days; if you cannot open your mouth fully or have fever, treat it as urgent."]
  ];
  var chosen=-1;
  function render(){
    host.innerHTML='<div class="pick-grid">'+SYMPTOMS.map(function(s,i){
      return '<button class="pick'+(chosen===i?" on":"")+'" data-symptom="'+i+'"><h3>'+esc(s[0])+'</h3><span class="tag'+(s[1]==="urgent"?" coral":"")+'">'+(s[1]==="urgent"?"Act now":s[1]==="soon"?"Within 24–48h":"Book routinely")+'</span></button>'}).join("")+'</div>'
    +(chosen>=0?'<div class="triage-result '+SYMPTOMS[chosen][1]+'"><h3>'+esc(SYMPTOMS[chosen][0])+' — what to do</h3><p>'+esc(SYMPTOMS[chosen][2])+'</p>'
      +'<p><a class="btn" href="book.html?treatment=emergency-pain">Book same-day emergency visit — $99</a> <a class="btn ghost" href="tel:+15550148800">Call +1 (555) 014-8800</a></p></div>':"");
    $$("[data-symptom]",host).forEach(function(b){b.addEventListener("click",function(){chosen=+b.getAttribute("data-symptom");render()})});
  }
  render();
}

/* ---------- Contact + insurance ---------- */
function initContact(){
  var loc=$("#contactLocations");
  if(loc)loc.innerHTML=LOCATIONS.map(function(l){
    return '<article class="card loc-card"><img src="'+l.img+'" alt="'+esc(l.name)+' clinic"><div class="body"><h3>'+esc(l.name)+'</h3>'
    +'<p class="muted small" style="margin:0">'+esc(l.addr)+'<br>'+esc(l.hours)+'<br><a href="tel:'+l.phone.replace(/[^+\d]/g,"")+'">'+esc(l.phone)+'</a></p>'
    +'<div class="foot"><a class="btn small" href="book.html">Book here</a></div></div></article>'}).join("");
  var form=$("#contactForm");
  if(form)form.addEventListener("submit",function(e){
    e.preventDefault();
    var ok=true;
    ok=validField($("#ctName"),function(v){return v.length>=3})&&ok;
    ok=validField($("#ctEmail"),emailOk)&&ok;
    ok=validField($("#ctMsg"),function(v){return v.length>=10})&&ok;
    if(!ok){toast("Please check the highlighted fields");return}
    var msgs=store("messages")||[];
    msgs.unshift({name:$("#ctName").value.trim(),email:$("#ctEmail").value.trim(),topic:$("#ctTopic").value,text:$("#ctMsg").value.trim(),date:isoOf(new Date())});
    store("messages",msgs);
    form.innerHTML='<div style="text-align:center"><div class="success-badge">✓</div><h3>Message received</h3><p class="muted">Thank you, '+esc(msgs[0].name.split(" ")[0])+' — we reply within one working day, usually much faster.</p><a class="btn ghost" href="book.html">Book a visit instead</a></div>';
    toast("Message sent to BrightSmile");
  });
  var ins=$("#insurerSelect"),out=$("#insuranceOut");
  if(ins){
    ins.innerHTML=INSURERS.map(function(x,i){return '<option value="'+i+'">'+esc(x[0])+'</option>'}).join("");
    function check(){
      var x=INSURERS[+ins.value];
      out.innerHTML=x[1]>0
        ?'<div class="triage-result routine" style="margin-top:16px"><h3>Good news — we are in-network with '+esc(x[0])+'</h3><p>Typical coverage: preventive care 100%, basic treatments around '+x[1]+'%, major work 50%. '+esc(x[2])+'</p><p class="small muted">Bring your insurance card to your visit and we will verify your exact benefits and bill '+esc(x[0])+' directly — you only pay your share.</p><a class="btn teal small" href="book.html?treatment=new-patient-exam">Book an exam</a></div>'
        :'<div class="triage-result soon" style="margin-top:16px"><h3>No insurance? You may still pay less here.</h3><p>'+esc(x[2])+' Essential Care membership is $19/month and includes two cleans, an exam with X-rays and 10% off everything.</p><a class="btn teal small" href="pricing.html">See membership plans</a></div>';
    }
    ins.addEventListener("change",check);check();
  }
}

/* ---------- FAQ ---------- */
function initFaq(){
  var host=$("#faqList"),search=$("#faqSearch");if(!host)return;
  function render(){
    var q=(search?search.value.trim().toLowerCase():"");
    var list=FAQS.filter(function(f){return !q||(f[0]+" "+f[1]).toLowerCase().indexOf(q)>=0});
    host.innerHTML=list.length?list.map(function(f){
      return '<div class="faq-item"><button class="faq-q">'+esc(f[0])+'<span>+</span></button><div class="faq-a"><p>'+esc(f[1])+'</p></div></div>'}).join("")
      :'<div class="empty"><h3>No answers match that search</h3><p>Ask us directly — we reply within one working day.</p><a class="btn teal" href="contact.html">Contact the clinic</a></div>';
    $$(".faq-q",host).forEach(function(b){b.addEventListener("click",function(){
      var item=b.parentElement,open=item.classList.contains("open");
      $$(".faq-item",host).forEach(function(x){x.classList.remove("open");x.querySelector(".faq-q span").textContent="+"});
      if(!open){item.classList.add("open");b.querySelector("span").textContent="−"}
    })});
  }
  if(search)search.addEventListener("input",render);
  render();
}

/* ---------- Auth ---------- */
function initSignup(){
  var form=$("#signupForm");if(!form)return;
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var ok=true;
    ok=validField($("#suName"),function(v){return v.length>=3})&&ok;
    ok=validField($("#suEmail"),emailOk)&&ok;
    ok=validField($("#suPhone"),function(v){return v.replace(/\D/g,"").length>=7})&&ok;
    ok=validField($("#suPass"),function(v){return v.length>=8})&&ok;
    ok=validField($("#suPass2"),function(v){return v===$("#suPass").value})&&ok;
    if(!ok){toast("Please check the highlighted fields");return}
    var email=$("#suEmail").value.trim().toLowerCase();
    if(users().some(function(u){return u.email===email})){toast("An account with that email already exists — try logging in");return}
    saveUser({name:$("#suName").value.trim(),email:email,phone:$("#suPhone").value.trim(),
      pass:hash($("#suPass").value,email),joined:isoOf(new Date())});
    store("session",email);
    toast("Welcome to BrightSmile, "+$("#suName").value.trim().split(" ")[0]);
    location.href="dashboard.html";
  });
}
function initLogin(){
  var form=$("#loginForm");if(!form)return;
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var email=$("#liEmail").value.trim().toLowerCase(),pass=$("#liPass").value;
    var u=users().filter(function(x){return x.email===email})[0];
    if(!u||u.pass!==hash(pass,email)){toast("Email or password does not match our records");return}
    store("session",email);
    toast("Welcome back, "+u.name.split(" ")[0]);
    location.href=qs("next")||"dashboard.html";
  });
}
function initForgot(){
  var host=$("#forgotFlow");if(!host)return;
  var step=1,email="";
  function render(){
    if(step===1){
      host.innerHTML='<div class="field"><label for="fgEmail">Account email</label><input id="fgEmail" type="email" placeholder="you@example.com"><p class="err">Please enter a valid email address.</p></div>'
      +'<button class="btn teal" id="fgSend" style="width:100%">Email me a reset code</button>';
      $("#fgSend").addEventListener("click",function(){
        if(!validField($("#fgEmail"),emailOk))return;
        email=$("#fgEmail").value.trim().toLowerCase();
        if(!users().some(function(u){return u.email===email})){toast("No BrightSmile account uses that email");return}
        var code=String(Math.floor(100000+Math.random()*900000));
        store("reset",{email:email,code:code});
        step=2;render();
      });
    }else if(step===2){
      var r=store("reset")||{};
      host.innerHTML='<div class="inbox-note"><p class="small" style="margin:0 0 6px"><b>Your inbox</b> · just now</p>'
      +'<p style="margin:0">Your BrightSmile password reset code is <b style="font-size:1.3rem;letter-spacing:3px">'+esc(r.code||"")+'</b>. It works once and expires in 30 minutes.</p></div>'
      +'<div class="field"><label for="fgCode">Enter the 6-digit code</label><input id="fgCode" inputmode="numeric" placeholder="123456"><p class="err">That code does not match — check your inbox note above.</p></div>'
      +'<div class="field"><label for="fgPass">New password</label><input id="fgPass" type="password" placeholder="At least 8 characters"><p class="err">Use at least 8 characters.</p></div>'
      +'<button class="btn teal" id="fgReset" style="width:100%">Reset my password</button>';
      $("#fgReset").addEventListener("click",function(){
        var ok=validField($("#fgCode"),function(v){return v===(store("reset")||{}).code});
        ok=validField($("#fgPass"),function(v){return v.length>=8})&&ok;
        if(!ok)return;
        var u=users().filter(function(x){return x.email===email})[0];
        u.pass=hash($("#fgPass").value,email);saveUser(u);
        store("reset",null);store("session",email);
        step=3;render();
      });
    }else{
      host.innerHTML='<div style="text-align:center"><div class="success-badge">✓</div><h3>Password updated</h3>'
      +'<p class="muted">You are signed in and ready to go.</p><a class="btn" href="dashboard.html">Go to my dashboard</a></div>';
    }
  }
  render();
}

/* ---------- Dashboard ---------- */
var PLAN_ITEMS=["New patient exam & X-rays","Hygiene clean & polish","Whitening or bonding touch-up","Retainer / night guard check","Six-month review booked"];
function initDashboard(){
  var host=$("#dashHost");if(!host)return;
  var u=currentUser();
  if(!u){
    host.innerHTML='<div class="empty"><h2>Log in to see your BrightSmile</h2><p>Your appointments, treatment plan, family members and membership live here.</p>'
    +'<p><a class="btn" href="login.html?next=dashboard.html">Log in</a> <a class="btn ghost" href="signup.html">Create a free account</a></p></div>';
    return;
  }
  function render(){
    u=currentUser();
    var mine=appointments().filter(function(a){return a.email===u.email});
    var upcoming=mine.filter(function(a){return a.status==="confirmed"});
    var past=mine.filter(function(a){return a.status!=="confirmed"});
    var plan=store("plan")||[true,false,false,false,false];
    var doneCount=plan.filter(Boolean).length;
    var family=store("family")||[];
    var m=membership(),mp=m?planById(m.planId):null;
    var reminders=store("reminders")!==false;
    function apptHTML(a){
      var t=treatmentById(a.treatmentId),d=a.dentistId==="any"?null:dentistById(a.dentistId);
      return '<div class="appt"><div class="row"><div><b>'+esc(t?t.name:a.treatmentId)+'</b> <span class="tag'+(a.status==="confirmed"?"":" coral")+'">'+esc(a.status)+'</span>'
      +'<br><span class="muted small">'+fmtDate(a.date)+' · '+a.time+' · '+(d?esc(d.name):"First available")+' · '+esc(a.location)+'</span>'
      +'<br><span class="muted small">Ref '+esc(a.ref)+' · Due at visit '+money2(a.price)+(a.promo?' · '+esc(a.promo)+' applied':"")+'</span></div>'
      +(a.status==="confirmed"?'<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost small" data-reschedule="'+esc(a.ref)+'">Reschedule</button><button class="btn danger small" data-cancel="'+esc(a.ref)+'">Cancel</button></div>':"")
      +'</div><div id="resched-'+esc(a.ref)+'"></div></div>';
    }
    host.innerHTML=
    '<div class="sec-head"><div><p class="eyebrow">My BrightSmile</p><h1 style="font-size:2.2rem">Hello, '+esc(u.name.split(" ")[0])+'</h1>'
    +'<p class="muted" style="margin:0">'+esc(u.email)+' · Patient since '+fmtDate(u.joined||isoOf(new Date()))+'</p></div>'
    +'<div style="display:flex;gap:8px"><a class="btn" href="book.html">Book a visit</a><button class="btn ghost" id="logoutBtn">Log out</button></div></div>'
    +'<div class="dash-grid"><div>'
    +'<div class="panel"><h3>Upcoming appointments</h3>'
    +(upcoming.length?upcoming.map(apptHTML).join(""):'<p class="muted">No upcoming appointments. Your smile misses you.</p><a class="btn teal small" href="book.html">Book your next visit</a>')
    +(past.length?'<h3 style="margin-top:22px">History</h3>'+past.map(apptHTML).join(""):"")
    +'</div>'
    +'<div class="panel"><h3>My treatment plan</h3><div class="progress"><i style="width:'+(doneCount/PLAN_ITEMS.length*100)+'%"></i></div>'
    +'<p class="small muted">'+doneCount+' of '+PLAN_ITEMS.length+' steps complete</p>'
    +PLAN_ITEMS.map(function(item,i){return '<label class="checkline" style="padding:7px 0"><input type="checkbox" data-plan="'+i+'"'+(plan[i]?" checked":"")+'> <span'+(plan[i]?' style="text-decoration:line-through;color:var(--muted)"':"")+'>'+esc(item)+'</span></label>'}).join("")
    +'</div></div>'
    +'<div>'
    +'<div class="panel"><h3>Membership</h3>'
    +(mp?'<p><b>'+esc(mp.name)+'</b> · '+money(mp.price)+'/month<br><span class="muted small">Member since '+fmtDate(m.joinedOn)+' · '+memberDiscount()+'% off treatments applied automatically</span></p><a class="btn ghost small" href="pricing.html">Manage plan</a>'
        :'<p class="muted">No membership yet. Essential Care at $19/month includes two cleans, an exam and 10% off everything.</p><a class="btn teal small" href="pricing.html">See plans</a>')
    +'</div>'
    +'<div class="panel"><h3>Family members</h3>'
    +(family.length?family.map(function(f,i){return '<div class="appt"><div class="row"><div><b>'+esc(f.name)+'</b><br><span class="muted small">'+esc(f.relation)+' · born '+esc(f.dob)+'</span></div><button class="btn danger small" data-family-remove="'+i+'">Remove</button></div></div>'}).join("")
      :'<p class="muted small">Add your partner and children to book and track their visits in one place.</p>')
    +'<form id="familyForm"><div class="field"><label for="famName">Full name</label><input id="famName" placeholder="e.g. Mia Mitchell"><p class="err">Please enter a name.</p></div>'
    +'<div class="grid-2"><div class="field"><label for="famRel">Relationship</label><select id="famRel"><option>Partner</option><option>Child</option><option>Parent</option><option>Sibling</option><option>Other</option></select></div>'
    +'<div class="field"><label for="famDob">Date of birth</label><input id="famDob" type="date"><p class="err">Please add a date of birth.</p></div></div>'
    +'<button class="btn teal small" type="submit">Add family member</button></form></div>'
    +'<div class="panel"><h3>Reminders &amp; profile</h3>'
    +'<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:14px"><span>Appointment reminders by text &amp; email</span><label class="toggle"><input type="checkbox" id="reminderToggle"'+(reminders?" checked":"")+'><i></i></label></div>'
    +'<form id="profileForm" style="margin-top:18px"><div class="field"><label for="pfName">Full name</label><input id="pfName" value="'+esc(u.name)+'"><p class="err">Please enter your name.</p></div>'
    +'<div class="field"><label for="pfPhone">Mobile number</label><input id="pfPhone" value="'+esc(u.phone||"")+'"><p class="err">Please enter a valid phone number.</p></div>'
    +'<button class="btn ghost small" type="submit">Save profile</button></form></div>'
    +'</div></div>';
    $("#logoutBtn").addEventListener("click",function(){store("session",null);toast("Logged out — see you soon");location.href="index.html"});
    $$("[data-cancel]",host).forEach(function(b){b.addEventListener("click",function(){
      var all=appointments();all.forEach(function(a){if(a.ref===b.getAttribute("data-cancel"))a.status="cancelled"});
      store("appointments",all);toast("Appointment cancelled — no charge");render();
    })});
    $$("[data-reschedule]",host).forEach(function(b){b.addEventListener("click",function(){
      var ref=b.getAttribute("data-reschedule"),area=document.getElementById("resched-"+ref);
      var days=nextDays(14);
      area.innerHTML='<p class="small" style="margin:14px 0 8px"><b>Choose a new day, then a time:</b></p><div class="date-grid">'
      +days.map(function(iso){var d=new Date(iso+"T12:00:00");return '<button class="slot" data-rdate="'+iso+'">'+DAYS[d.getDay()].slice(0,3)+'<br><b>'+d.getDate()+' '+MONTHS[d.getMonth()]+'</b></button>'}).join("")
      +'</div><div class="slot-grid" style="margin-top:10px" id="rtimes-'+esc(ref)+'"></div>';
      $$("[data-rdate]",area).forEach(function(db){db.addEventListener("click",function(){
        var iso=db.getAttribute("data-rdate");
        var appt=appointments().filter(function(a){return a.ref===ref})[0];
        var times=document.getElementById("rtimes-"+ref);
        times.innerHTML=SLOT_TIMES.map(function(time){
          var booked=slotBooked(iso,time,appt?appt.dentistId:"any");
          return '<button class="slot" data-rtime="'+time+'"'+(booked?" disabled":"")+'>'+time+'</button>'}).join("");
        $$("[data-rtime]",times).forEach(function(tb){tb.addEventListener("click",function(){
          var all=appointments();all.forEach(function(a){if(a.ref===ref){a.date=iso;a.time=tb.getAttribute("data-rtime")}});
          store("appointments",all);toast("Rescheduled to "+fmtDate(iso)+" at "+tb.getAttribute("data-rtime"));render();
        })});
      })});
    })});
    $$("[data-plan]",host).forEach(function(c){c.addEventListener("change",function(){
      var p=store("plan")||[true,false,false,false,false];
      p[+c.getAttribute("data-plan")]=c.checked;store("plan",p);render();
    })});
    $$("[data-family-remove]",host).forEach(function(b){b.addEventListener("click",function(){
      var f=store("family")||[];f.splice(+b.getAttribute("data-family-remove"),1);store("family",f);
      toast("Family member removed");render();
    })});
    $("#familyForm").addEventListener("submit",function(e){
      e.preventDefault();
      var ok=validField($("#famName"),function(v){return v.length>=3});
      ok=validField($("#famDob"),function(v){return !!v})&&ok;
      if(!ok)return;
      var f=store("family")||[];
      f.push({name:$("#famName").value.trim(),relation:$("#famRel").value,dob:$("#famDob").value});
      store("family",f);toast("Family member added");render();
    });
    $("#reminderToggle").addEventListener("change",function(){
      store("reminders",this.checked);
      toast(this.checked?"Reminders on — we will nudge you before visits":"Reminders off");
    });
    $("#profileForm").addEventListener("submit",function(e){
      e.preventDefault();
      var ok=validField($("#pfName"),function(v){return v.length>=3});
      ok=validField($("#pfPhone"),function(v){return v.replace(/\D/g,"").length>=7})&&ok;
      if(!ok)return;
      u.name=$("#pfName").value.trim();u.phone=$("#pfPhone").value.trim();saveUser(u);
      toast("Profile saved");render();
    });
  }
  render();
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded",function(){
  mountChrome();
  var page=document.body.getAttribute("data-page")||"";
  if(page==="index.html")initHome();
  else if(page==="treatments.html")initTreatments();
  else if(page==="treatment.html")initTreatment();
  else if(page==="dentists.html")initDentists();
  else if(page==="book.html")initBook();
  else if(page==="pricing.html")initPricing();
  else if(page==="smile.html")initSmile();
  else if(page==="emergency.html")initEmergency();
  else if(page==="contact.html")initContact();
  else if(page==="faq.html")initFaq();
  else if(page==="signup.html")initSignup();
  else if(page==="login.html")initLogin();
  else if(page==="forgot.html")initForgot();
  else if(page==="dashboard.html")initDashboard();
});
})();
