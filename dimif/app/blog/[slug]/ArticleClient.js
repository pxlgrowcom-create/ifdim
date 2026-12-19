"use client";
import Link from "next/link";

// Посилання в тексті статті: [текст](/шлях) або [текст](https://...)
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
function withLinks(text) {
  const out = []; let last = 0, m, k = 0;
  while ((m = LINK.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(href.startsWith("/")
      ? <Link key={k++} href={href} style={{ color: "#2D6A4F", fontWeight: 600 }}>{label}</Link>
      : <a key={k++} href={href} target="_blank" rel="noopener" style={{ color: "#2D6A4F", fontWeight: 600 }}>{label}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  LINK.lastIndex = 0;
  return out;
}

const catColors = {"Огляди":"#2D6A4F","єОселя":"#DDA15E","Ремонт":"#7C3AED","Інвестиції":"#E63946","Новобудови":"#2563EB","Поради":"#78716C"};

// Куди вести читача після статті — інструмент під тему статті
const CTA = {
  "єОселя": ["Розрахуйте свій платіж за єОселею", "Калькулятор показує щомісячний платіж і переплату під 3% або 7%", "/eoselia", "Відкрити калькулятор єОселя →"],
  "Ремонт": ["Порахуйте ремонт своєї квартири", "Вкажіть площу — отримаєте кошторис: стяжка, електрика, опалення, оздоблення, меблі", "/repair", "Калькулятор ремонту →"],
  "Інвестиції": ["Перевірте дохідність квартири", "ROI та окупність по 10 районах з урахуванням ремонту й меблів", "/investor", "Калькулятор інвестора →"],
  "Новобудови": ["Подивіться всі ЖК на карті", "38 новобудов, садочки, ліцеї та університети поруч", "/map", "Відкрити карту →"],
};
const DEF_CTA = ["Потрібна консультація?", "Допоможемо обрати район та квартиру під ваші потреби", "/districts", "Порівняти райони →"];

export default function ArticleClient({ article, related = [], updated }) {
  const [ctaT, ctaD, ctaHref, ctaBtn] = CTA[article.category] || DEF_CTA;
  return (
    <section style={{maxWidth:800,margin:"0 auto",padding:"48px 24px 60px",animation:"fadeUp .5s"}}>
      <Link href="/blog" style={{display:"inline-block",border:"none",background:"rgba(45,106,79,.06)",borderRadius:10,padding:"10px 20px",cursor:"pointer",fontSize:14,color:"#2D6A4F",fontWeight:600,marginBottom:24,textDecoration:"none"}}>← Назад до блогу</Link>
      <span style={{display:"block",fontSize:12,fontWeight:700,color:catColors[article.category]||"#999",textTransform:"uppercase",letterSpacing:2}}>{article.category}</span>
      <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(26px,4vw,40px)",fontWeight:800,marginBottom:8,marginTop:8,lineHeight:1.2}}>{article.title}</h1>
      <div style={{display:"flex",gap:16,color:"#999",fontSize:14,marginBottom:32}}>
        <span>{new Date(article.date).toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"})}</span>
        <span>·</span>
        <span>{article.readTime} читання</span>
        {updated && <><span>·</span><span>оновлено {new Date(updated).toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"})}</span></>}
      </div>
      <div style={{fontSize:17,lineHeight:1.8,color:"#333"}}>
        {article.content.split("\n\n").map((p,i) => <p key={i} style={{marginBottom:20,whiteSpace:"pre-line"}}>{withLinks(p)}</p>)}
      </div>
      <div style={{marginTop:40,padding:24,borderRadius:20,background:"linear-gradient(135deg,#f0fdf4,#dcfce7)",border:"1px solid rgba(45,106,79,.12)"}}>
        <div style={{fontSize:18,fontWeight:700,marginBottom:8}}>{ctaT}</div>
        <div style={{fontSize:15,color:"#555",marginBottom:16}}>{ctaD}</div>
        <Link href={ctaHref} style={{display:"inline-block",padding:"12px 28px",borderRadius:12,border:"none",background:"#2D6A4F",color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"inherit",textDecoration:"none"}}>{ctaBtn}</Link>
      </div>
      {related.length > 0 && (
        <div style={{marginTop:40}}>
          <h2 style={{fontFamily:"Georgia,serif",fontSize:24,fontWeight:800,marginBottom:16}}>Читайте також</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(320px,100%),1fr))",gap:12}}>
            {related.map(r => (
              <Link key={r.id} href={`/blog/${r.id}`} style={{display:"block",padding:"16px 18px",borderRadius:16,background:"#fff",border:"1px solid rgba(0,0,0,.06)",textDecoration:"none",color:"#1a1a1a"}}>
                <span style={{display:"block",fontSize:11,fontWeight:700,color:catColors[r.category]||"#999",textTransform:"uppercase",letterSpacing:1.5,marginBottom:6}}>{r.category}</span>
                <span style={{fontSize:16,fontWeight:700,lineHeight:1.35}}>{r.title}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
