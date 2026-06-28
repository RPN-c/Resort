/* main.js — shared nav, footer, hero, lightbox, language */
const LANG = { current: localStorage.getItem('khr_lang') || 'en' };

function t(en, km) { return LANG.current === 'km' ? km : en; }

document.addEventListener('DOMContentLoaded', () => {
  // Only auto-build if not index.html (index.html calls manually to set correct paths)
  const isIndex = !location.pathname.includes('/pages/');
  if (!isIndex) {
    buildTopBar(); buildNav(); buildFooter();
    initHero(); initLightbox(); markActiveNav();
    buildMyBookingBtn(); // show My Booking button if user has active booking
  }
});

const SITE = {
  name:'Khmer House Resort', name_km:'រីសតខ្មែរហោស',
  tagline:'Siem Reap, Cambodia', tagline_km:'សៀមរាប, កម្ពុជា',
  logo:'../images/logo.png',
  contact:{
    phone1:'+855 88 378 016 6', phone1Href:'tel:+855883780166',
    phone2:'+855 ** *** ***',  phone2Href:'tel:+855883780166',
    email:'khmerhouseresort@gmail.com',
    address:'Palm St, Trapeang Treng Village, Sala Kamroeuk, Siem Reap',
    checkin:'2:00 PM', checkout:'12:00 PM',
    facebook:'https://www.facebook.com/pheanak.ry',
    instagram:'https://www.instagram.com/pheanakr/?hl=en',
    whatsapp:'https://t.me/Neak_7',
    telegram:'https://t.me/Neak_7',
    mapEmbed:'https://www.google.com/maps/embed/v1/place?key=AIzaSyD8inTusynfqxJpiVrBghEuyIGVa_HqJpU&amp;q=Khmer%20House%20Resort&amp;zoom=16',
    copyright: new Date().getFullYear(),
  },
  pages:[
    {en:'Home',    km:'ទំព័រដើម', href:'../index.html'},
    {en:'Rooms',   km:'បន្ទប់',    href:'rooms.html'},
    {en:'Contact', km:'ទំនាក់ទំនង',href:'contact.html'},
    {en:'Book Now',km:'កក់បន្ទប់',  href:'booking.html', book:true},
  ]
};

function buildTopBar(){
  const el=document.getElementById('top-bar'); if(!el)return;
  const c=SITE.contact;
  el.innerHTML=`
    <div class="tb-l">
      <a href="${c.phone1Href}"><i class="fas fa-phone"></i>${c.phone1}</a>
      <a href="mailto:${c.email}"><i class="fas fa-envelope"></i>${c.email}</a>
    </div>
    <div class="tb-r">
      <a href="${c.facebook}" target="_blank"><i class="fab fa-facebook-f"></i></a>
      <a href="${c.instagram}" target="_blank"><i class="fab fa-instagram"></i></a>
      <a href="${c.whatsapp}" target="_blank"><i class="fab fa-whatsapp"></i></a>
      <button class="lang-btn ${LANG.current==='en'?'active':''}" onclick="setLang('en')">EN</button>
      <button class="lang-btn ${LANG.current==='km'?'active':''}" onclick="setLang('km')">ខ្មែរ</button>
    </div>`;
}

function buildNav(){
  const nav=document.getElementById('nav'); if(!nav)return;
  const logo=document.createElement('a'); logo.href='../index.html'; logo.className='nav-logo';
  logo.innerHTML=`<img src="${SITE.logo}" alt="${SITE.name}" onerror="this.style.display='none'">
    <div><span class="logo-name">${SITE.name}</span><span class="logo-sub">${SITE.tagline}</span></div>`;

  // Desktop links
  const links=document.createElement('nav'); links.className='nav-links';
  SITE.pages.forEach(p=>{
    const a=document.createElement('a'); a.href=p.href;
    a.textContent=LANG.current==='km'?p.km:p.en;
    if(p.book) a.className='nav-book';
    links.appendChild(a);
  });

  // Hamburger button
  const ham=document.createElement('button'); ham.className='nav-ham'; ham.setAttribute('aria-label','Menu');
  ham.innerHTML='<span></span><span></span><span></span>';

  // ── FULLSCREEN MOBILE MENU ──
  const mob=document.createElement('div'); mob.className='nav-mobile';
  const c=SITE.contact;

  // Top bar: logo + close
  const mobTop=document.createElement('div'); mobTop.className='mob-top';
  mobTop.innerHTML=`
    <img src="${SITE.logo}" alt="${SITE.name}" style="height:44px;width:auto;filter:brightness(0) invert(1)" onerror="this.style.display='none'">
    <button class="mob-x" id="mob-x">&times;</button>`;

  // Center: big nav links
  const mobLinks=document.createElement('div'); mobLinks.className='mob-links';
  SITE.pages.forEach(p=>{
    const a=document.createElement('a'); a.href=p.href;
    a.textContent=LANG.current==='km'?p.km:p.en;
    if(p.book) a.className='nav-book';
    mobLinks.appendChild(a);
  });

  // Bottom: contact + socials
  const mobBottom=document.createElement('div'); mobBottom.className='mob-bottom';
  mobBottom.innerHTML=`
    <a href="${c.phone1Href}"><i class="fas fa-phone"></i>${c.phone1}</a>
    <div class="mob-soc">
      <a href="${c.facebook}" target="_blank"><i class="fab fa-facebook-f"></i></a>
      <a href="${c.instagram}" target="_blank"><i class="fab fa-instagram"></i></a>
      <a href="${c.whatsapp}" target="_blank"><i class="fab fa-whatsapp"></i></a>
    </div>`;

  mob.appendChild(mobTop);
  mob.appendChild(mobLinks);
  mob.appendChild(mobBottom);

  // Open / close
  function openMenu(){  mob.classList.add('open'); ham.classList.add('open'); document.body.style.overflow='hidden'; }
  function closeMenu(){ mob.classList.remove('open'); ham.classList.remove('open'); document.body.style.overflow=''; }
  ham.addEventListener('click', ()=> mob.classList.contains('open') ? closeMenu() : openMenu());
  mobTop.querySelector('#mob-x').addEventListener('click', closeMenu);
  mobLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));

  nav.appendChild(logo); nav.appendChild(links); nav.appendChild(ham); nav.appendChild(mob);
}

function markActiveNav(){
  const page=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a,.nav-mobile a').forEach(a=>{
    if(a.getAttribute('href')===page||a.getAttribute('href')==='./'+page) a.classList.add('active');
  });
}

function buildFooter(){
  const el=document.getElementById('footer'); if(!el)return;
  const c=SITE.contact;
  el.innerHTML=`<div class="container">
    <div class="ft-main">
      <div class="ft-brand">
        <img src="../images/logo.png" alt="${SITE.name}" style="height:55px;width:auto;filter:brightness(0) invert(1);margin-bottom:.8rem" onerror="this.style.display='none'">
        <p>A luxurious retreat in Siem Reap. Authentic Khmer hospitality, stunning pools and elegant rooms — steps from Angkor Wat.</p>
        <div class="ft-soc">
          <a href="${c.facebook}" target="_blank"><i class="fab fa-facebook-f"></i></a>
          <a href="${c.instagram}" target="_blank"><i class="fab fa-instagram"></i></a>
          <a href="${c.whatsapp}" target="_blank"><i class="fab fa-whatsapp"></i></a>
          <a href="${c.telegram}" target="_blank"><i class="fab fa-telegram"></i></a>
        </div>
      </div>
      <div class="ft-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="../index.html">Home</a></li>
          <li><a href="rooms.html">Rooms &amp; Suites</a></li>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="booking.html">Book Now</a></li>
        </ul>
      </div>
      <div class="ft-col">
        <h4>Contact</h4>
        <div class="ft-cr"><i class="fas fa-map-marker-alt"></i>${c.address}</div>
        <div class="ft-cr"><i class="fas fa-phone"></i><a href="${c.phone1Href}">${c.phone1}</a></div>
        <div class="ft-cr"><i class="fas fa-phone"></i><a href="${c.phone2Href}">${c.phone2}</a></div>
        <div class="ft-cr"><i class="fas fa-envelope"></i><a href="mailto:${c.email}">${c.email}</a></div>
        <div class="ft-cr"><i class="fas fa-clock"></i>Check-in ${c.checkin} · Check-out ${c.checkout}</div>
      </div>
    </div>
    <div class="ft-bot">
      <p>&copy; ${c.copyright} ${SITE.name}. All Rights Reserved.</p>
      <div class="ft-bot-links"><a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a></div>
    </div>
  </div>`;
}

function initHero(){
  const slides=document.querySelectorAll('.hero-slide'); if(!slides.length)return;
  let cur=0;
  const dots=document.querySelectorAll('.h-dot');
  function go(n){
    slides[cur].classList.remove('active'); dots[cur]?.classList.remove('active');
    cur=(n+slides.length)%slides.length;
    slides[cur].classList.add('active'); dots[cur]?.classList.add('active');
  }
  document.querySelector('.h-arr.prev')?.addEventListener('click',()=>go(cur-1));
  document.querySelector('.h-arr.next')?.addEventListener('click',()=>go(cur+1));
  dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
  setInterval(()=>go(cur+1),5500);
}

function initLightbox(){
  const lb=document.createElement('div'); lb.className='lb'; lb.id='lb';
  lb.innerHTML=`<button class="lb-close" onclick="closeLb()">&times;</button>
    <button class="lb-arr p" onclick="lbMove(-1)">&#8249;</button>
    <img class="lb-img" id="lb-img" src="" alt="">
    <button class="lb-arr n" onclick="lbMove(1)">&#8250;</button>
    <div class="lb-cnt" id="lb-cnt"></div>`;
  document.body.appendChild(lb);
  lb.addEventListener('click',e=>{if(e.target===lb)closeLb();});
  document.addEventListener('keydown',e=>{
    if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')closeLb();
    if(e.key==='ArrowLeft')lbMove(-1);
    if(e.key==='ArrowRight')lbMove(1);
  });
}
let _lbImgs=[],_lbIdx=0;
function openLb(imgs,idx){_lbImgs=imgs;_lbIdx=idx;_showLb();}
function _showLb(){
  document.getElementById('lb-img').src=_lbImgs[_lbIdx];
  document.getElementById('lb-cnt').textContent=`${_lbIdx+1} / ${_lbImgs.length}`;
  document.getElementById('lb').classList.add('open');
  document.body.style.overflow='hidden';
}
function lbMove(d){_lbIdx=(_lbIdx+d+_lbImgs.length)%_lbImgs.length;_showLb();}
function closeLb(){document.getElementById('lb').classList.remove('open');document.body.style.overflow='';}

function setLang(l){LANG.current=l;localStorage.setItem('khr_lang',l);location.reload();}

function todayStr(){return new Date().toISOString().split('T')[0];}
function tomorrowStr(){const d=new Date();d.setDate(d.getDate()+1);return d.toISOString().split('T')[0];}
function nightsCount(ci,co){const a=new Date(ci),b=new Date(co);return Math.max(1,Math.round((b-a)/86400000));}
function fmtUSD(n){return '$'+n.toFixed(2);}
function fmtKHR(n){return (Math.round(n)*4100).toLocaleString()+' ៛';}

/* ============================================================
   MY BOOKINGS — supports multiple bookings
   ============================================================ */
const MY_BOOKING_KEY = 'khr_my_bookings'; // now an ARRAY

function saveMyBooking(b) {
  const list = loadMyBookings();
  // avoid duplicate by id
  const exists = list.findIndex(x => x.id === b.id);
  if (exists >= 0) list[exists] = b; else list.push(b);
  localStorage.setItem(MY_BOOKING_KEY, JSON.stringify(list));
}

function loadMyBookings() {
  try {
    const raw = localStorage.getItem(MY_BOOKING_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    // support old single-booking format
    return Array.isArray(parsed) ? parsed : [parsed];
  } catch { return []; }
}

function loadMyBooking() { // keep backward compat
  const list = loadMyBookings();
  return list.length ? list[list.length - 1] : null;
}

function removeMyBooking(id) {
  if (!confirm('Remove this booking from your device?')) return;
  const list = loadMyBookings().filter(b => b.id !== id);
  localStorage.setItem(MY_BOOKING_KEY, JSON.stringify(list));
  location.reload();
}

function buildMyBookingBtn() {
  const list = loadMyBookings();
  if (!list.length) return;

  const fmtDate = d => { if(!d) return ''; const[y,m,dy]=d.split('-'); return `${dy}/${m}/${y}`; };
  const isIndex = !location.pathname.includes('/pages/');
  const prefix = isIndex ? 'pages/' : '';
  const total = list.reduce((s,b) => s + (+b.total_usd||0), 0);

  // ── Desktop button + dropdown ──
  const links = document.querySelector('.nav-links');
  if (links) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative;display:inline-block';

    const btn = document.createElement('button');
    btn.id = 'mb-btn';
    btn.innerHTML = `<i class="fas fa-ticket-alt"></i> My Booking${list.length > 1 ? ` <span style="background:#b89b5e;color:#fff;font-size:.55rem;border-radius:50%;width:16px;height:16px;display:inline-flex;align-items:center;justify-content:center;margin-left:2px">${list.length}</span>` : ''}`;
    btn.style.cssText = `background:#1a1a1a;color:#fff;border:none;padding:.5rem 1.1rem;font-size:.67rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;border-radius:3px;cursor:pointer;display:flex;align-items:center;gap:.45rem;font-family:'Lato',sans-serif;transition:background .26s ease;white-space:nowrap;`;
    btn.onmouseover = () => btn.style.background = '#b89b5e';
    btn.onmouseout  = () => { if(drop.style.display!=='block') btn.style.background='#1a1a1a'; };

    const drop = document.createElement('div');
    drop.id = 'mb-dropdown';
    drop.style.cssText = `position:absolute;top:calc(100% + 10px);right:0;width:320px;background:#fff;border:1px solid #e8e4dc;border-radius:3px;box-shadow:0 8px 40px rgba(0,0,0,.15);z-index:9999;display:none;overflow:hidden;max-height:80vh;overflow-y:auto;`;

    // Header
    let html = `<div style="background:#1a1a1a;padding:.85rem 1.1rem;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:1">
      <span style="font-family:'Playfair Display',serif;font-size:.9rem;color:#fff;font-weight:400"><i class="fas fa-ticket-alt" style="color:#b89b5e;margin-right:6px"></i>My Bookings (${list.length})</span>
      <span style="font-size:.58rem;letter-spacing:.12em;text-transform:uppercase;color:#b89b5e;border:1px solid rgba(184,155,94,.3);padding:.2rem .55rem;border-radius:2px">CONFIRMED</span>
    </div>`;

    // Each booking card
    list.forEach((b, i) => {
      html += `
      <div style="padding:1rem;${i < list.length-1 ? 'border-bottom:2px solid #f0ede6;' : ''}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:.5rem">
          <span style="font-size:.58rem;letter-spacing:.18em;text-transform:uppercase;color:#b89b5e;font-weight:700">Room ${i+1}</span>
          <span style="font-size:.58rem;color:#aaa;letter-spacing:.1em">${b.id}</span>
        </div>
        <div style="font-size:.88rem;font-family:'Playfair Display',serif;color:#1a1a1a;margin-bottom:.6rem;line-height:1.3">${b.room_name}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.35rem;margin-bottom:.7rem">
          <div style="background:#f7f7f5;padding:.45rem .6rem;border-radius:3px">
            <div style="font-size:.52rem;letter-spacing:.12em;text-transform:uppercase;color:#bbb;margin-bottom:.1rem">Check-in</div>
            <div style="font-size:.76rem;font-weight:700;color:#1a1a1a">${fmtDate(b.checkin)}</div>
          </div>
          <div style="background:#f7f7f5;padding:.45rem .6rem;border-radius:3px">
            <div style="font-size:.52rem;letter-spacing:.12em;text-transform:uppercase;color:#bbb;margin-bottom:.1rem">Check-out</div>
            <div style="font-size:.76rem;font-weight:700;color:#1a1a1a">${fmtDate(b.checkout)}</div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:.74rem;padding:.35rem 0;border-top:1px solid #f5f2ed"><span style="color:#888">Nights</span><span style="font-weight:700;color:#1a1a1a">${b.nights}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:.74rem;padding:.35rem 0;border-top:1px solid #f5f2ed"><span style="color:#888">Guests</span><span style="font-weight:700;color:#1a1a1a">${b.adults} Adult${b.adults>1?'s':''}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:.74rem;padding:.35rem 0;border-top:1px solid #f5f2ed"><span style="color:#888">Payment</span><span style="font-weight:700;color:#1a1a1a">${b.payment==='card'?'Credit Card':'ABA KHQR'}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:.8rem;padding:.4rem 0;border-top:1px solid #f5f2ed"><span style="font-weight:700;color:#1a1a1a">Total Paid</span><span style="font-weight:700;color:#b89b5e">$${(+b.total_usd).toFixed(2)}</span></div>
        <button onclick="removeMyBooking('${b.id}')" style="margin-top:.6rem;width:100%;background:#fff;color:#aaa;border:1px solid #e8e4dc;padding:.45rem;font-size:.62rem;font-family:'Lato',sans-serif;border-radius:3px;cursor:pointer;transition:all .2s;letter-spacing:.1em;text-transform:uppercase" onmouseover="this.style.borderColor='#c0392b';this.style.color='#c0392b'" onmouseout="this.style.borderColor='#e8e4dc';this.style.color='#aaa'">
          <i class="fas fa-times"></i> Remove
        </button>
      </div>`;
    });

    // Footer total if multiple bookings
    if (list.length > 1) {
      html += `<div style="background:#f7f7f5;padding:.85rem 1.1rem;display:flex;justify-content:space-between;align-items:center;border-top:2px solid #e8e4dc;position:sticky;bottom:0">
        <span style="font-size:.68rem;font-weight:700;color:#1a1a1a;letter-spacing:.05em">${list.length} Rooms · Grand Total</span>
        <span style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#b89b5e">$${total.toFixed(2)}</span>
      </div>`;
    }

    drop.innerHTML = html;

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = drop.style.display === 'block';
      drop.style.display = isOpen ? 'none' : 'block';
      btn.style.background = isOpen ? '#1a1a1a' : '#b89b5e';
    });
    document.addEventListener('click', () => { drop.style.display='none'; btn.style.background='#1a1a1a'; });
    drop.addEventListener('click', e => e.stopPropagation());

    wrap.appendChild(btn); wrap.appendChild(drop);
    links.appendChild(wrap);
  }

  // ── Mobile bottom sheet ──
  const mobLinks = document.querySelector('.mob-links');
  if (mobLinks) {
    // Button inside fullscreen menu
    const mobBtn = document.createElement('button');
    mobBtn.className = 'mob-my-booking-btn';
    mobBtn.innerHTML = `<i class="fas fa-ticket-alt" style="color:#b89b5e;font-size:1.4rem"></i> My Bookings${list.length > 1 ? ` <span style="background:#b89b5e;color:#fff;font-size:.6rem;border-radius:50%;width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center">${list.length}</span>` : ''}`;

    // Build bottom sheet overlay
    const overlay = document.createElement('div');
    overlay.className = 'mb-sheet-overlay';
    const sheet = document.createElement('div');
    sheet.className = 'mb-sheet';

    // Sheet header
    let sheetHTML = `
      <div class="mb-sheet-handle"></div>
      <div class="mb-sheet-head">
        <span><i class="fas fa-ticket-alt" style="color:#b89b5e;margin-right:6px"></i>My Bookings (${list.length})</span>
        <button class="mb-sheet-close" id="mb-sheet-close">&times;</button>
      </div>
      <div class="mb-sheet-body">`;

    // Each booking
    list.forEach((b, i) => {
      sheetHTML += `
        <div class="mb-booking-item">
          <div class="mb-item-id">Room ${i+1} · ${b.id}</div>
          <div class="mb-item-room">${b.room_name}</div>
          <div class="mb-item-dates">
            <div class="mb-date-box"><span class="mb-date-lbl">Check-in</span><span class="mb-date-val">${fmtDate(b.checkin)}</span></div>
            <div class="mb-date-box"><span class="mb-date-lbl">Check-out</span><span class="mb-date-val">${fmtDate(b.checkout)}</span></div>
          </div>
          <div class="mb-item-row"><span class="l">Nights</span><span class="r">${b.nights}</span></div>
          <div class="mb-item-row"><span class="l">Guests</span><span class="r">${b.adults} Adult${b.adults>1?'s':''}</span></div>
          <div class="mb-item-row"><span class="l">Payment</span><span class="r">${b.payment==='card'?'Credit Card':'ABA KHQR'}</span></div>
          <div class="mb-item-row total"><span class="l">Total Paid</span><span class="r">$${(+b.total_usd).toFixed(2)}</span></div>
          <button class="mb-remove-btn" onclick="removeMyBooking('${b.id}')"><i class="fas fa-times"></i> Remove This Booking</button>
        </div>`;
    });

    sheetHTML += `</div>`;

    // Grand total footer if multiple
    if (list.length > 1) {
      sheetHTML += `<div class="mb-sheet-footer"><span class="lbl">${list.length} Rooms · Grand Total</span><span class="amt">$${total.toFixed(2)}</span></div>`;
    }

    sheet.innerHTML = sheetHTML;
    overlay.appendChild(sheet);
    document.body.appendChild(overlay);

    // Open/close sheet
    function openSheet(){
      overlay.classList.add('open');
      setTimeout(()=>sheet.classList.add('open'),10);
      document.body.style.overflow='hidden';
    }
    function closeSheet(){
      sheet.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow='';
    }
    mobBtn.addEventListener('click', openSheet);
    overlay.addEventListener('click', e=>{ if(e.target===overlay) closeSheet(); });
    sheet.querySelector('#mb-sheet-close').addEventListener('click', closeSheet);

    mobLinks.insertBefore(mobBtn, mobLinks.firstChild);
  }
}

// buildMyBookingBtn is called manually per page after nav is ready
