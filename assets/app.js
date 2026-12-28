(() => {
'use strict';

const $ = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];
const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const enDigits = s => String(s).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const icon = id => `<svg class="icon sm"><use href="#${id}"/></svg>`;

const advisors = {
 sara:{name:'سارا نادری',photo:'assets/advisor-sara.jpg',role:'مشاور دوازدهم و منتور تحصیلی',university:'مهندسی کامپیوتر دانشگاه صنعتی شریف',shortUni:'صنعتی شریف',education:'کارشناسی مهندسی کامپیوتر',rank:'رتبه ۱۸۶ منطقه ۱',entry:'ورودی ۱۴۰۰',experience:'۴ سال',exp:4,students:'۷۲ نفر',studentNum:'۷۲',satisfaction:'۹۸٪',rating:'۴.۹',capacity:'۳ نفر',capacityNum:'۳',capacityBar:'۶۲٪',services:'منتورینگ، برنامه‌ریزی، مشاوره عادی',summary:'من به برنامه‌های سخت و غیرقابل‌اجرا اعتقادی ندارم. سبک کاری من ترکیبی از برنامه‌ریزی منعطف، تحلیل دقیق و ساختن عادت‌هایی است که حتی در روزهای کم‌انرژی هم ادامه پیدا می‌کنند.',about:'هدف من این نیست که فقط یک فایل برنامه تحویل بدهم؛ می‌خواهم دانش‌آموز بعد از مدتی بتواند منطق تصمیم‌های درسی‌اش را بفهمد. در جلسات، ابتدا شرایط واقعی زندگی و مدرسه را می‌شناسیم، بعد برنامه‌ای می‌سازیم که قابل اجرا، قابل اندازه‌گیری و قابل اصلاح باشد.'},
 amir:{name:'امیرحسین راد',photo:'assets/advisor-amir.jpg',role:'متخصص مسیر پشت‌کنکوری‌های تجربی',university:'پزشکی دانشگاه تهران',shortUni:'دانشگاه تهران',education:'دکتری حرفه‌ای پزشکی',rank:'رتبه ۹۴ منطقه ۲',entry:'ورودی ۱۳۹۹',experience:'۵ سال',exp:5,students:'۹۱ نفر',studentNum:'۹۱',satisfaction:'۹۶٪',rating:'۴.۸',capacity:'۲ نفر',capacityNum:'۲',capacityBar:'۷۵٪',services:'ویژه پلاس، پشت‌کنکوری، تحلیل آزمون',summary:'شروع دوباره نباید تکرار سال قبل باشد. سبک من بر آسیب‌شناسی تجربهٔ گذشته، اولویت‌بندی واقع‌بینانه و پیگیری نزدیک بنا شده تا انرژی و زمان در مهم‌ترین نقطه‌ها صرف شود.',about:'در همکاری با داوطلب پشت‌کنکوری، ابتدا بدون قضاوت تجربهٔ سال گذشته را باز می‌کنیم؛ چه چیزهایی جواب داده، کجا فرسوده شده‌ای و کدام تصمیم‌ها نیاز به بازطراحی دارند. سپس یک نقشهٔ جبرانی مرحله‌ای می‌سازیم که هم قابل‌اجرا باشد و هم امکان سنجش هفتگی داشته باشد.'},
 arshia:{name:'آرشیا یوسفی',photo:'assets/advisor-arshia.jpg',role:'مشاور انگیزشی و برنامه‌ریزی پایدار',university:'روان‌شناسی دانشگاه شهید بهشتی',shortUni:'شهید بهشتی',education:'کارشناسی ارشد روان‌شناسی',rank:'رتبه ۴۲۱ منطقه ۱',entry:'ورودی ۱۳۹۸',experience:'۳ سال',exp:3,students:'۵۸ نفر',studentNum:'۵۸',satisfaction:'۹۸٪',rating:'۴.۹',capacity:'۵ نفر',capacityNum:'۵',capacityBar:'۳۸٪',services:'عادت‌سازی، برنامه‌ریزی، مدیریت انگیزه',summary:'برنامهٔ خوب فقط جدول ساعت نیست؛ باید با ذهن، انرژی و سبک زندگی دانش‌آموز هماهنگ باشد. تمرکز من روی ساختن نظم پایدار بدون فشار فرساینده است.',about:'در جلسات تلاش می‌کنیم چرخه‌های تعلل، کمال‌گرایی و افت انگیزه را بشناسیم و به‌جای راه‌حل‌های هیجانی، عادت‌های کوچک اما پایدار بسازیم. هر برنامه با داده‌های هفتهٔ قبل اصلاح می‌شود و قرار نیست دانش‌آموز برای یک برنامهٔ غیرواقعی احساس شکست کند.'}
};

function showToast(text){
 const toast=$('#toast'), label=$('#toastText'); if(!toast||!label) return;
 label.textContent=text; toast.classList.add('show'); clearTimeout(showToast.t); showToast.t=setTimeout(()=>toast.classList.remove('show'),3000);
}
function openModal(el){ if(!el)return; el.classList.add('open'); el.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open'); }
function closeModals(){ $$('.modal.open').forEach(m=>{m.classList.remove('open');m.setAttribute('aria-hidden','true')}); document.body.classList.remove('modal-open'); }
$$('[data-close-modal]').forEach(b=>b.addEventListener('click',closeModals));
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeModals()});

// Header, progress and back to top
const header=$('#header'), progress=$('#scrollProgress'), backTop=$('#backTop');
function onScroll(){
 const y=window.scrollY, max=document.documentElement.scrollHeight-innerHeight;
 if(header) header.classList.toggle('scrolled',y>20);
 if(progress) progress.style.width=(max>0?y/max*100:0)+'%';
 if(backTop) backTop.classList.toggle('show',y>550);
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(backTop) backTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

// Reveal animations
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
 $$('.reveal:not(.visible)').forEach(el=>observer.observe(el));
}else $$('.reveal').forEach(el=>el.classList.add('visible'));

// Mobile navigation
const mobileBtn=$('#mobileMenuBtn')||$('.mobile-menu-btn'), nav=$('.nav');
if(mobileBtn&&nav) mobileBtn.addEventListener('click',()=>{nav.classList.toggle('mobile-open');mobileBtn.classList.toggle('active')});
$$('.nav a').forEach(a=>a.addEventListener('click',()=>nav&&nav.classList.remove('mobile-open')));

// Services tabs
$$('.service-tab').forEach(tab=>tab.addEventListener('click',()=>{
 $$('.service-tab').forEach(t=>t.classList.remove('active')); $$('.service-content').forEach(c=>c.classList.remove('active'));
 tab.classList.add('active'); const target=$(`[data-service-content="${tab.dataset.service}"]`); if(target) target.classList.add('active');
}));

// FAQ
$$('.faq-q').forEach(q=>q.addEventListener('click',()=>q.closest('.faq-item').classList.toggle('open')));

// Testimonial slider
let slideIndex=0; const slides=$$('.testimonial-slide');
function showSlide(i){if(!slides.length)return;slideIndex=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===slideIndex))}
$$('[data-testimonial]').forEach(b=>b.addEventListener('click',()=>showSlide(slideIndex+(b.dataset.testimonial==='next'?1:-1))));

// Directory search and filters
const cards=$$('[data-advisor-card]'), search=$('#advisorSearch'), noResults=$('#noResults'), advisorCount=$('#advisorCount');
let quick='all';
const quickMap={grade12:'دوازدهم',gap:'پشت‌کنکوری',open:'ظرفیت باز',toprank:'رتبه برتر'};
function filterCards(extra={}){
 let visible=0, term=(search?.value||'').trim().toLowerCase();
 cards.forEach(card=>{
  const text=(card.dataset.tags+' '+card.textContent).toLowerCase(); const d=advisors[card.dataset.id];
  let ok=!term||text.includes(term);
  if(quick!=='all') ok=ok&&text.includes(quickMap[quick]);
  if(extra.field) ok=ok&&text.includes(extra.field);
  if(extra.university) ok=ok&&text.includes(extra.university);
  if(extra.specialties?.length) ok=ok&&extra.specialties.some(x=>text.includes(x));
  if(extra.services?.length) ok=ok&&extra.services.some(x=>text.includes(x));
  if(extra.exp) ok=ok&&d.exp>=Number(extra.exp);
  if(extra.capacity) ok=ok&&text.includes('ظرفیت باز');
  card.classList.toggle('hidden',!ok); if(ok)visible++;
 });
 if(advisorCount) advisorCount.textContent=fa(visible); if(noResults)noResults.classList.toggle('hidden',visible!==0);
}
if(search) search.addEventListener('input',()=>filterCards());
$$('[data-quick-filter]').forEach(chip=>chip.addEventListener('click',()=>{$$('[data-quick-filter]').forEach(c=>c.classList.remove('active'));chip.classList.add('active');quick=chip.dataset.quickFilter;filterCards()}));

const drawer=$('#filterDrawer'), drawerBg=$('#drawerBackdrop');
function setDrawer(open){drawer?.classList.toggle('open',open);drawerBg?.classList.toggle('open',open);document.body.classList.toggle('modal-open',open)}
$$('[data-open-filter]').forEach(b=>b.addEventListener('click',()=>setDrawer(true))); $$('[data-close-filter]').forEach(b=>b.addEventListener('click',()=>setDrawer(false))); drawerBg?.addEventListener('click',()=>setDrawer(false));
const range=$('#experienceRange'); if(range)range.addEventListener('input',()=>{$('#experienceValue').textContent=fa(range.value)});
$('#applyFilters')?.addEventListener('click',()=>{filterCards({field:$('#fieldFilter').value,university:$('#universityFilter').value,specialties:$$('input[name="specialty"]:checked').map(i=>i.value),services:$$('input[name="service"]:checked').map(i=>i.value),exp:range.value,capacity:$('#capacityOnly').checked});setDrawer(false);showToast('فیلترها اعمال شدند')});
$('#resetFilters')?.addEventListener('click',()=>{$$('.filter-drawer input[type="checkbox"]').forEach(i=>i.checked=false);$$('.filter-drawer select').forEach(s=>s.value='');if(range){range.value=0;$('#experienceValue').textContent='۰'};quick='all';$$('[data-quick-filter]').forEach((c,i)=>c.classList.toggle('active',i===0));if(search)search.value='';filterCards();showToast('فیلترها پاک شدند')});

// Compare advisors
const selected=[];
function updateCompare(){
 const tray=$('#compareTray'), holder=$('#compareSelected'), count=$('#compareCount');
 if(holder){holder.innerHTML=selected.map(id=>`<img src="${advisors[id].photo}" alt="${advisors[id].name}">`).join('')+Array.from({length:Math.max(0,3-selected.length)},()=>'<span class="compare-placeholder"></span>').join('')}
 if(count)count.textContent=`${fa(selected.length)} مشاور انتخاب شده`;tray?.classList.toggle('show',selected.length>0);
 $$('[data-compare]').forEach(b=>b.classList.toggle('selected',selected.includes(b.dataset.compare)));
}
$$('[data-compare]').forEach(b=>b.addEventListener('click',()=>{
 const id=b.dataset.compare, i=selected.indexOf(id); if(i>=0)selected.splice(i,1); else if(selected.length<3)selected.push(id); else return showToast('حداکثر سه مشاور را می‌توانی مقایسه کنی'); updateCompare();
}));
$('#openCompare')?.addEventListener('click',()=>{
 if(selected.length<2)return showToast('برای مقایسه حداقل دو مشاور انتخاب کن');
 const cols=selected.map(id=>advisors[id]);
 const row=(label,key)=>`<tr><td>${label}</td>${cols.map(a=>`<td>${a[key]}</td>`).join('')}</tr>`;
 $('#compareContent').innerHTML=`<table class="compare-table"><thead><tr><th>مشخصات</th>${cols.map(a=>`<th><img class="compare-head-img" src="${a.photo}" alt="${a.name}"><div class="compare-name">${a.name}</div></th>`).join('')}</tr></thead><tbody>${row('دانشگاه','shortUni')}${row('رتبه کنکور','rank')}${row('سابقه','experience')}${row('رضایت','satisfaction')}${row('خدمات','services')}${row('ظرفیت','capacity')}<tr><td></td>${selected.map(id=>`<td><a class="btn btn-primary btn-sm" href="advisor.html?id=${id}">دیدن پروفایل</a></td>`).join('')}</tr></tbody></table>`;
 openModal($('#compareModal'));
});

// Advisor profile dynamic data
let currentAdvisor='sara';
function fillProfile(){
 if(document.body.dataset.page!=='advisor')return;
 const id=new URLSearchParams(location.search).get('id'); if(id&&advisors[id]) currentAdvisor=id;
 const a=advisors[currentAdvisor];
 const set=(id,text)=>{const el=$('#'+id);if(el)el.textContent=text};
 const photo=$('#profilePhoto');if(photo){photo.src=a.photo;photo.alt=a.name}
 set('crumbName',a.name);set('profileName',a.name);set('profileRole',a.role);set('profileUni',a.university);set('profileRank',a.rank);set('profileEntry',a.entry);set('profileSummary',a.summary);set('profileExperience',a.experience);set('profileStudents',a.students);set('profileSatisfaction',a.satisfaction);set('profileRatingTop',a.rating);set('profileAbout',a.about);set('resumeEducation',a.education);set('resumeUniversity',a.university);set('resumeRank',a.rank.replace('منطقه','کنکور سراسری، منطقه'));set('resumeExperience','بیش از '+a.experience+' مشاوره');set('resumeStudents',a.students+' دانش‌آموز همراهی‌شده');set('reviewRating',a.rating);set('capacityNumber',a.capacity);set('photoCapacity','ظرفیت باقی‌مانده: '+a.capacity);const bar=$('#capacityBar');if(bar)bar.style.width=a.capacityBar;document.title=a.name+' | مشاور پالس';
 $$('[data-support-advisor]').forEach(b=>b.dataset.supportAdvisor=a.name);
}
fillProfile();

// Support request
$$('[data-support-advisor]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();const name=b.dataset.supportAdvisor||advisors[currentAdvisor]?.name||'مشاور مناسب';const label=$('#supportAdvisorName');if(label)label.textContent=name;openModal($('#supportModal'))}));
$$('[data-platform]').forEach(b=>b.addEventListener('click',()=>{showToast(`در حال انتقال به پشتیبانی ${b.dataset.platform}...`);setTimeout(closeModals,650)}));
$('#notifyCapacity')?.addEventListener('click',()=>showToast('درخواست اطلاع‌رسانی ظرفیت ثبت شد'));

// Verified review gate
$('#reviewCodeForm')?.addEventListener('submit',e=>{
 e.preventDefault();const value=enDigits($('#reviewCode').value).toUpperCase().replace(/\s/g,'');
 if(value!=='PULSE-1234')return showToast('کد همکاری واردشده معتبر نیست');
 const wrap=e.currentTarget.closest('.review-lock');wrap.innerHTML=`<span class="mini-icon">${icon('i-check')}</span><strong>همکاری شما تأیید شد</strong><p>تجربه‌ات را صادقانه بنویس؛ پس از بررسی در پروفایل نمایش داده می‌شود.</p><form id="verifiedReviewForm" style="display:grid;gap:9px;margin-top:14px"><select class="select-field" aria-label="امتیاز"><option>۵ ستاره — عالی</option><option>۴ ستاره — خوب</option><option>۳ ستاره — متوسط</option></select><textarea class="select-field" style="height:100px;padding-top:12px;resize:vertical" placeholder="تجربه همکاری شما..."></textarea><button class="btn btn-primary">ثبت تجربه</button></form>`;
 $('#verifiedReviewForm').addEventListener('submit',ev=>{ev.preventDefault();showToast('نظر شما برای بررسی ارسال شد')});
});

// Site display settings
const siteSettings=Object.freeze({showStudentStats:true});
$$('[data-student-stat]').forEach(el=>el.classList.toggle('hidden',!siteSettings.showStudentStats));

// Count-up using Persian numerals
const counters=$('[data-count]')?$$('[data-count]'):[];
if(counters.length&&'IntersectionObserver' in window){const countObs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,target=Number(el.dataset.count),start=performance.now();function tick(now){const p=Math.min(1,(now-start)/950),v=Math.round(target*(1-Math.pow(1-p,3)));el.textContent=fa(v);if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick);countObs.unobserve(el)}),{threshold:.5});counters.forEach(c=>countObs.observe(c))}

})();
