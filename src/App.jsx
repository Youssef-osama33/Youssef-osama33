import { useState } from "react";

const stack = ["Python","TypeScript","Next.js","FastAPI","SQL","LangChain","Docker"];
const freelance = ["Upwork","Fiverr","Khamsat","Nafezly","Kafil"];

const projects = [
  { name:"Quran (qiraat-data)", desc:"مجموعة بيانات مفتوحة وموثّقة للقراءات العشر (٢٠ رواية)، مبنية على أساس كلمي لحفص مع فروق (diffs) وتحقق صارم بـ Pydantic/Unicode", tag:"Dataset", url:"https://github.com/Youssef-osama33/Quran" },
  { name:"Invoice Audit Engine", desc:"محرك قائم على قواعد لتدقيق الفواتير آلياً", tag:"Automation", url:"https://github.com/Youssef-osama33/invoice-audit-engine" },
  { name:"Life Index", desc:"أداة لتتبّع وفهرسة جوانب الحياة", tag:"Tool", url:"https://github.com/Youssef-osama33/life-index" },
  { name:"Palestine UI", desc:"نظام تصميم فلسطيني — ألوان، أيقونات SVG، ومولّد نقشة كوفية برمجياً", tag:"Design System", url:"https://github.com/Youssef-osama33/palestine-ui" },
  { name:"llm-promptvc", desc:"نظام تحكم إصدارات Git-like مخصص لبرومبتات الـ LLM — منشور على PyPI", tag:"PyPI Package", url:"#" },
  { name:"تبيان (Tibyan)", desc:"تطبيق ويب شخصي لحفظ القرآن بالتكرار المتباعد، فلاش كاردز، تحليلات، وتلعيب", tag:"AI · Product", url:"#" },
  { name:"معمار AI (Mimar AI)", desc:"منصة تحليل استراتيجي عربية — نظام اشتراكات وبنية أبحاث كاملة", tag:"AI · Platform", url:"#" },
  { name:"الأثر الطيب", desc:"منصة لعرض وتنظيم الحديث النبوي برمجياً", tag:"Data Platform", url:"#" },
  { name:"MENA Atlas", desc:"موقع تفاعلي لتاريخ الوطن العربي", tag:"Interactive Web", url:"#" },
];

const research = [
  { name:"Tajweed Rule Formalization", desc:"محرك برمجي (Python + JSON) لصياغة أحكام التجويد للقراءات العشر صياغة حوسبية صارمة — الورقة البحثية الأولى", tag:"ورقة ١ · قيد العمل", url:"https://github.com/Youssef-osama33/tajweed-compiler" },
  { name:"خطة الأبحاث الكاملة", desc:"خطة لكتابة ٢٠ ورقة بحثية على مدى ٦ سنوات (٢٠٢٦–٢٠٣٢)، في تقاطع الذكاء الاصطناعي وعلوم القرآن والحوسبة الكمية", tag:"خطة ٦ سنوات", url:"#" },
];

const trackTabs = [
  { key:"ai", label:"الذكاء الاصطناعي", items:[
    "رياضيات تأسيسية: Linear Algebra + Calculus (مكتملة) + Probability",
    "Machine Learning Fundamentals — Andrew Ng",
    "Deep Learning — Karpathy (Neural Networks Zero to Hero) + Attention/Transformers",
    "PyTorch & Hugging Face Ecosystem",
    "MLOps & Deployment — FastAPI + Docker + Azure",
  ]},
  { key:"quantum", label:"الحوسبة الكمية", items:[
    "IBM Quantum Foundational — مكتمل ✓",
    "IBM Quantum ML Specialization (QML, Variational Algorithms)",
    "ماجستير الحوسبة الكمية — الإسكندرية أو الخارج",
    "تخصص Quantum Machine Learning",
  ]},
  { key:"physics", label:"ما بعد الماجستير", items:[
    "الفيزياء الكلاسيكية التأسيسية (MIT 8.01, 8.02, 8.223)",
    "الجسر الرياضي للفيزياء (Linear Algebra, ODEs, Complex & Real Analysis)",
    "ميكانيكا الكم النظرية — MIT 8.04 → 8.05 → 8.06",
    "نظرية المعلومات الكمية — Nielsen & Chuang + Preskill",
  ]},
];

const navLinks = [
  {id:"projects", label:"مشاريعي"},
  {id:"research", label:"أبحاث"},
  {id:"track", label:"المسار"},
  {id:"contact", label:"تواصل"},
];

export default function Site() {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState("ai");
  const [menuOpen, setMenuOpen] = useState(false);

  const c = dark
    ? { bg:"#050B12", bg2:"#0A1622", card:"#0D1B28", text:"#E7F1F8", sub:"#7C94A5", line:"#16293A", accent:"#00AEFF" }
    : { bg:"#F5F9FC", bg2:"#FFFFFF", card:"#FFFFFF", text:"#0A1420", sub:"#516677", line:"#E0E8EE", accent:"#0079C2" };

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior:"smooth", block:"start"});
  };

  return (
    <div style={{fontFamily:"'Cairo',sans-serif", background:c.bg, color:c.text, minHeight:"100vh", direction:"rtl", transition:"background .3s,color .3s"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0} html{scroll-behavior:smooth}
        ::-webkit-scrollbar{width:6px;height:0} ::-webkit-scrollbar-thumb{background:${c.line}}
        .mono{font-family:'JetBrains Mono',monospace}
        .glow{text-shadow:0 0 26px ${c.accent}55}
        .card-hover{transition:transform .18s, border-color .18s}
        .card-hover:hover{transform:translateY(-3px); border-color:${c.accent}80}
        @media (max-width:760px){ .nav-desktop{display:none!important} .nav-mobile-btn{display:block!important} }
      `}</style>

      {/* Header */}
      <div style={{position:"sticky", top:0, zIndex:20, background:c.bg+"F2", backdropFilter:"blur(8px)", borderBottom:`1px solid ${c.line}`}}>
        <div style={{maxWidth:1100, margin:"0 auto", padding:"14px 22px", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
          <div style={{fontWeight:800, fontSize:15, cursor:"pointer"}} onClick={() => window.scrollTo({top:0, behavior:"smooth"})}>يوسف أسامة</div>
          <div className="nav-desktop" style={{display:"flex", gap:22, fontSize:12.5, color:c.sub}}>
            {navLinks.map(n => <span key={n.id} onClick={() => scrollTo(n.id)} style={{cursor:"pointer"}}>{n.label}</span>)}
          </div>
          <div style={{display:"flex", alignItems:"center", gap:10}}>
            <a href="https://github.com/Youssef-osama33" target="_blank" rel="noopener noreferrer" className="nav-desktop" style={{fontSize:12, color:c.sub, textDecoration:"none"}}>GitHub</a>
            <a href="https://www.linkedin.com/in/youssef-osama-dev" target="_blank" rel="noopener noreferrer" className="nav-desktop" style={{fontSize:12, color:c.sub, textDecoration:"none"}}>LinkedIn</a>
            <div onClick={() => setDark(!dark)} style={{cursor:"pointer", fontSize:12, border:`1px solid ${c.line}`, borderRadius:20, padding:"5px 12px", color:c.sub}}>{dark ? "☀" : "☾"}</div>
            <div className="nav-mobile-btn" onClick={() => setMenuOpen(!menuOpen)} style={{display:"none", cursor:"pointer", fontSize:18, color:c.text}}>☰</div>
          </div>
        </div>
        {menuOpen && (
          <div style={{padding:"10px 22px 16px", display:"flex", flexDirection:"column", gap:12, borderTop:`1px solid ${c.line}`}}>
            {navLinks.map(n => <span key={n.id} onClick={() => scrollTo(n.id)} style={{fontSize:13, color:c.sub, cursor:"pointer"}}>{n.label}</span>)}
          </div>
        )}
      </div>

      {/* Hero */}
      <div style={{maxWidth:1100, margin:"0 auto", padding:"64px 22px 34px", display:"flex", gap:44, alignItems:"center", flexWrap:"wrap"}}>
        <div style={{flex:"1 1 360px"}}>
          <div className="mono" style={{fontSize:12, color:c.accent, marginBottom:14}}>$ whoami</div>
          <h1 className="glow" style={{fontSize:"clamp(30px,5vw,50px)", fontWeight:800, lineHeight:1.25}}>
            يوسف أسامة<br/><span style={{color:c.accent}}>Self-taught AI Engineer</span>
          </h1>
          <p style={{fontSize:14, color:c.sub, marginTop:18, lineHeight:1.9, maxWidth:520}}>
            من القاهرة. بابني أدوات ذكاء اصطناعي حقيقية تخدم العالم العربي — بالعربي، لمتحدثي العربية،
            بمشاكلهم الحقيقية في الاعتبار. حالياً بابني طريقي من الصفر نحو Quantum Machine Learning.
          </p>
          <div style={{display:"flex", gap:12, marginTop:26, flexWrap:"wrap"}}>
            <a href="https://github.com/Youssef-osama33" target="_blank" rel="noopener noreferrer"
              style={{background:c.accent, color:"#03101A", padding:"11px 22px", borderRadius:6, fontSize:13, fontWeight:800, textDecoration:"none"}}>GitHub ↗</a>
            <a href="mailto:yossef2319128@gmail.com"
              style={{border:`1px solid ${c.line}`, padding:"11px 22px", borderRadius:6, fontSize:13, color:c.text, textDecoration:"none"}}>تواصل بالإيميل</a>
          </div>
        </div>

        <div style={{flex:"0 0 230px", position:"relative", height:160}}>
          <div style={{position:"absolute", inset:0, borderRadius:6, overflow:"hidden", boxShadow:"0 10px 34px #00000055"}}>
            <div style={{position:"absolute", inset:0, display:"flex", flexDirection:"column"}}>
              <div style={{flex:1, background:"#000"}}/>
              <div style={{flex:1, background:"#fff"}}/>
              <div style={{flex:1, background:"#007A3D"}}/>
            </div>
            <div style={{position:"absolute", inset:0, opacity:.18, backgroundImage:"repeating-linear-gradient(45deg,#000 0 3px,transparent 3px 9px),repeating-linear-gradient(-45deg,#000 0 3px,transparent 3px 9px)"}}/>
          </div>
          <div style={{position:"absolute", top:0, bottom:0, right:0, width:0, height:0,
            borderTop:"80px solid transparent", borderBottom:"80px solid transparent", borderRight:"68px solid #CE1126"}}/>
        </div>
      </div>

      {/* GitHub stats (real, generated by the repo's own workflow) */}
      <div style={{maxWidth:1100, margin:"0 auto", padding:"10px 22px 30px", display:"flex", gap:16, flexWrap:"wrap", justifyContent:"center"}}>
        <img src="./github-stats/overview.svg" alt="GitHub overview stats" style={{maxWidth:"100%", height:"auto", borderRadius:8}}/>
        <img src="./github-stats/languages.svg" alt="GitHub languages stats" style={{maxWidth:"100%", height:"auto", borderRadius:8}}/>
      </div>

      {/* Tech stack */}
      <div style={{maxWidth:1100, margin:"0 auto", padding:"0 22px 40px", display:"flex", flexWrap:"wrap", gap:9, justifyContent:"center"}}>
        {stack.map((s,i) => (
          <span key={i} className="mono" style={{fontSize:11.5, padding:"7px 14px", borderRadius:5, background:c.card, border:`1px solid ${c.line}`, color:c.accent}}>{s}</span>
        ))}
      </div>

      {/* Projects */}
      <div id="projects" style={{background:c.bg2, borderTop:`1px solid ${c.line}`, borderBottom:`1px solid ${c.line}`, padding:"50px 22px", scrollMarginTop:70}}>
        <div style={{maxWidth:1100, margin:"0 auto"}}>
          <div className="mono" style={{fontSize:12, color:c.accent, marginBottom:8}}>// مشاريعي</div>
          <h2 style={{fontSize:24, fontWeight:800, marginBottom:24}}>شغل حقيقي، مش تمارين</h2>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(250px,1fr))", gap:14}}>
            {projects.map((p,i) => (
              <a key={i} href={p.url!=="#" ? p.url : undefined} target="_blank" rel="noopener noreferrer" className="card-hover"
                style={{display:"block", background:c.card, border:`1px solid ${c.line}`, borderRadius:8, padding:18, textDecoration:"none", color:c.text, cursor: p.url!=="#" ? "pointer" : "default"}}>
                <div className="mono" style={{fontSize:9.5, color:c.accent, marginBottom:9}}>{p.tag}</div>
                <div style={{fontWeight:800, fontSize:14.5, marginBottom:8}}>{p.name}</div>
                <div style={{fontSize:11.5, color:c.sub, lineHeight:1.7}}>{p.desc}</div>
                <div style={{fontSize:10.5, color: p.url!=="#" ? c.accent : c.sub, marginTop:10}}>{p.url!=="#" ? "عرض الكود ↗" : "قريباً"}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Research */}
      <div id="research" style={{maxWidth:1100, margin:"0 auto", padding:"50px 22px", scrollMarginTop:70}}>
        <div className="mono" style={{fontSize:12, color:c.accent, marginBottom:8}}>// أبحاث</div>
        <h2 style={{fontSize:24, fontWeight:800, marginBottom:24}}>مسار بحثي طويل الأمد</h2>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(260px,1fr))", gap:14}}>
          {research.map((r,i) => (
            <a key={i} href={r.url!=="#" ? r.url : undefined} target="_blank" rel="noopener noreferrer" className="card-hover"
              style={{display:"block", background:c.card, border:`1px solid ${c.line}`, borderRadius:8, padding:18, textDecoration:"none", color:c.text}}>
              <div className="mono" style={{fontSize:9.5, color:c.accent, marginBottom:9}}>{r.tag}</div>
              <div style={{fontWeight:800, fontSize:14.5, marginBottom:8}}>{r.name}</div>
              <div style={{fontSize:11.5, color:c.sub, lineHeight:1.7}}>{r.desc}</div>
            </a>
          ))}
        </div>
      </div>

      {/* Track section */}
      <div id="track" style={{background:c.bg2, borderTop:`1px solid ${c.line}`, borderBottom:`1px solid ${c.line}`, padding:"50px 22px", scrollMarginTop:70}}>
        <div style={{maxWidth:1100, margin:"0 auto"}}>
          <div className="mono" style={{fontSize:12, color:c.accent, marginBottom:8}}>// المسار التعليمي</div>
          <h2 style={{fontSize:24, fontWeight:800, marginBottom:22}}>من الصفر إلى الكوانتم</h2>
          <div style={{display:"flex", gap:8, marginBottom:22, flexWrap:"wrap"}}>
            {trackTabs.map(t => (
              <div key={t.key} onClick={() => setTab(t.key)}
                style={{fontSize:12.5, padding:"8px 16px", borderRadius:20, cursor:"pointer",
                  background: tab===t.key ? c.accent : "transparent", color: tab===t.key ? "#03101A" : c.sub,
                  fontWeight: tab===t.key ? 700 : 400, border:`1px solid ${tab===t.key ? c.accent : c.line}`}}>{t.label}</div>
            ))}
          </div>
          <div style={{background:c.card, border:`1px solid ${c.line}`, borderRadius:8, padding:24}}>
            {trackTabs.find(t => t.key===tab).items.map((it,i,arr) => (
              <div key={i} style={{display:"flex", alignItems:"flex-start", gap:10, padding:"10px 0", borderBottom: i<arr.length-1 ? `1px solid ${c.line}` : "none"}}>
                <span style={{color:c.accent, fontSize:13, marginTop:1}}>▸</span>
                <span style={{fontSize:13.5, color:c.text}}>{it}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Freelance */}
      <div style={{maxWidth:1100, margin:"0 auto", padding:"40px 22px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:18}}>
        <div>
          <div className="mono" style={{fontSize:12, color:c.accent, marginBottom:6}}>// العمل الحر</div>
          <div style={{fontSize:15, fontWeight:700}}>متاح لمشاريع Python/FastAPI، أدوات LangChain، وNLP عربي</div>
        </div>
        <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
          {freelance.map((f,i) => <span key={i} style={{fontSize:11.5, padding:"7px 14px", borderRadius:20, border:`1px solid ${c.line}`, color:c.sub}}>{f}</span>)}
        </div>
      </div>

      {/* Contact */}
      <div id="contact" style={{background:c.bg2, borderTop:`1px solid ${c.line}`, borderBottom:`1px solid ${c.line}`, padding:"50px 22px", textAlign:"center", scrollMarginTop:70}}>
        <div className="mono" style={{fontSize:12, color:c.accent, marginBottom:8}}>// تواصل</div>
        <h2 style={{fontSize:22, fontWeight:800, marginBottom:20}}>لنبني شيئاً معاً</h2>
        <div style={{display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap"}}>
          <a href="mailto:yossef2319128@gmail.com" style={{background:c.accent, color:"#03101A", padding:"11px 22px", borderRadius:6, fontSize:13, fontWeight:800, textDecoration:"none"}}>Email</a>
          <a href="https://github.com/Youssef-osama33" target="_blank" rel="noopener noreferrer" style={{border:`1px solid ${c.line}`, padding:"11px 22px", borderRadius:6, fontSize:13, color:c.text, textDecoration:"none"}}>GitHub</a>
          <a href="https://www.linkedin.com/in/youssef-osama-dev" target="_blank" rel="noopener noreferrer" style={{border:`1px solid ${c.line}`, padding:"11px 22px", borderRadius:6, fontSize:13, color:c.text, textDecoration:"none"}}>LinkedIn</a>
        </div>
      </div>

      {/* Footer */}
      <div style={{padding:"44px 22px 26px"}}>
        <div style={{maxWidth:1100, margin:"0 auto", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:30}}>
          <div style={{flex:"1 1 200px"}}>
            <div style={{fontWeight:800, fontSize:15, marginBottom:8}}>يوسف أسامة</div>
            <div style={{fontSize:12, color:c.sub}}>مهندس ذكاء اصطناعي ذاتي التعلم — من القاهرة</div>
          </div>
          {[
            {h:"المسار", items:["الذكاء الاصطناعي","الحوسبة الكمية","ما بعد الماجستير"]},
            {h:"مشاريعي", items:["Quran","Palestine UI","llm-promptvc"]},
            {h:"أبحاث", items:["Tajweed Rule Formalization","خطة الـ٢٠ ورقة"]},
          ].map((col,i) => (
            <div key={i} style={{flex:"1 1 150px"}}>
              <div style={{fontSize:11, color:c.accent, fontWeight:700, marginBottom:10}}>{col.h}</div>
              {col.items.map((it,j) => <div key={j} style={{fontSize:12, color:c.sub, marginBottom:7}}>{it}</div>)}
            </div>
          ))}
          <div style={{flex:"1 1 150px"}}>
            <div style={{fontSize:11, color:c.accent, fontWeight:700, marginBottom:10}}>تواصل</div>
            <a href="https://github.com/Youssef-osama33" target="_blank" rel="noopener noreferrer" style={{display:"block", fontSize:12, color:c.sub, marginBottom:7, textDecoration:"none"}}>GitHub</a>
            <a href="https://www.linkedin.com/in/youssef-osama-dev" target="_blank" rel="noopener noreferrer" style={{display:"block", fontSize:12, color:c.sub, marginBottom:7, textDecoration:"none"}}>LinkedIn</a>
            <a href="mailto:yossef2319128@gmail.com" style={{display:"block", fontSize:12, color:c.sub, textDecoration:"none"}}>Email</a>
          </div>
        </div>
        <div style={{maxWidth:1100, margin:"30px auto 0", paddingTop:18, borderTop:`1px solid ${c.line}`, fontSize:11, color:c.sub, textAlign:"center"}}>
          © 2027 يوسف أسامة · Built with purpose — From Egypt, for the Arab world 🇵🇸
        </div>
      </div>
    </div>
  );
}
