"use strict";

// =====================================================
// 1. EASY CONTENT EDITING
// Change the roles, project information, and language progress values below.
// =====================================================

const roles = [
  "Full Stack Developer",
  "Web Application Developer",
  "UI/UX Enthusiast",
  "Problem Solver"
];

const projectData = {
  smartCampus: {
    title: "Smart Campus Hub",
    image: "assets/smart-campus-hub.svg",
    description:
      "A smart campus management web application built with Spring Boot, Java, MongoDB, and React.js to manage students, lecturers, notices, events, academic resources, and campus communication.",
    tags: ["Spring Boot", "Java", "MongoDB", "React.js", "REST API", "Role-Based Auth"],
    highlights: [
      "Student and lecturer management in one centralized system",
      "Notice, event, and academic resource publishing workflows",
      "Role-based authentication for secure access control",
      "Responsive frontend pages for desktop and mobile users"
    ],
    live: "#",
    code: "#"
  },
  aiMl: {
    title: "Artificial Intelligence & Machine Learning Project",
    image: "assets/ai-ml-project.svg",
    description:
      "An AI/ML model built with Python, Scikit-learn, and TensorFlow to predict customer behavior using supervised learning techniques, data preprocessing, model training, and evaluation.",
    tags: ["Python", "Scikit-learn", "TensorFlow", "Decision Trees", "Random Forest", "Accuracy"],
    highlights: [
      "Cleaned and preprocessed data before training",
      "Built and compared Decision Tree and Random Forest models",
      "Evaluated performance using accuracy and precision",
      "Focused on supervised learning for customer behavior prediction"
    ],
    live: "#",
    code: "#"
  },
  ecommerce: {
    title: "E-Commerce Platform",
    image: "assets/project-1.svg",
    description:
      "A complete online shopping solution with product discovery, category filtering, customer authentication, shopping cart, checkout, order tracking, payment integration, and an administration dashboard.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "REST API"],
    highlights: [
      "Responsive customer storefront and secure login",
      "Product, inventory, order, and customer management",
      "Reusable API architecture and validation",
      "Optimized user flow from browsing to checkout"
    ],
    live: "#",
    code: "#"
  },
  hospital: {
    title: "Hotel Management System",
    image: "assets/hotel-management-web.svg",
    description:
      "A Spring Boot-based hotel management system with MySQL and Thymeleaf for role-based authentication, room reservations, customer booking management, food ordering, payments, refunds, housekeeping tasks, wallet and card management, finance tracking, and reporting dashboards.",
    tags: ["Spring Boot", "MySQL", "Thymeleaf", "Java", "REST API"],
    highlights: [
      "Role-based authentication for secure staff and customer access",
      "Room reservation and booking management workflows",
      "Food ordering, payments, refunds, and wallet or card handling",
      "Housekeeping, finance tracking, and reporting dashboards"
    ],
    live: "#",
    code: "#"
  },
  booking: {
    title: "Appointment Booking App",
    image: "assets/project-5.png",
    description:
      "A scheduling platform that lets users discover service providers, select time slots, manage bookings, receive notifications, and complete online payments.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Firebase"],
    highlights: [
      "Authentication and profile management",
      "Availability and appointment workflows",
      "Notification and payment integration",
      "Administrative booking controls"
    ],
    live: "#",
    code: "#"
  }
};

const languageCards = [...document.querySelectorAll("[data-language-card]")];

// =====================================================
// 2. MOBILE MENU
// =====================================================

const menuButton = document.getElementById("menuButton");
const mobileNav = document.getElementById("mobileNav");

function closeMobileMenu() {
  menuButton.classList.remove("active");
  mobileNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuButton.classList.toggle("active", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 850) closeMobileMenu();
});

// =====================================================
// 3. HEADER, ACTIVE NAVIGATION, BACK TO TOP
// =====================================================

const header = document.getElementById("siteHeader");
const backToTop = document.getElementById("backToTop");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];

function updateScrollUI() {
  header.classList.toggle("scrolled", window.scrollY > 20);
  backToTop.classList.toggle("show", window.scrollY > 600);

  let currentSection = "home";
  sections.forEach((section) => {
    if (!section.closest(".scroll-story.is-pinned") && section.getBoundingClientRect().top <= 160) {
      currentSection = section.id;
    }
  });

  const pinned = document.querySelector(".scroll-story.is-pinned");
  if (pinned && pinned.getBoundingClientRect().top <= 160 && pinned.getBoundingClientRect().bottom >= innerHeight - 5) currentSection = Number(pinned.dataset.progress || 0) < 0.2 ? "home" : "projects";

  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${currentSection}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
});

// =====================================================
// 4. TYPING EFFECT
// =====================================================

const typingElement = document.getElementById("typingText");
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { typingElement.textContent = roles[roleIndex]; setTimeout(typeRole, 1500); return; }
  const role = roles[roleIndex];

  if (!deleting) {
    characterIndex += 1;
    typingElement.textContent = role.slice(0, characterIndex);

    if (characterIndex === role.length) {
      deleting = true;
      setTimeout(typeRole, 1400);
      return;
    }
  } else {
    characterIndex -= 1;
    typingElement.textContent = role.slice(0, characterIndex);

    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, deleting ? 42 : 78);
}

typeRole();

// =====================================================
// 5. SCROLL REVEAL
// =====================================================

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// =====================================================
// 6. LANGUAGE PROGRESS ANIMATION
// =====================================================

const languagesSection = document.getElementById("languages");

if (languagesSection && languageCards.length) {
  const languagesObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        languageCards.forEach((card) => {
          const progress = Number(card.dataset.progress || 0);
          card.style.setProperty("--progress-width", `${progress}%`);
          card.classList.add("is-animated");
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );

  languagesObserver.observe(languagesSection);
}

// =====================================================
// 7. PROJECT FILTERS
// =====================================================

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.dataset.filter;
    projectCards.forEach((card) => {
      const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// =====================================================
// 8. PROJECT MODAL
// =====================================================

const projectModal = document.getElementById("projectModal");
const projectModalTitle = document.getElementById("projectModalTitle");
const projectModalImage = document.getElementById("projectModalImage");
const projectModalDescription = document.getElementById("projectModalDescription");
const projectModalTags = document.getElementById("projectModalTags");
const projectModalHighlights = document.getElementById("projectModalHighlights");
const projectLiveLink = document.getElementById("projectLiveLink");
const projectCodeLink = document.getElementById("projectCodeLink");

function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".open-project").forEach((button) => {
  button.addEventListener("click", () => {
    const data = projectData[button.dataset.project];
    if (!data) return;

    projectModalTitle.textContent = data.title;
    projectModalImage.src = data.image;
    projectModalImage.alt = `${data.title} preview`;
    projectModalDescription.textContent = data.description;
    projectLiveLink.hidden = !data.live || data.live === "#";
    projectCodeLink.hidden = !data.code || data.code === "#";
    projectLiveLink.href = data.live || "#";
    projectCodeLink.href = data.code || "#";

    projectModalTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");
    projectModalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");

    openModal(projectModal);
  });
});

projectModal.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", () => closeModal(projectModal));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal(projectModal);
  }
});

// =====================================================
// 9. CONTACT FORM
// =====================================================

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");
  const body = `Hello Amira,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;

  formNote.textContent = `Thanks, ${name}. Your email app is opening with the message ready to send.`;
  formNote.classList.add("success");
  window.location.href = `mailto:amiraramuditha345@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// =====================================================
// 10. FOOTER YEAR
// =====================================================

document.getElementById("currentYear").textContent = new Date().getFullYear();


// EDIT: Motion timings use normalized story progress (0�1). Add projects in HTML;
// the tunnel automatically staggers every existing card without duplicating work.
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const pinPreference = matchMedia('(min-width: 861px) and (min-height: 621px)');
const hero = document.getElementById('home');
const projects = document.getElementById('projects');
const heroPanel = hero.querySelector('.hero-grid');
const projectHeading = projects.querySelector('.section-heading h2');
const projectContainer = projects.querySelector('.container');
const main = document.querySelector('main');
const heroMarker = document.createComment('Original hero position');
const projectsMarker = document.createComment('Original projects position');
hero.before(heroMarker); projects.before(projectsMarker);
const story = document.createElement('div'); story.className='scroll-story';
const pin = document.createElement('div'); pin.className='story-pin'; story.append(pin);
const shardLayer = document.createElement('div'); shardLayer.className='shard-layer';
shardLayer.setAttribute('aria-hidden','true'); shardLayer.inert=true;
let shards=[], pinned=false, storyTop=0, storyDistance=1, heroBox=null;
let lastY=scrollY, lastTime=performance.now(), speed=0, animationFrame=0, lastProgress=-1;
const pointer={x:0,y:0};
const clamp=n=>Math.max(0,Math.min(1,n));
const range=(p,a,b)=>clamp((p-a)/(b-a));
const easeOut=n=>1-Math.pow(1-n,3);
const projectList=[...projectCards];
const marqueeGroup=document.querySelector('.marquee-group');
const marqueeClone=marqueeGroup.cloneNode(true); marqueeClone.setAttribute('aria-hidden','true'); marqueeGroup.parentElement.append(marqueeClone);
projectList.forEach((card,i)=>{
  card.querySelector('.project-body').dataset.number=String(i+1).padStart(2,'0');
  const category=document.createElement('span'); category.className='project-category';
  category.textContent=card.dataset.category==='web'?'Web development':'Application';
  card.querySelector('.project-body').prepend(category);
  // Clicking anywhere on the card opens the existing details button handler.
  card.addEventListener('click',event=>{ if(!event.target.closest('a,button'))card.querySelector('.open-project').click(); });
  card.addEventListener('pointermove',event=>{
    if(motionPreference.matches||event.pointerType==='touch'||(pinned&&!card.classList.contains('is-landed')))return;
    const box=card.getBoundingClientRect();
    card.style.setProperty('--rx',`${-(event.clientY-box.top-box.height/2)/box.height*10}deg`);
    card.style.setProperty('--ry',`${(event.clientX-box.left-box.width/2)/box.width*10}deg`);
  });
  card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');});
});
const echoObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  // The pinned heading has a reversible, scroll-driven echo instead.
  if(pinned&&entry.target===projectHeading)return;
  entry.target.classList.add('echo-play'); echoObserver.unobserve(entry.target);
}),{threshold:.2});
document.querySelectorAll('.section-heading h2,article h3,.about-copy h3,.service-row h3').forEach(title=>{
  title.classList.add('echo-title'); echoObserver.observe(title);
});
document.querySelectorAll('.service-row').forEach((row,i)=>{
  row.style.setProperty('--row-delay',`${i*100}ms`); revealObserver.observe(row);
});
function makeShards(){
  shardLayer.replaceChildren(); shards=[];
  const cuts=['polygon(0 0,45% 0,20% 100%,0 100%)','polygon(45% 0,78% 0,53% 100%,20% 100%)','polygon(78% 0,100% 0,100% 100%,53% 100%)'];
  cuts.forEach(cut=>{
    const clone=heroPanel.cloneNode(true); clone.classList.add('hero-shard');
    clone.removeAttribute('id'); clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    clone.querySelectorAll('a,button,input').forEach(el=>el.setAttribute('tabindex','-1'));
    clone.style.clipPath=cut; clone.style.opacity='0';
    shardLayer.append(clone); shards.push(clone);
  });
}
function measureStory(){
  if(!pinned)return;
  storyTop=story.getBoundingClientRect().top+scrollY;
  storyDistance=story.offsetHeight-innerHeight;
  const heroRect=heroPanel.getBoundingClientRect(),pinRect=pin.getBoundingClientRect();
  heroBox={left:heroRect.left-pinRect.left,top:heroRect.top-pinRect.top,width:heroRect.width,height:heroRect.height};
  Object.assign(shardLayer.style,{left:`${heroBox.left}px`,top:`${heroBox.top}px`,width:`${heroBox.width}px`,height:`${heroBox.height}px`});
  const scale=Math.min(1,(innerHeight-130)/Math.max(projectContainer.offsetHeight,1));
  projectContainer.style.setProperty('--project-scale',scale);
  lastProgress=-1;
}
function configureStory(){
  const enable=pinPreference.matches&&!motionPreference.matches;
  document.documentElement.classList.toggle('motion-ready',!motionPreference.matches);
  if(enable!==pinned){
    pinned=enable;
    if(pinned){
      heroMarker.after(story); story.classList.add('is-pinned'); pin.append(hero,projects); hero.append(shardLayer);
      projects.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
      projectHeading.classList.remove('echo-play'); makeShards();
    }else{
      heroMarker.after(hero); projectsMarker.after(projects); story.remove();
      heroPanel.style.visibility=''; hero.inert=false; projects.inert=false;
      projects.removeAttribute('style'); projectHeading.removeAttribute('style');
      projectContainer.style.removeProperty('--project-scale');
      projectList.forEach(card=>{card.style.removeProperty('transform');card.style.removeProperty('opacity');card.style.removeProperty('pointer-events');card.inert=false;card.classList.remove('is-landed');});
      echoObserver.observe(projectHeading);
    }
  }
  measureStory(); updateScrollUI(); startMotion();
}
function renderStory(p){
  story.dataset.progress=p.toFixed(4);
  if(p>0 && lastProgress<=0){
    const role=typingElement.textContent;
    shards.forEach(shard=>{const text=shard.querySelector('.hero-copy h2 span');if(text)text.textContent=role;});
  }
  const breaking=range(p,0,.26), flying=breaking*breaking;
  heroPanel.style.visibility=p>.0001?'hidden':'visible';
  hero.inert=p>.2;
  const directions=[[-1,-.25,-26,-38],[.12,-.7,14,30],[1,.3,30,48]];
  shards.forEach((shard,i)=>{
    const [x,y,z,yaw]=directions[i];
    shard.style.opacity=p>0&&p<.26?String(1-Math.pow(breaking,1.5)):'0';
    shard.style.transform=`translate3d(${x*flying*innerWidth*.8}px,${y*flying*innerHeight}px,${flying*300}px) rotateZ(${z*flying}deg) rotateY(${yaw*flying}deg)`;
  });
  const rush=easeOut(range(p,.2,.34));
  projects.style.opacity=p>=.2?'1':'0';
  projects.style.pointerEvents=p>=.34?'auto':'none'; projects.inert=p<.34;
  projectHeading.style.transform=`translateZ(${-500*(1-rush)}px) scale(${1+.35*(1-rush)})`;
  projectHeading.style.opacity=String(rush);
  projectHeading.style.textShadow=`0 ${-55*(1-rush)}px 0 rgba(255,255,255,${.65*(1-rush)}),0 ${55*(1-rush)}px 0 rgba(255,31,75,${.85*(1-rush)})`;
  projectList.forEach((card,i)=>{
    const start=.3+i*(.48/Math.max(projectList.length-1,1));
    const t=easeOut(range(p,start,start+.17));
    card.inert=t<1;
    if(t>=1){
      card.style.removeProperty('transform');card.style.removeProperty('opacity');card.style.removeProperty('pointer-events');card.classList.add('is-landed');
    }else{
      card.classList.remove('is-landed');
      const column=i%3-1,row=Math.floor(i/3)%3-1;
      card.style.transform=`translate3d(${(column*950+(i%2?260:-260))*(1-t)}px,${(row*500+(i%2?-200:220))*(1-t)}px,${-2600*(1-t)}px) rotateX(${(i%2?35:-30)*(1-t)}deg) rotateY(${(column*40+15)*(1-t)}deg) rotateZ(${(i%2?-25:22)*(1-t)}deg)`;
      card.style.opacity=String(clamp(t*1.8));card.style.pointerEvents='none';
    }
  });
}
const canvas=document.getElementById('particleCanvas'),ctx=canvas.getContext('2d');
let particles=[],particleWidth=0,particleHeight=0;
function resizeParticles(){
  particleWidth=innerWidth;particleHeight=innerHeight;const ratio=Math.min(devicePixelRatio||1,2);
  canvas.width=innerWidth*ratio;canvas.height=innerHeight*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);
  particles=Array.from({length:Math.min(75,Math.floor(innerWidth/18))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.7+.5,s:Math.random()*.3+.1}));
}
function paintParticles(dt){
  ctx.clearRect(0,0,particleWidth,particleHeight);
  for(const particle of particles){
    if(!motionPreference.matches){particle.y-=(particle.s+Math.abs(speed)*.025)*dt;if(particle.y<-20)particle.y=particleHeight+20;}
    ctx.beginPath();ctx.fillStyle='rgba(255,31,75,.55)';ctx.shadowColor='#ff1f4b';ctx.shadowBlur=12;
    ctx.arc(particle.x+(motionPreference.matches?0:pointer.x*particle.r*8),particle.y+(motionPreference.matches?0:pointer.y*particle.r*8),particle.r,0,Math.PI*2);ctx.fill();
  }
}
function tick(now){
  animationFrame=0;
  const dt=Math.min((now-lastTime)/16.667||1,3);lastTime=now;
  const delta=(scrollY-lastY)/dt;lastY=scrollY;speed+=(delta-speed)*.15;
  const skew=motionPreference.matches?0:Math.max(-1.6,Math.min(1.6,speed*.018));
  main.style.setProperty('--section-skew',`${skew.toFixed(3)}deg`);
  if(pinned){const p=clamp((scrollY-storyTop)/storyDistance);if(p!==lastProgress){renderStory(p);lastProgress=p;updateScrollUI();}}
  paintParticles(dt);
  if(!motionPreference.matches&&!document.hidden)animationFrame=requestAnimationFrame(tick);
}
function startMotion(){ if(animationFrame)cancelAnimationFrame(animationFrame);lastTime=performance.now();lastY=scrollY;animationFrame=requestAnimationFrame(tick); }
window.addEventListener('scroll',()=>{if(!animationFrame)startMotion();},{passive:true});
window.addEventListener('pointermove',event=>{if(!motionPreference.matches&&event.pointerType!=='touch'){pointer.x=event.clientX/innerWidth-.5;pointer.y=event.clientY/innerHeight-.5;}},{passive:true});
heroPanel.addEventListener('pointermove',event=>{
  if(motionPreference.matches||event.pointerType==='touch')return;
  const box=heroPanel.getBoundingClientRect();heroPanel.style.setProperty('--hero-rx',`${-(event.clientY-box.top-box.height/2)/box.height*6}deg`);heroPanel.style.setProperty('--hero-ry',`${(event.clientX-box.left-box.width/2)/box.width*6}deg`);
});
heroPanel.addEventListener('pointerleave',()=>{heroPanel.style.setProperty('--hero-rx','0deg');heroPanel.style.setProperty('--hero-ry','0deg');});
window.addEventListener('resize',()=>{resizeParticles();configureStory();});
motionPreference.addEventListener('change',configureStory);pinPreference.addEventListener('change',configureStory);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(animationFrame);animationFrame=0;}else startMotion();});
function storyDestination(hash){
  if(pinned&&(hash==='#home'||hash==='#projects'))return storyTop+(hash==='#projects'?storyDistance*.96:0);
  const target=document.getElementById(hash.slice(1));return target?target.getBoundingClientRect().top+scrollY-115:null;
}
function scrollToHash(hash,behavior='smooth'){
  const top=storyDestination(hash);if(top===null)return;
  window.scrollTo({top,behavior:motionPreference.matches?'instant':behavior});
}
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click',event=>{
    const hash=link.getAttribute('href');if(hash==='#'||!document.getElementById(hash.slice(1)))return;
    event.preventDefault();history.pushState(null,'',hash);closeMobileMenu();scrollToHash(hash);
  });
});
window.addEventListener('popstate',()=>scrollToHash(location.hash||'#home'));
window.addEventListener('hashchange',()=>scrollToHash(location.hash||'#home'));
window.addEventListener('keydown',event=>{if(event.key==='Escape')closeMobileMenu();});
resizeParticles();configureStory();
window.addEventListener('load',()=>{measureStory();if(location.hash)scrollToHash(location.hash,'instant');});
if(document.fonts)document.fonts.ready.then(measureStory);
