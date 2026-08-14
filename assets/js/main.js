const header=document.querySelector('.site-header'),toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav-links');
const closeMenu=()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');document.body.classList.remove('menu-open')};
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);document.body.classList.toggle('menu-open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>40),{passive:true});
document.getElementById('year').textContent=new Date().getFullYear();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const animateCounter=el=>{const target=+el.dataset.target,duration=reduce?0:1700,start=performance.now();const tick=now=>{const p=duration?Math.min((now-start)/duration,1):1,eased=1-Math.pow(1-p,3),value=Math.floor(target*eased);el.textContent=value>=1000?value.toLocaleString():value;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
const countObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){animateCounter(e.target);countObserver.unobserve(e.target)}}),{threshold:.5});
document.querySelectorAll('.counter').forEach(el=>countObserver.observe(el));
document.getElementById('join-form').addEventListener('submit',e=>{e.preventDefault();e.currentTarget.querySelector('.form-note').textContent='Thank you. This preview does not transmit personal data; connect a secure form service before publishing.'});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

const translations={
  sw:{
    'About':'Kuhusu','Journey':'Safari','Achievements':'Mafanikio','Goals':'Malengo','Stories':'Habari','Media':'Vyombo vya habari','Get involved':'Jiunge nasi',
    'Leadership in action':'Uongozi kwa vitendo','Rooted in community.':'Mizizi katika jamii.','Focused on opportunity.':'Tukilenga fursa.','Explore the impact':'Tazama matokeo','Watch public stories':'Tazama habari za umma','Scroll to discover ↓':'Shuka kuona zaidi ↓',
    'Education':'Elimu','Empowerment':'Uwezeshaji','Grassroots':'Mashina','Peace':'Amani','Community':'Jamii',
    'About Farouk Kibet':'Kuhusu Farouk Kibet','A behind-the-scenes organiser stepping into public service conversations.':'Mratibu wa nyuma ya pazia anayezidi kushiriki katika mazungumzo ya huduma kwa jamii.',
    'Leadership journey':'Safari ya uongozi','Built over decades.':'Imejengwa kwa miongo.','Seen in communities.':'Inaonekana katika jamii.','Grassroots beginnings':'Mwanzo mashinani','Presidential aide':'Msaidizi wa Rais','Running for education':'Kukimbia kwa ajili ya elimu','Peace and empowerment':'Amani na uwezeshaji',
    'Public priorities':'Vipaumbele vya umma','Public themes. Practical focus.':'Mada za umma. Mwelekeo wa vitendo.','Education access':'Upatikanaji wa elimu','Youth & talent':'Vijana na vipaji','Women’s enterprise':'Biashara za wanawake','Peace & unity':'Amani na umoja',
    'Community impact':'Matokeo katika jamii','Running for education.':'Kukimbia kwa ajili ya elimu.','Read the published report →':'Soma ripoti iliyochapishwa →',
    'Documented achievements':'Mafanikio yaliyothibitishwa','Measured through public outcomes.':'Yanapimwa kupitia matokeo ya umma.','Education scholarships in 2024':'Ufadhili wa elimu mwaka 2024','Scholarship support reported in 2025':'Msaada wa ufadhili ulioripotiwa 2025','An internationally listed race':'Mbio zinazotambuliwa kimataifa','Grassroots empowerment engagement':'Ushiriki wa uwezeshaji mashinani','Verify the report ↗':'Thibitisha ripoti ↗','Read the event report ↗':'Soma ripoti ya tukio ↗','World Athletics results ↗':'Matokeo ya World Athletics ↗','See public coverage ↗':'Tazama taarifa za umma ↗',
    'Stated goals':'Malengo yaliyotajwa','What the public record says comes next.':'Rekodi ya umma inasema nini kinafuata.','Help more children complete their education':'Kusaidia watoto zaidi kukamilisha elimu','Connect sport, talent and opportunity':'Kuunganisha michezo, vipaji na fursa','Grow women’s and youth self-reliance':'Kuimarisha kujitegemea kwa wanawake na vijana','Promote peace and unity':'Kukuza amani na umoja','Source ↗':'Chanzo ↗',
    'Education & youth':'Elimu na vijana','Talent deserves a pathway.':'Kipaji kinastahili njia.','Women’s empowerment':'Uwezeshaji wa wanawake','Faith & community':'Imani na jamii','Gathering around shared purpose.':'Kukutana kwa kusudi la pamoja.',
    'News & stories':'Habari na simulizi','From the public record.':'Kutoka kwenye rekodi ya umma.','Public stories, in motion.':'Habari za umma kwa video.','Watch on YouTube ↗':'Tazama YouTube ↗','School fees support for 1,000 learners':'Msaada wa karo kwa wanafunzi 1,000','Free medical camp and education support':'Kambi ya matibabu bila malipo na msaada wa elimu',
    'In the community':'Ndani ya jamii','Moments of public engagement.':'Nyakati za ushiriki wa umma.','Get involved':'Jiunge nasi','Be part of the conversation.':'Kuwa sehemu ya mazungumzo.','Full name':'Jina kamili','Email address':'Anwani ya barua pepe','I’m interested in':'Ninapendezwa na','Register interest →':'Jisajili →','Contact & social':'Mawasiliano na mitandao','Stay connected.':'Endelea kuunganishwa.','Explore':'Chunguza','Transparency':'Uwazi','Back to top ↑':'Rudi juu ↑'
  },
  kln:{
    'About':'Arapta','Journey':'Oret','Achievements':'Tugul che kiyai','Goals':'Kogutik','Stories':'Tugul che kigigeren','Media':'Media','Get involved':'Tuiywech',
    'Leadership in action':'Kiptaiyat eng boisiet','Rooted in community.':'Kigimit eng biik.','Focused on opportunity.':'Kere borotet.','Explore the impact':'Ker komostaet','Watch public stories':'Ker tugul eng video','Scroll to discover ↓':'Wendi ngwen kong’alal ↓',
    'Education':'Somanet','Empowerment':'Kimitet','Grassroots':'Biik eng gaa','Peace':'Kalyet','Community':'Bororiet',
    'About Farouk Kibet':'Arapta Farouk Kibet','A behind-the-scenes organiser stepping into public service conversations.':'Chito ne tetee boisiet ak biik, ak ngalalei eng boisietab bororiet.',
    'Leadership journey':'Oretab kiptaiyat','Built over decades.':'Kitet eng keny chu chang.','Seen in communities.':'Kiker eng bororiosiek.','Grassroots beginnings':'Taunet eng biik','Presidential aide':'Toretindetab President','Running for education':'Ribet nebo somanet','Peace and empowerment':'Kalyet ak kimitet',
    'Public priorities':'Tugul che bo iman','Public themes. Practical focus.':'Tugul che kigiguren ak boisiet ne nyalil.','Education access':'Nyalilutab somanet','Youth & talent':'Tulat ak kipagenge','Women’s enterprise':'Boisietab kwonyik','Peace & unity':'Kalyet ak tuyet',
    'Community impact':'Komostaet eng bororiet','Running for education.':'Ribet nebo somanet.','Read the published report →':'Soman report ne kigigeren →',
    'Documented achievements':'Tugul che kigigeren che kiyai','Measured through public outcomes.':'Kimenye eng tugul che kigiguuren.','Education scholarships in 2024':'Scholarship nebo somanet 2024','Scholarship support reported in 2025':'Toretetab scholarship 2025','An internationally listed race':'Ribet ne kiginaat eng ngweny komugul','Grassroots empowerment engagement':'Kimitetab biik eng gaa','Verify the report ↗':'Ker report ↗','Read the event report ↗':'Soman reportab tuyet ↗','World Athletics results ↗':'Tugul chebo World Athletics ↗','See public coverage ↗':'Ker tugul che kigigeren ↗',
    'Stated goals':'Kogutik che kigiguren','What the public record says comes next.':'Ne kigigeren eng tugul che nyone.','Help more children complete their education':'Toret lagok alak kotil somanet','Connect sport, talent and opportunity':'Tui sport, kipagenge ak borotet','Grow women’s and youth self-reliance':'Kimit kwonyik ak tulat','Promote peace and unity':'Kimit kalyet ak tuyet','Source ↗':'Ole kimii ↗',
    'Education & youth':'Somanet ak tulat','Talent deserves a pathway.':'Kipagenge machei oret.','Women’s empowerment':'Kimitetab kwonyik','Faith & community':'Kaynet ak bororiet','Gathering around shared purpose.':'Tuyet eng kogutik chebo kibagenge.',
    'News & stories':'Logoi ak tugul','From the public record.':'Koba eng tugul che kigigeren.','Public stories, in motion.':'Tugulab biik eng video.','Watch on YouTube ↗':'Ker eng YouTube ↗','School fees support for 1,000 learners':'Toretetab school fees nebo lagok 1,000','Free medical camp and education support':'Medical camp ne matinye melektet ak toretetab somanet',
    'In the community':'Eng bororiet','Moments of public engagement.':'Betusiekab tuyet ak biik.','Be part of the conversation.':'Itebee eng ngalek.','Full name':'Kainet komugul','Email address':'Email','I’m interested in':'Achame','Register interest →':'Sir kaineng’ung’ →','Contact & social':'Ng’alek ak social','Stay connected.':'Kitebee tuyet.','Explore':'Ker tugul','Transparency':'Iman','Back to top ↑':'Wek barak ↑'
  }
};
const originalText=new Map();
const textNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){const parent=node.parentElement;if(!parent||['SCRIPT','STYLE','OPTION'].includes(parent.tagName)||!node.nodeValue.trim())return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
while(walker.nextNode()){textNodes.push(walker.currentNode);originalText.set(walker.currentNode,walker.currentNode.nodeValue)}
const languageSelect=document.getElementById('site-language');
function setLanguage(lang){const dictionary=translations[lang]||{};textNodes.forEach(node=>{const original=originalText.get(node),trimmed=original.trim(),translated=dictionary[trimmed];node.nodeValue=translated?original.replace(trimmed,translated):original});document.documentElement.lang=lang==='sw'?'sw':lang==='kln'?'kln':'en';languageSelect.value=lang;localStorage.setItem('fk-language',lang)}
languageSelect.addEventListener('change',e=>setLanguage(e.target.value));
setLanguage(localStorage.getItem('fk-language')||'en');
