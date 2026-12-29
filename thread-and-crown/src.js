const art = (bg, thread) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 900"><rect width="700" height="900" fill="${bg}"/><path d="M-20 650 C100 500 170 780 300 600 S500 450 730 600 M-30 700 C90 550 190 830 320 650 S530 500 730 650 M-20 750 C100 600 200 880 340 700 S540 550 730 700" fill="none" stroke="${thread}" stroke-width="24" stroke-linecap="round"/><circle cx="520" cy="270" r="125" fill="none" stroke="${thread}" stroke-width="18"/><path d="M410 270h220M520 160v220M442 192l156 156M598 192 442 348" stroke="${thread}" stroke-width="12" stroke-linecap="round"/></svg>`)}`;
const photos={hero:art('#ead7cb','#85586a'),hands:art('#d9c3b5','#69485b'),detail:art('#ebd6df','#945b78'),pink:art('#e8c4c8','#72465b'),soft:art('#d9d2c5','#6e7660')};
const path=location.pathname.replace(/\/$/,'')||'/'; const page=path.split('/').pop();
const nav=[['Home','/'],['Crochet shop','/services'],['Braiding','/gallery'],['Our story','/about'],['Contact & book','/contact']];
const demoData={
 services:[
  {icon:'✳',title:'Made-to-order crochet',description:'Handmade tops, bags and accessories, crafted in your chosen colours and size.',link:'/order-crochet',action:'Start a custom order'},
  {icon:'♧',title:'Ready-to-wear pieces',description:'One-of-a-kind crochet pieces, made slowly and ready for a new home.',link:'/order-crochet',action:'Ask about availability'},
  {icon:'♡',title:'Braiding appointments',description:'Protective styles with a comfortable, careful finish. Tell us the look you have in mind.',link:'/book-braiding',action:'Request a braid booking'}
 ],
 gallery:[
  {image:photos.soft,title:'Soft stitches',description:'Made slowly, worn often.',tag:'Crochet'},
  {image:photos.pink,title:'A little colour',description:'Choose the shade that feels like you.',tag:'Custom colour'},
  {image:photos.detail,title:'Thoughtful details',description:'Every loop has a purpose.',tag:'Texture'},
  {image:photos.hands,title:'Your next style',description:'Bring your ideas to the chair.',tag:'Braids'},
  {image:photos.hero,title:'Knotless braids',description:'A neat, lightweight protective style made for comfort.',tag:'Protective style'},
  {image:photos.detail,title:'Box braids',description:'Classic parting and a clean finish, tailored to your preferred length.',tag:'Classic'},
  {image:photos.pink,title:'Twist set',description:'Soft twists with a relaxed shape and easy everyday feel.',tag:'Twists'},
  {image:photos.soft,title:'Crochet accessory',description:'A small handmade detail to bring colour to your everyday look.',tag:'Accessory'}
 ],
 values:[
  {number:'01',title:'Made with care',description:'Every stitch and braid is approached with patience, comfort and attention to detail.'},
  {number:'02',title:'Personal by design',description:'You can choose colours, size, length and the little details that make a piece yours.'},
  {number:'03',title:'A warm experience',description:'Clear communication and a relaxed, welcoming process from first message to final finish.'}
 ],
 process:[
  {step:'01',title:'Share your idea',description:'Tell us the piece or style you have in mind, including colours, size or inspiration.'},
  {step:'02',title:'Confirm the details',description:'We will reply with availability, an estimated price and the next available timing.'},
  {step:'03',title:'Enjoy your finish',description:'Once confirmed, your piece is made or your appointment is prepared with care.'}
 ],
 contact:[
  {label:'Crochet orders',value:'Custom pieces and ready-made availability',link:'/order-crochet'},
  {label:'Braiding requests',value:'Choose a style and preferred appointment date',link:'/book-braiding'},
  {label:'Questions',value:'Ask about sizing, colours, timing or styling',link:'/get-in-touch'}
 ]
};
function header(){return `<header class="header wrap"><a class="brand" href="/">thread<span>&</span>crown</a><button class="menu-toggle" aria-label="Open menu">☰</button><nav>${nav.map(([n,u])=>`<a class="${path===u?'active':''}" href="${u}">${n}</a>`).join('')}</nav><div class="header-actions"><button class="account-trigger" data-account>My account</button><a class="button small" href="/book-braiding">Book braiding <span>↗</span></a></div></header>`}
function footer(){return `<footer class="footer wrap"><a class="brand" href="/">thread<span>&</span>crown</a><span>Handmade details, made to feel like you.</span><div>${nav.slice(1).map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}</div><small>© 2026 Thread & Crown · Made with care.</small></footer>`}
const serviceCards=demoData.services.map(service=>`<article class="service-card"><span class="icon">${service.icon}</span><h3>${service.title}</h3><p>${service.description}</p><a href="${service.link}">${service.action} <i>↗</i></a></article>`).join('');
const inspo=demoData.gallery.slice(0,4).map(item=>`<article><img src="${item.image}" alt="${item.title}"><h3>${item.title}</h3><p>${item.description}</p></article>`).join('');
function home() {
  return `${header()}
    <main>
      <section class="hero wrap">
        <div class="hero-copy">
          <p class="eyebrow">Made by hand, made for you</p>
          <h1>Lovely loops.<br>Beautiful braids.<br><em>Your kind of style.</em></h1>
          <p class="intro">A little colour, a lot of care, and pieces made to feel like you. Explore handmade crochet or find your next braiding appointment.</p>
          <div class="actions">
            <a class="button" href="/order-crochet">Order crochet <span>↗</span></a>
            <a class="text-link" href="/book-braiding">Book braiding →</a>
          </div>
          <p class="tiny">♡ Thoughtful work, one detail at a time.</p>
        </div>
        <div class="hero-image">
          <img src="${photos.hero}" alt="Warm crochet and braid inspired artwork">
          <span class="image-note">Made with<br><em>care in every detail</em></span>
        </div>
      </section>
      <div class="ribbon">
        <div>MADE BY HAND <b>✦</b> YOUR STYLE, YOUR WAY <b>✦</b> A LITTLE CARE IN EVERY DETAIL <b>✦</b> MADE BY HAND</div>
      </div>
      <section class="section wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">Find your kind of lovely</p>
            <h2>Made for your <em>everyday.</em></h2>
          </div>
          <p class="side-note">Choose a handmade piece<br>or a fresh style for your hair.</p>
        </div>
        <div class="services-grid">${serviceCards}</div>
      </section>
      <section class="section wrap work-preview">
        <div class="section-head">
          <div>
            <p class="eyebrow">Slow made, full of feeling</p>
            <h2>Little details. <em>Big personality.</em></h2>
          </div>
          <a class="text-link" href="/gallery">Explore braiding styles →</a>
        </div>
        <div class="feature-grid">
          <img src="${photos.hero}" alt="Handmade crochet inspired design">
          <img src="${photos.detail}" alt="Close view of crochet inspired design">
          <img src="${photos.pink}" alt="Soft colour and texture">
        </div>
        <div class="caption-row">
          <p><b>Made to be yours</b><br>Choose colours, fit and little details.</p>
          <p><b>Comfort comes first</b><br>A thoughtful, relaxed appointment.</p>
        </div>
      </section>
      <section class="section wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">A little inspiration</p>
            <h2>Made with <em>intention.</em></h2>
          </div>
          <a class="text-link" href="/crochet-collection">See the crochet collection →</a>
        </div>
        <div class="inspo-grid">${inspo}</div>
      </section>
      <section class="testimonials">
        <div class="wrap">
          <p class="eyebrow">Made with care, remembered</p>
          <h2>Come for the style.<br><em>Stay for the feeling.</em></h2>
          <div class="quote-grid">
            <blockquote>“The finish was so neat and I felt comfortable the whole time.”<b>— Happy client</b></blockquote>
            <blockquote>“My crochet piece came out exactly how I imagined it.”<b>— Crochet customer</b></blockquote>
            <blockquote>“Such a warm welcome, and so much care in the details.”<b>— Studio guest</b></blockquote>
          </div>
        </div>
      </section>
      <section class="section wrap visit-row">
        <div>
          <p class="eyebrow">Let’s make something lovely</p>
          <h2>Your next look<br>starts <em>here.</em></h2>
          <p>Tell us what you have in mind.<br>We’ll help with the next step.</p>
          <a class="button outline" href="/get-in-touch">Get in touch ↗</a>
        </div>
        <div class="hours">
          <h3>✿ &nbsp; Ways to order</h3>
          <p><span>Handmade crochet</span><span>Custom or ready-made</span></p>
          <p><span>Braiding</span><span>By appointment</span></p>
          <p><span>Questions</span><span>We’re happy to help</span></p>
        </div>
      </section>
      <section class="cta">
        <p class="eyebrow">A little something made for you</p>
        <h2>Ready to make it <em>yours?</em></h2>
        <p>Place a crochet order or request a braiding appointment.</p>
        <a class="button light" href="/get-in-touch">Let’s get started ↗</a>
      </section>
    </main>
    ${footer()}`;
}

function pageHero(kicker, title, copy, image) {
  return `${header()}
    <main>
      <section class="inner-hero wrap">
        <div>
          <p class="eyebrow">${kicker}</p>
          <h1>${title}</h1>
          <p class="intro">${copy}</p>
        </div>
        <img src="${image}" alt="Thread & Crown handmade work">
      </section>`;
}

function crochetGallery() {
  return `<div class="gallery-grid crochet-gallery">
    ${demoData.gallery
      .filter(item => ['Crochet', 'Custom colour', 'Texture', 'Accessory'].includes(item.tag))
      .map(item => `
        <article>
          <img src="${item.image}" alt="${item.title}">
          <span class="gallery-tag">${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `).join('')}
  </div>`;
}

function crochetOrderForm() {
  return `<form class="contact-form order-form" id="order-form">
    <h2 class="form-heading" id="order">Place a crochet order</h2>
    <label>
      What would you like?
      <select required name="product">
        <option value="">Choose an item</option>
        <option>Custom crochet top</option>
        <option>Custom crochet bag</option>
        <option>Custom crochet accessory</option>
        <option>Ready-made piece</option>
        <option>Other crochet item</option>
      </select>
    </label>
    <div class="field-row">
      <label>
        Size or measurements
        <input name="size" maxlength="120" placeholder="e.g. medium or your measurements">
      </label>
      <label>
        Quantity
        <input required type="number" name="quantity" min="1" max="10" value="1">
      </label>
    </div>
    <label>
      Colour or style
      <input name="colour" maxlength="120" placeholder="Your preferred colours or inspiration">
    </label>
    <label>
      Phone number
      <input required type="tel" name="phone" placeholder="Your best contact number">
    </label>
    <label>
      Order details
      <textarea name="notes" rows="4" maxlength="1200" placeholder="Tell us what you have in mind"></textarea>
    </label>
    <button class="button" type="submit">Send order request ↗</button>
    <p class="form-msg" aria-live="polite"></p>
    <p class="tiny">We’ll confirm the price and timeframe with you before making the piece.</p>
  </form>`;
}

function braidBookingForm() {
  return `<form class="contact-form" id="booking-form">
    <h2 class="form-heading">Request a braiding appointment</h2>
    <label>
      Braiding style
      <select required name="service">
        <option value="">Choose a style</option>
        <option>Knotless braids</option>
        <option>Box braids</option>
        <option>Cornrows</option>
        <option>Twists</option>
        <option>Other / not sure yet</option>
      </select>
    </label>
    <div class="field-row">
      <label>
        Preferred date
        <input required type="date" name="booking_date">
      </label>
      <label>
        Preferred time
        <input required type="time" name="booking_time">
      </label>
    </div>
    <label>
      Phone number
      <input required type="tel" name="phone" placeholder="Your best contact number">
    </label>
    <label>
      Style details
      <textarea name="notes" rows="3" placeholder="Length, colour, inspiration or anything we should know"></textarea>
    </label>
    <button class="button" type="submit">Request this appointment ↗</button>
    <p class="form-msg" aria-live="polite"></p>
    <p class="tiny">Your request is not confirmed until we reply.</p>
  </form>`;
}

function services() {
  return `${pageHero(
    'Handmade, with your details',
    'Crochet made for <em>you.</em>',
    'Choose a ready-made piece or tell us about the custom item you would love.',
    photos.hero
  )}
      <section class="section wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">Crochet services</p>
            <h2>Made for the way <em>you live.</em></h2>
          </div>
          <p class="side-note">Choose a piece, share the details,<br>and we’ll make it personal.</p>
        </div>
        <div class="services-grid services-grid-two">
          ${demoData.services.slice(0, 2).map(service => `
            <article class="service-card">
              <span class="icon">${service.icon}</span>
              <h3>${service.title}</h3>
              <p>${service.description}</p>
              <a href="${service.link}">${service.action} <i>↗</i></a>
            </article>
          `).join('')}
        </div>
        <div class="process-grid">
          ${demoData.process.map(item => `
            <article>
              <span>${item.step}</span>
              <h3>${item.title}</h3>
              <p>${item.description}</p>
            </article>
          `).join('')}
        </div>
        <div class="section-head">
          <div>
            <p class="eyebrow">Made by hand</p>
            <h2>More crochet <em>inspiration.</em></h2>
          </div>
        </div>
        ${crochetGallery()}
        <div class="price-note">
          <h2>Have a piece in mind?</h2>
          <p>Share the item, size, colours and any details. We’ll reply to confirm availability, pricing and timing before your order is accepted.</p>
          <a class="button" href="/order-crochet">Start an order ↗</a>
        </div>
        ${crochetOrderForm()}
      </section>
      <section class="section wrap account-bookings" id="my-orders" hidden></section>
    </main>
    ${footer()}`;
}

function gallery() {
  return `${pageHero(
    'Your hair, your way',
    'Braiding styles for <em>you.</em>',
    'Explore a few ideas, then request an appointment and tell us the style you have in mind.',
    photos.detail
  )}
      <section class="section wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">The inspiration gallery</p>
            <h2>Find your next <em>look.</em></h2>
          </div>
          <p class="side-note">Save a style idea, then share it<br>when you request a booking.</p>
        </div>
        <div class="gallery-grid braid-gallery">
          ${demoData.gallery
            .filter(item => ['Braids', 'Protective style', 'Classic', 'Twists'].includes(item.tag))
            .map(item => `
              <article>
                <img src="${item.image}" alt="${item.title}">
                <span class="gallery-tag">${item.tag}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
              </article>
            `).join('')}
        </div>
        <div class="price-note">
          <h2>Ready for a fresh style?</h2>
          <p>Share your preferred braid style and a date that works. We’ll reply to confirm availability and appointment details.</p>
          <a class="button" href="/book-braiding">Request a braid booking ↗</a>
        </div>
      </section>
    </main>
    ${footer()}`;
}

function about() {
  return `${pageHero(
    'A lovely place to land',
    'Made by hand, <em>with heart.</em>',
    'Thread & Crown brings crochet and braiding together in one warm, personal space.',
    photos.hands
  )}
      <section class="section wrap about-copy">
        <p class="eyebrow">The heart behind the work</p>
        <h2>Personal style should feel like <em>you.</em></h2>
        <p>We believe the best pieces carry a little of the person who wears them. Crochet is made slowly, with care in the fit, colour and finish. Braiding appointments are welcoming, considered and centred on your comfort.</p>
        <p>Whether you have a clear idea or want help choosing, you can share what you have in mind and we’ll work through the details together.</p>
        <a class="button" href="/crochet-collection">Explore crochet ↗</a>
      </section>
      <section class="section wrap values-grid">
        ${demoData.values.map(item => `
          <article>
            <span>${item.number}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </article>
        `).join('')}
      </section>
      <section class="section wrap about-quote">
        <p class="eyebrow">Our approach</p>
        <h2>“The details are not extra.<br><em>They are the whole point.”</em></h2>
        <p>From the first colour choice to the final finish, every part of the experience is designed to feel personal and considered.</p>
      </section>
    </main>
    ${footer()}`;
}

function contact() {
  return `${pageHero(
    'We’d love to hear from you',
    'Let’s make a little <em>time for you.</em>',
    'Sign in to send a braiding appointment request and keep track of your requests.',
    photos.pink
  )}
      <section class="section wrap contact-layout">
        <div>
          <p class="eyebrow">Find your happy place</p>
          <h2>Tell us what you <em>have in mind.</em></h2>
          <p>Choose a braid style and a date that suits you. We’ll reply to confirm your appointment details.</p>
          <p><a class="text-link" href="/order-crochet">Looking for crochet? Place an order ↗</a></p>
          <div class="hours">
            <h3>✿ &nbsp; Booking notes</h3>
            <p><span>Appointment</span><span>Request required</span></p>
            <p><span>Style</span><span>Tell us your idea</span></p>
            <p><span>Confirmation</span><span>We’ll contact you</span></p>
          </div>
        </div>
        ${braidBookingForm()}
      </section>
      <section class="section wrap contact-options">
        ${demoData.contact.map(item => `
          <article>
            <p class="eyebrow">${item.label}</p>
            <h3>${item.value}</h3>
            <a class="text-link" href="${item.link}">Learn more →</a>
          </article>
        `).join('')}
      </section>
      <section class="section wrap account-bookings" id="my-bookings" hidden></section>
    </main>
    ${footer()}`;
}

function orderCrochet() {
  return `${pageHero(
    'Handmade, with your details',
    'Place a crochet <em>order.</em>',
    'Tell us about the piece you have in mind. We’ll confirm availability, pricing and timing before accepting your order.',
    photos.hero
  )}
      <section class="section wrap">
        <div class="price-note">
          <h2>Made to feel like yours</h2>
          <p>Share the item, size, colours and any details that will help us understand your idea.</p>
        </div>
        ${crochetOrderForm()}
      </section>
      <section class="section wrap account-bookings" id="my-orders" hidden></section>
    </main>
    ${footer()}`;
}

function bookBraiding() {
  return `${pageHero(
    'Your hair, your way',
    'Request a braiding <em>appointment.</em>',
    'Choose a style and a date that suits you. We’ll reply to confirm your appointment details.',
    photos.detail
  )}
      <section class="section wrap contact-layout">
        <div>
          <p class="eyebrow">A comfortable, considered appointment</p>
          <h2>Tell us the style you <em>have in mind.</em></h2>
          <p>Share your preferred style, date and any details that will help us prepare. Your request is not confirmed until the studio replies.</p>
          <div class="hours">
            <h3>✿ &nbsp; Booking notes</h3>
            <p><span>Appointment</span><span>Request required</span></p>
            <p><span>Style</span><span>Tell us your idea</span></p>
            <p><span>Confirmation</span><span>We’ll contact you</span></p>
          </div>
          <p><a class="text-link" href="/get-in-touch">Have a question? Get in touch →</a></p>
        </div>
        ${braidBookingForm()}
      </section>
      <section class="section wrap account-bookings" id="my-bookings" hidden></section>
    </main>
    ${footer()}`;
}

function crochetCollection() {
  return `${pageHero(
    'Slow made, full of feeling',
    'The crochet <em>collection.</em>',
    'Browse handmade details and find inspiration for your own colours, fit and style.',
    photos.soft
  )}
      <section class="section wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">Made by hand</p>
            <h2>Little details. <em>Big personality.</em></h2>
          </div>
          <p class="side-note">Every piece is made with<br>care and attention.</p>
        </div>
        ${crochetGallery()}
        <div class="price-note">
          <h2>Have an idea of your own?</h2>
          <p>Tell us about the item, size and colours you have in mind.</p>
          <a class="button" href="/order-crochet">Order crochet ↗</a>
        </div>
      </section>
    </main>
    ${footer()}`;
}

function getInTouch() {
  return `${pageHero(
    'We’d love to hear from you',
    'Let’s make something <em>lovely.</em>',
    'Choose the kind of help you need and we’ll take you to the right place.',
    photos.pink
  )}
      <section class="section wrap contact-options">
        <article>
          <p class="eyebrow">Crochet orders</p>
          <h3>Custom pieces and ready-made availability</h3>
          <a class="text-link" href="/order-crochet">Ask about a crochet piece →</a>
        </article>
        <article>
          <p class="eyebrow">Braiding requests</p>
          <h3>Choose a style and preferred appointment date</h3>
          <a class="text-link" href="/book-braiding">Request a braid appointment →</a>
        </article>
        <article>
          <p class="eyebrow">Our story</p>
          <h3>Learn more about the care behind the work</h3>
          <a class="text-link" href="/about">Get to know Thread & Crown →</a>
        </article>
      </section>
    </main>
    ${footer()}`;
}

const pageRenderers = {
  services,
  gallery,
  about,
  contact,
  'order-crochet': orderCrochet,
  'book-braiding': bookBraiding,
  'crochet-collection': crochetCollection,
  'get-in-touch': getInTouch
};
document.querySelector('#app').innerHTML = (pageRenderers[page] || home)();
document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.header nav').classList.toggle('open'));
document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="account-modal" hidden><section class="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><button class="modal-close" type="button" aria-label="Close">×</button><p class="eyebrow">Thread & Crown</p><h2 id="account-title">Your little space.</h2><p class="modal-intro">Sign in or create a private account to request and manage your appointments.</p><div id="account-content"></div><p class="account-message" aria-live="polite"></p></section></div>`);
const modal=document.querySelector('#account-modal'),accountContent=document.querySelector('#account-content'),accountMessage=document.querySelector('.account-message');let supabaseConfig=null,session=readSession(),authMode='signin';
const recoveryParams=new URLSearchParams(location.hash.replace(/^#/,'')||location.search.slice(1));if(recoveryParams.get('type')==='recovery'&&recoveryParams.get('access_token')){saveSession({access_token:recoveryParams.get('access_token'),refresh_token:recoveryParams.get('refresh_token')||''});authMode='newpassword';history.replaceState(null,'',location.pathname+location.search)}
function readSession(){try{return JSON.parse(localStorage.getItem('tc_session')||'null')}catch{return null}}
function saveSession(value){session=value;if(value)localStorage.setItem('tc_session',JSON.stringify(value));else localStorage.removeItem('tc_session')}
function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function loadConfig(){try{const r=await fetch('/api/config');supabaseConfig=await r.json()}catch{supabaseConfig={configured:false}}}
async function refreshSession(){if(!session?.refresh_token||!supabaseConfig?.configured)return false;try{const r=await fetch(`${supabaseConfig.url}/auth/v1/token?grant_type=refresh_token`,{method:'POST',headers:{apikey:supabaseConfig.anonKey,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:session.refresh_token})});if(!r.ok){saveSession(null);return false}saveSession(await r.json());return true}catch{return false}}
async function api(path,options={}){if(!supabaseConfig?.configured)throw new Error('Accounts are not connected yet. The studio database still needs to be set up.');const headers={'Content-Type':'application/json',...(options.headers||{})};if(session?.access_token)headers.Authorization=`Bearer ${session.access_token}`;let r=await fetch(path,{...options,headers});if(r.status===401&&await refreshSession()){headers.Authorization=`Bearer ${session.access_token}`;r=await fetch(path,{...options,headers})}const result=await r.json().catch(()=>({}));if(!r.ok)throw new Error(result.error||result.message||'Something went wrong. Please try again.');return result}
function showAccount(){modal.hidden=false;accountMessage.textContent='';renderAccount()}
function closeAccount(){modal.hidden=true}
document.querySelectorAll('[data-account]').forEach(b=>b.addEventListener('click',showAccount));modal.querySelector('.modal-close').addEventListener('click',closeAccount);modal.addEventListener('click',e=>{if(e.target===modal)closeAccount()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAccount()});
function renderAuthForm(){const needsPassword=authMode!=='reset';accountContent.innerHTML=`<form class="auth-form" id="auth-form">${authMode==='signup'?'<label>Your name<input name="full_name" autocomplete="name" required></label>':''}${['newpassword'].includes(authMode)?'':'<label>Email address<input type="email" name="email" autocomplete="email" required></label>'}${needsPassword?`<label>${authMode==='newpassword'?'New password':'Password'}<input type="password" name="password" autocomplete="${authMode==='signin'?'current-password':'new-password'}" minlength="8" required></label>`:''}<button class="button" type="submit">${authMode==='signin'?'Sign in':authMode==='signup'?'Create account':authMode==='newpassword'?'Save new password':'Send reset link'} ↗</button></form><p class="auth-switch">${authMode==='signin'?`New here? <button type="button" data-auth-switch="signup">Create an account</button><br>Forgot your password? <button type="button" data-auth-switch="reset">Reset it</button>`:authMode==='signup'?`Already have an account? <button type="button" data-auth-switch="signin">Sign in</button>`:authMode==='newpassword'?'Choose a new password for your account.':`Remembered it? <button type="button" data-auth-switch="signin">Back to sign in</button>`}</p>`;accountContent.querySelector('[data-auth-switch]')?.addEventListener('click',e=>{authMode=e.currentTarget.dataset.authSwitch;accountMessage.textContent='';renderAuthForm()});accountContent.querySelector('#auth-form').addEventListener('submit',submitAuth)}
async function submitAuth(e){e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));const button=e.currentTarget.querySelector('button[type=submit]');button.disabled=true;accountMessage.textContent='One moment…';try{if(!supabaseConfig?.configured)throw new Error('Account sign-in is not connected yet. Supabase setup is still needed.');if(authMode==='reset'){const r=await fetch(`${supabaseConfig.url}/auth/v1/recover`,{method:'POST',headers:{apikey:supabaseConfig.anonKey,'Content-Type':'application/json'},body:JSON.stringify({email:data.email,redirect_to:location.origin})});const result=await r.json().catch(()=>({}));if(!r.ok)throw new Error(result.msg||result.message||'Could not send a password reset link.');accountMessage.textContent='If an account exists for that email, a reset link is on its way.';return}if(authMode==='newpassword'){const r=await fetch(`${supabaseConfig.url}/auth/v1/user`,{method:'PUT',headers:{apikey:supabaseConfig.anonKey,Authorization:`Bearer ${session.access_token}`,'Content-Type':'application/json'},body:JSON.stringify({password:data.password})});const result=await r.json().catch(()=>({}));if(!r.ok)throw new Error(result.msg||result.message||'Could not update the password. Request a new reset link.');saveSession(null);authMode='signin';renderAuthForm();accountMessage.textContent='Password updated. Sign in with your new password.';return}let r;if(authMode==='signup'){r=await fetch(`${supabaseConfig.url}/auth/v1/signup`,{method:'POST',headers:{apikey:supabaseConfig.anonKey,'Content-Type':'application/json'},body:JSON.stringify({email:data.email,password:data.password,data:{full_name:data.full_name}})});const result=await r.json();if(!r.ok)throw new Error(result.msg||result.message||result.error_description||'Could not create your account.');if(!result.access_token){accountMessage.textContent='Account created. Check your email to confirm, then sign in here.';authMode='signin';renderAuthForm();return}saveSession(result);accountMessage.textContent='Your account is ready.'}else{r=await fetch(`${supabaseConfig.url}/auth/v1/token?grant_type=password`,{method:'POST',headers:{apikey:supabaseConfig.anonKey,'Content-Type':'application/json'},body:JSON.stringify({email:data.email,password:data.password})});const result=await r.json();if(!r.ok)throw new Error(result.msg||result.message||result.error_description||'Email or password did not match.');saveSession(result)}await renderAccount()}catch(err){accountMessage.textContent=err.message}finally{button.disabled=false}}
async function renderAccount(){if(authMode==='newpassword'){renderAuthForm();return}if(!session?.access_token){renderAuthForm();return}const user=session.user||{};accountContent.innerHTML=`<div class="signed-in"><p>Signed in as <b>${esc(user.email||'')}</b></p><button class="text-button" id="sign-out" type="button">Sign out</button></div><div id="booking-list"><p class="muted">Loading your bookings…</p></div><div id="order-list"><p class="muted">Loading your orders…</p></div><div id="owner-panel"></div>`;accountContent.querySelector('#sign-out').addEventListener('click',async()=>{try{if(supabaseConfig?.configured)await fetch(`${supabaseConfig.url}/auth/v1/logout`,{method:'POST',headers:{apikey:supabaseConfig.anonKey,Authorization:`Bearer ${session.access_token}`}})}catch{}saveSession(null);accountMessage.textContent='Signed out.';renderAccount()});try{const bookings=await api('/api/bookings');accountContent.querySelector('#booking-list').innerHTML=`<h3 class="account-subhead">Your bookings</h3>${bookings.length?bookings.map(b=>`<article class="booking-row"><div><b>${esc(b.service)}</b><span>${esc(b.booking_date)} at ${esc(String(b.booking_time).slice(0,5))}</span><small class="status status-${esc(b.status)}">${esc(b.status)}</small>${b.notes?`<p>${esc(b.notes)}</p>`:''}</div>${b.status==='pending'?`<button class="text-button cancel-booking" data-id="${esc(b.id)}">Cancel</button>`:''}</article>`).join(''):'<p class="muted">No bookings yet. Your next appointment request can start here.</p>'}`;accountContent.querySelectorAll('.cancel-booking').forEach(b=>b.addEventListener('click',()=>cancelBooking(b.dataset.id)))}catch(err){accountContent.querySelector('#booking-list').innerHTML=`<p class="form-msg">${esc(err.message)}</p>`}try{const orders=await api('/api/orders');accountContent.querySelector('#order-list').innerHTML=`<h3 class="account-subhead">Your crochet orders</h3>${orders.length?orders.map(o=>`<article class="booking-row"><div><b>${esc(o.product)}</b><span>Quantity ${esc(o.quantity)}${o.size?` · ${esc(o.size)}`:''}${o.colour?` · ${esc(o.colour)}`:''}</span><small class="status status-${esc(o.status)}">${esc(o.status)}</small>${o.notes?`<p>${esc(o.notes)}</p>`:''}</div></article>`).join(''):'<p class="muted">No crochet orders yet.</p>'}`}catch(err){accountContent.querySelector('#order-list').innerHTML=`<p class="form-msg">${esc(err.message)}</p>`}if(user.email){try{const result=await api('/api/admin',{method:'GET'});if(result?.isOwner)renderOwner(result.bookings,result.orders||[])}catch{}}
}
async function cancelBooking(id){if(!confirm('Cancel this appointment request?'))return;try{await api('/api/bookings',{method:'DELETE',body:JSON.stringify({id})});accountMessage.textContent='Your request was cancelled.';await renderAccount()}catch(err){accountMessage.textContent=err.message}}
function renderOwner(bookings,orders=[]){const panel=accountContent.querySelector('#owner-panel');panel.innerHTML=`<div class="owner-heading"><div><p class="eyebrow">Private studio dashboard</p><h3 class="account-subhead">Appointment requests</h3></div><span>${bookings.length} total</span></div>${bookings.length?bookings.map(b=>`<article class="booking-row owner-booking"><div><b>${esc(b.service)} · ${esc(b.customer_name||b.customer_email||'Client')}</b><span>${esc(b.booking_date)} at ${esc(String(b.booking_time).slice(0,5))} · ${esc(b.phone||'')}</span><small class="status status-${esc(b.status)}">${esc(b.status)}</small>${b.notes?`<p>${esc(b.notes)}</p>`:''}</div><div class="owner-actions">${b.status==='pending'?`<button class="text-button" data-admin-kind="booking" data-admin-status="confirmed" data-id="${esc(b.id)}">Confirm</button>`:''}<button class="text-button" data-admin-kind="booking" data-admin-status="cancelled" data-id="${esc(b.id)}">${b.status==='pending'?'Decline':'Cancel'}</button></div></article>`).join(''):'<p class="muted">No braiding appointment requests yet.</p>'}<div class="owner-heading"><div><p class="eyebrow">Customer orders</p><h3 class="account-subhead">Crochet requests</h3></div><span>${orders.length} total</span></div>${orders.length?orders.map(o=>`<article class="booking-row owner-booking"><div><b>${esc(o.product)} · ${esc(o.customer_name||o.customer_email||'Client')}</b><span>Qty ${esc(o.quantity)}${o.size?` · ${esc(o.size)}`:''}${o.colour?` · ${esc(o.colour)}`:''} · ${esc(o.phone||'')}</span><small class="status status-${esc(o.status)}">${esc(o.status)}</small>${o.notes?`<p>${esc(o.notes)}</p>`:''}</div><div class="owner-actions">${o.status==='pending'?`<button class="text-button" data-admin-kind="order" data-admin-status="confirmed" data-id="${esc(o.id)}">Confirm</button>`:''}<button class="text-button" data-admin-kind="order" data-admin-status="cancelled" data-id="${esc(o.id)}">${o.status==='pending'?'Decline':'Cancel'}</button></div></article>`).join(''):'<p class="muted">No crochet orders yet.</p>'}<section class="owner-gallery"><h3 class="account-subhead">Our work photos</h3><form class="photo-upload-form" id="photo-upload-form"><label>Choose photos<input type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple required></label><label>Photo category<select name="category" required><option value="crochet">Crochet</option><option value="braids">Braids</option></select></label><label>Photo description<input name="alt_text" maxlength="120" placeholder="e.g. Rose crochet tote"></label><button class="button" type="submit">Add to Our Work ↗</button><p class="form-msg" id="photo-upload-msg">JPG, PNG or WebP. Choose Crochet or Braids; photos appear in that public gallery section.</p></form><div class="owner-photo-list" id="owner-photo-list"></div></section>`;panel.querySelectorAll('[data-admin-status]').forEach(button=>button.addEventListener('click',async()=>{try{await api('/api/admin',{method:'PATCH',body:JSON.stringify({id:button.dataset.id,status:button.dataset.adminStatus,kind:button.dataset.adminKind||"booking"})});accountMessage.textContent='Booking updated.';await renderAccount()}catch(err){accountMessage.textContent=err.message}}));loadOwnerPhotos();panel.querySelector('#photo-upload-form').addEventListener('submit',uploadPhotos)}
let publicPhotos=[];
function applyGalleryPhotos(){
 if(!publicPhotos.length)return;
 const urls=publicPhotos;
 const hero=document.querySelector('.hero-image img');
 if(hero){hero.src=urls[0].photo_url;hero.alt=urls[0].alt_text||'Thread & Crown handmade work'}
 document.querySelectorAll('.feature-grid img,.inspo-grid img').forEach((img,i)=>{const photo=urls[i%urls.length];img.src=photo.photo_url;img.alt=photo.alt_text||'Thread & Crown handmade work'});
 const category=path==='/services'||path==='/crochet-collection'?'crochet':path==='/gallery'?'braids':null;
 if(category){
  const grid=document.querySelector(category==='crochet'?'.crochet-gallery':'.braid-gallery');
  const matching=urls.filter(p=>(p.category||'crochet')===category);
  if(grid&&matching.length)grid.innerHTML=matching.map(p=>`<article><img src="${esc(p.photo_url)}" alt="${esc(p.alt_text)}"><span class="gallery-tag">${category==='braids'?'Braids':'Crochet'}</span><h3>${esc(p.alt_text)}</h3></article>`).join('');
  const heroImage=document.querySelector('.inner-hero img');
  if(heroImage&&matching.length)heroImage.src=matching[0].photo_url;
 }
}
async function loadPublicPhotos(){try{const r=await fetch('/api/photos');if(!r.ok)return;publicPhotos=await r.json();applyGalleryPhotos()}catch{}}
async function optimizePhoto(file){const bitmap=await createImageBitmap(file),scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.82));if(!blob)throw new Error('This image could not be prepared.');if(blob.size>3*1024*1024)throw new Error('Choose a smaller image (under 3 MB after compression).');const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(new Error('This image could not be read.'));reader.readAsDataURL(blob)});return{data,type:'image/jpeg'}}
async function uploadPhotos(e){e.preventDefault();const form=e.currentTarget,files=[...form.elements.photos.files],msg=form.querySelector('#photo-upload-msg'),button=form.querySelector('button[type=submit]'),description=form.elements.alt_text.value.trim()||'Thread & Crown handmade work',category=form.elements.category.value;button.disabled=true;try{for(let i=0;i<files.length;i++){msg.textContent=`Preparing photo ${i+1} of ${files.length}…`;const image=await optimizePhoto(files[i]);msg.textContent=`Uploading photo ${i+1} of ${files.length}…`;await api('/api/photos',{method:'POST',body:JSON.stringify({...image,alt_text:description,category})})}form.reset();msg.textContent='Photos added to Our Work.';await loadPublicPhotos();await loadOwnerPhotos()}catch(err){msg.textContent=err.message}finally{button.disabled=false}}
async function loadOwnerPhotos(){const list=accountContent.querySelector('#owner-photo-list');if(!list)return;try{const r=await fetch('/api/photos');const photos=r.ok?await r.json():[];list.innerHTML=photos.length?photos.map(p=>`<article class="owner-photo"><img src="${esc(p.photo_url)}" alt="${esc(p.alt_text)}"><span>${esc(p.alt_text)} · ${p.category==='braids'?'Braids':'Crochet'}</span><button class="text-button" type="button" data-photo-delete="${esc(p.id)}">Remove</button></article>`).join(''):'<p class="muted">No uploaded photos yet.</p>';list.querySelectorAll('[data-photo-delete]').forEach(button=>button.addEventListener('click',async()=>{if(!confirm('Remove this photo from the public gallery?'))return;try{await api('/api/photos',{method:'DELETE',body:JSON.stringify({id:button.dataset.photoDelete})});await loadPublicPhotos();await loadOwnerPhotos()}catch(err){accountMessage.textContent=err.message}}))}catch{list.innerHTML='<p class="muted">Could not load gallery photos.</p>'}}
document.querySelector('#order-form')?.addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,msg=form.querySelector('.form-msg'),data=Object.fromEntries(new FormData(form));if(!session?.access_token){msg.textContent='Sign in or create an account first. Your order details will stay here.';authMode='signin';showAccount();return}const button=form.querySelector('button[type=submit]');button.disabled=true;msg.textContent='Sending your order request…';try{await api('/api/orders',{method:'POST',body:JSON.stringify(data)});form.reset();msg.textContent='Order request received. We’ll contact you to confirm the price and timeframe.';if(!modal.hidden)await renderAccount()}catch(err){msg.textContent=err.message}finally{button.disabled=false}});document.querySelector('#booking-form')?.addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,msg=form.querySelector('.form-msg'),data=Object.fromEntries(new FormData(form));if(!session?.access_token){msg.textContent='Sign in or create an account first. Your booking details will stay here.';authMode='signin';showAccount();return}const button=form.querySelector('button[type=submit]');button.disabled=true;msg.textContent='Sending your request…';try{await api('/api/bookings',{method:'POST',body:JSON.stringify(data)});form.reset();msg.textContent='Request received. The studio will confirm it in your account.';if(!modal.hidden)await renderAccount()}catch(err){msg.textContent=err.message}finally{button.disabled=false}});
loadConfig();loadPublicPhotos();if(authMode==='newpassword')showAccount();
const bookingDate=document.querySelector('#booking-form [name="booking_date"]');if(bookingDate){const now=new Date();bookingDate.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)}
