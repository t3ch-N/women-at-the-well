import { useState, useEffect } from "react";

const LOGO = "data:image/jpeg;base64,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J0zS6TGtDpfHLPLaw5AP1cf0W71JpkPtD0Wha0i9DHJCS5zH+W4DIcByCCFw50jnnL3Fx+ZysxzSRkmN7mE/wnCT0/TJq94X1PVb1TtXaeo7NLQOmtK6cbabZuGWFhAOSAJA4uI8hngBWHX9aoQa5Ho2s+A2lcrl4dKQG7g7sT8wPzC/OhkcXbiTuznOeVl8r3nL3F31OVPpZdbrX1dniO+W9ai17onqOxWA92jbNBER95rWDn8clSOmDUD0fpP7JdVFn3eHmyCW7dvPbnK/OYmeG7Q4hvmAeCnvEvlK8D0DipfSTxKs9Zd7sd30mnqUPtA961Z9N00+nua0VQ4NAa9o+958qQ0TqavqHUGpaRaDI7tSd4h/5jPl8wO/yX54E8oOfFfn13FYErw7duO4+eeUy9LM/uqY+ruP2xZPaOM9cavxn99/kF03S4dL6T6Er1NbsPq+/NPjOjB37nDJAwD2GBlcNMjiS5xJPqTlZfLJJ9t7nfU5XbLi6sZjvw5Yc3RlcteXauvK9Pqnoduo6RKbJokuY8jDi0cPBz54wfwWrpnHsQn9fBl/91cfbNI1u1r3AegJCGaTYW73bf4cnCxODUmO/F21fUbyuWvM0+Ccldf9jP8A4d1vP/EH/tlceXqyZ7AQx7mg+hIXTk4/cx6XLi5Pby6nTvYb/wDVNVz/AMFn/wCStnSnVtvWOrNS0qevXZDV37XszuO14AzkrgrZXsPwPc3PocI2V7XFzXuBPcg8lc+T02Odtvy7Yepywkk+Hfegt+OpxEWiQ6pNt3ds4GM/JV72nVNem6Z8XVZNL93gla/FZrw4k8ef1XJBPIM4keM8nDjyjp5HN2ukeR6FxKT0+s+ra5ep6sOjSX6M1P8AZHUtC4ThjJQ1/wDcPB/Qrt/XGqx9OaHa1Cs1rbViWNuR3eeOf+0FfnXK+3TPcMOe5w9Ccq8vBOTKZVji9RePG4x+jeo9Rrad05qGtVgwSz1m7Hju7IwwfhuKhPZT47ug3e7GP3gzTeGZc7d3GM48lw7x5C3aXuLfQk4Rs0jRhr3NHoHELn9JOnp26fV3rmWnZ+qqWuSXtAtavJppig1CJrRVDw4lzh3z5cLY9oPRNzqfVoLNW1WhZHF4REu7OdxPkPmuIGeU95Hn0y4p7xN/xZP+4rc4MpZZfDN58bLLO1/buuj6HNY9mkuiNliE58WDxDnbkSnJ9ccLlfWPSNrpcVTbsQTePux4WeMY75HzVe94l8pXj/qK+Xyvkxve52PU5WuPiywtu+1Z5OXHOTt3jzREXZ5xERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQf//Z";

function ArcDivider({ flip }) {
  return (
    <svg width="120" height="24" viewBox="0 0 120 24" fill="none" style={{display:"block",margin:"0 auto"}}>
      <path d={flip ? "M4 4C30 24 90 24 116 4" : "M4 20C30 0 90 0 116 20"} stroke="url(#gg)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <defs>
        <linearGradient id="gg" x1="0" y1="0" x2="120" y2="0">
          <stop offset="0%" stopColor="#8a6a3a" stopOpacity="0"/>
          <stop offset="50%" stopColor="#d4a456"/>
          <stop offset="100%" stopColor="#8a6a3a" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

const relOpts = [
  {v:"married",l:"Married",d:"Walking this season with a spouse"},
  {v:"single",l:"Single & Thriving",d:"Embracing this chapter on my own"},
  {v:"engaged",l:"Engaged",d:"Preparing for a new covenant"},
  {v:"widowed",l:"Widowed",d:"Honoring the life and love I've known"},
  {v:"separated",l:"Separated / Navigating Change",d:"In a season of transition in my relationship"},
  {v:"divorced",l:"Divorced & Rebuilding",d:"Finding footing in a new chapter"},
  {v:"prefer",l:"I'd rather not say right now",d:""},
];
const workOpts = [
  {v:"full",l:"Working Full-Time",d:"Balancing career and this walk of faith"},
  {v:"part",l:"Working Part-Time",d:"Juggling multiple responsibilities"},
  {v:"self",l:"Self-Employed / Entrepreneur",d:"Building something of my own"},
  {v:"seeking",l:"Actively Seeking Employment",d:"Trusting God in this in-between season"},
  {v:"home",l:"Full-Time Homemaker",d:"The work of home is real and valued"},
  {v:"student",l:"Student",d:"Investing in my future"},
  {v:"retired",l:"Retired",d:"Enjoying a new season of life"},
  {v:"leave",l:"On Leave / Resting",d:"In a season of recovery or rest"},
  {v:"prefer",l:"I'd rather not share right now",d:""},
];
const momOpts = [
  {v:"home",l:"Yes — children at home",d:"Actively in the beautiful chaos of parenting"},
  {v:"grown",l:"Yes — grown children",d:"Motherhood looks different in this season"},
  {v:"both",l:"Yes — children at home & grown",d:"Parenting across the seasons"},
  {v:"expecting",l:"Expecting / Pregnant",d:"A precious new life is on the way"},
  {v:"hoping",l:"Hoping & Trusting for a Child",d:"Holding this desire before God"},
  {v:"no",l:"Not a mother at this time",d:""},
  {v:"prefer",l:"I'd rather not share right now",d:""},
];
const prayerOpts = [
  "My marriage or relationship","My children or family","My career or job search",
  "Finances & provision","My health or a loved one's health","Healing from past hurt",
  "Purpose & calling","Loneliness or community","Faith & drawing closer to God",
  "Peace in a season of uncertainty",
];
const relLabels = Object.fromEntries(relOpts.map(o=>[o.v,o.l]));
const workLabels = Object.fromEntries(workOpts.map(o=>[o.v,o.l]));
const momLabels = Object.fromEntries(momOpts.map(o=>[o.v,o.l]));

const PASSCODE = "well2025";

const gold = "#d4a456";
const copper = "#c4773f";
const bg = "#0a0a0a";
const card = "#111";
const border = "#2a2620";
const cream = "#f5e6c8";
const muted = "#8a7a5c";
const dim = "#5a5448";

const inp = {width:"100%",padding:"12px 14px",borderRadius:"10px",border:`1px solid ${border}`,fontSize:"15px",color:cream,outline:"none",boxSizing:"border-box",background:"#141210",fontFamily:"inherit"};
const lbl = {display:"block",fontSize:"12px",fontWeight:600,color:copper,marginBottom:"6px",letterSpacing:"0.5px"};
const opt = {fontWeight:400,color:dim,letterSpacing:0};

function Card({o,sel,onSel,multi}){
  return(
    <button onClick={()=>onSel(o.v)} style={{display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 16px",borderRadius:"10px",border:sel?`1px solid ${gold}`:`1px solid ${border}`,background:sel?"linear-gradient(135deg,rgba(212,164,86,.12),rgba(196,119,63,.08))":"#141210",cursor:"pointer",textAlign:"left",width:"100%",transition:"all .2s"}}>
      <div style={{width:"18px",height:"18px",borderRadius:multi?"5px":"50%",border:sel?`1.5px solid ${gold}`:"1.5px solid #4a4438",background:sel?gold:"transparent",flexShrink:0,marginTop:"2px",display:"flex",alignItems:"center",justifyContent:"center"}}>
        {sel&&<svg width="10" height="8" viewBox="0 0 11 9" fill="none"><path d="M1 4L4 7.5L10 1" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </div>
      <div>
        <div style={{fontWeight:600,color:cream,fontSize:"14px",lineHeight:1.4,fontFamily:"Georgia,serif"}}>{o.l}</div>
        {o.d&&<div style={{color:muted,fontSize:"12px",marginTop:"3px",lineHeight:1.4}}>{o.d}</div>}
      </div>
    </button>
  );
}

function Sec({ey,title,sub,children}){
  return(
    <div style={{marginBottom:"40px"}}>
      <div style={{marginBottom:"18px"}}>
        <div style={{fontSize:"11px",letterSpacing:"2.5px",textTransform:"uppercase",color:copper,fontWeight:600,marginBottom:"6px"}}>{ey}</div>
        <div style={{fontFamily:"Georgia,serif",fontSize:"19px",fontWeight:700,color:cream}}>{title}</div>
        {sub&&<div style={{fontSize:"13px",color:muted,marginTop:"5px",lineHeight:1.6}}>{sub}</div>}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"9px"}}>{children}</div>
    </div>
  );
}

function LeaderView({onBack}){
  const [entries,setEntries]=useState([]);
  const [loading,setLoading]=useState(true);
  const [err,setErr]=useState("");
  const [unlocked,setUnlocked]=useState(false);
  const [pass,setPass]=useState("");
  const [passErr,setPassErr]=useState("");

  const check=()=>{
    if(pass===PASSCODE){setUnlocked(true);setPassErr("");}
    else setPassErr("That passcode isn't right. Ask another leader if you're not sure.");
  };

  const load=async()=>{
    setLoading(true);setErr("");
    try{
      const r=await window.storage.list("sub:",true);
      const keys=r&&r.keys?r.keys:[];
      const list=[];
      for(const k of keys){
        try{const x=await window.storage.get(k,true);if(x&&x.value)list.push({key:k,...JSON.parse(x.value)});}catch(e){}
      }
      list.sort((a,b)=>new Date(b.submittedAt)-new Date(a.submittedAt));
      setEntries(list);
    }catch(e){setErr("Couldn't load submissions. Try refreshing.");}
    finally{setLoading(false);}
  };

  useEffect(()=>{if(unlocked)load();},[unlocked]);

  if(!unlocked) return(
    <div style={{minHeight:"100vh",background:bg,display:"flex",alignItems:"center",justifyContent:"center",padding:"32px 20px",fontFamily:"'Helvetica Neue',Arial,sans-serif"}}>
      <div style={{maxWidth:"360px",width:"100%",background:card,border:`1px solid ${border}`,borderRadius:"16px",padding:"36px 28px",textAlign:"center"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"20px",fontWeight:700,color:cream,marginBottom:"8px"}}>Group Leader Access</div>
        <div style={{fontSize:"13px",color:muted,marginBottom:"22px",lineHeight:1.6}}>Enter the leader passcode to view sister profiles.</div>
        <input type="password" value={pass} onChange={e=>{setPass(e.target.value);setPassErr("");}} onKeyDown={e=>{if(e.key==="Enter")check();}} placeholder="Passcode" style={{...inp,marginBottom:"12px",textAlign:"center",letterSpacing:"2px",borderColor:passErr?"#a85c5c":border}}/>
        {passErr&&<div style={{color:"#e0a0a0",fontSize:"12px",marginBottom:"12px"}}>{passErr}</div>}
        <button onClick={check} style={{width:"100%",padding:"13px",borderRadius:"10px",border:`1px solid ${gold}`,background:`linear-gradient(135deg,${copper},${gold})`,color:bg,fontSize:"13px",fontWeight:700,cursor:"pointer",letterSpacing:"1px",textTransform:"uppercase",fontFamily:"Georgia,serif",marginBottom:"16px"}}>Unlock</button>
        <button onClick={onBack} style={{background:"none",border:"none",color:dim,fontSize:"12px",cursor:"pointer",textDecoration:"underline"}}>← Back to form</button>
      </div>
    </div>
  );

  return(
    <div style={{minHeight:"100vh",background:bg,fontFamily:"'Helvetica Neue',Arial,sans-serif",padding:"32px 20px 60px"}}>
      <div style={{maxWidth:"640px",margin:"0 auto"}}>
        <button onClick={onBack} style={{background:"none",border:`1px solid ${border}`,borderRadius:"8px",color:muted,fontSize:"12px",padding:"8px 14px",cursor:"pointer",marginBottom:"24px"}}>← Back to form</button>
        <div style={{fontFamily:"Georgia,serif",fontSize:"24px",fontWeight:700,color:cream,marginBottom:"4px"}}>Sister Profiles</div>
        <div style={{fontSize:"13px",color:muted,marginBottom:"8px"}}>{entries.length} submission{entries.length===1?"":"s"} so far</div>
        <div style={{fontSize:"12px",color:dim,marginBottom:"24px",lineHeight:1.6}}>This view is visible to anyone with the form link who taps "Group Leader View." Share the passcode with care.</div>
        <button onClick={load} style={{background:"none",border:`1px solid ${border}`,borderRadius:"8px",color:gold,fontSize:"12px",padding:"8px 14px",cursor:"pointer",marginBottom:"24px"}}>↻ Refresh</button>
        {loading&&<div style={{color:muted,fontSize:"14px"}}>Loading submissions…</div>}
        {err&&<div style={{color:"#e0a0a0",fontSize:"14px"}}>{err}</div>}
        {!loading&&!err&&entries.length===0&&<div style={{color:dim,fontSize:"14px",fontStyle:"italic"}}>No submissions yet. Once someone fills out the form, their profile will appear here.</div>}
        <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
          {entries.map(e=>(
            <div key={e.key} style={{border:`1px solid ${border}`,borderRadius:"12px",padding:"18px 20px",background:card}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:"10px"}}>
                <div style={{fontFamily:"Georgia,serif",fontSize:"17px",fontWeight:700,color:cream}}>{e.firstName} {e.lastName}</div>
                <div style={{fontSize:"11px",color:dim}}>{e.submittedAt?new Date(e.submittedAt).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"}):""}</div>
              </div>
              <div style={{fontSize:"13px",color:muted,lineHeight:1.8}}>
                {e.email&&<div><span style={{color:copper}}>Email:</span> {e.email}</div>}
                {e.phone&&<div><span style={{color:copper}}>Phone:</span> {e.phone}</div>}
                {(e.address||e.city)&&<div><span style={{color:copper}}>Location:</span> {[e.address,e.city].filter(Boolean).join(", ")}</div>}
                {e.relationship&&<div><span style={{color:copper}}>Relationship:</span> {relLabels[e.relationship]||e.relationship}</div>}
                {e.work&&<div><span style={{color:copper}}>Work:</span> {workLabels[e.work]||e.work}</div>}
                {e.mother&&<div><span style={{color:copper}}>Motherhood:</span> {momLabels[e.mother]||e.mother}</div>}
                {e.prayerNeeds&&e.prayerNeeds.length>0&&<div><span style={{color:copper}}>Prayer needs:</span> {e.prayerNeeds.join(", ")}</div>}
                {e.prayerNote&&<div style={{marginTop:"6px",fontStyle:"italic",color:cream}}>"{e.prayerNote}"</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App(){
  const [firstName,setFirstName]=useState("");
  const [lastName,setLastName]=useState("");
  const [email,setEmail]=useState("");
  const [phone,setPhone]=useState("");
  const [address,setAddress]=useState("");
  const [city,setCity]=useState("");
  const [rel,setRel]=useState("");
  const [work,setWork]=useState("");
  const [mom,setMom]=useState("");
  const [pNeeds,setPNeeds]=useState([]);
  const [pNote,setPNote]=useState("");
  const [heard,setHeard]=useState("");
  const [submitted,setSubmitted]=useState(false);
  const [saving,setSaving]=useState(false);
  const [saveErr,setSaveErr]=useState("");
  const [formErr,setFormErr]=useState({});
  const [leaderView,setLeaderView]=useState(false);

  const toggleNeed=n=>setPNeeds(p=>p.includes(n)?p.filter(x=>x!==n):[...p,n]);

  const submit=async()=>{
    if(!firstName.trim()){setFormErr({firstName:"Please share your first name so we can pray for you by name."});return;}
    setSaving(true);setSaveErr("");
    const entry={firstName:firstName.trim(),lastName:lastName.trim(),email:email.trim(),phone:phone.trim(),address:address.trim(),city:city.trim(),relationship:rel,work,mother:mom,prayerNeeds:pNeeds,prayerNote:pNote.trim(),howHeard:heard,submittedAt:new Date().toISOString()};
    const key=`sub:${Date.now()}:${Math.random().toString(36).slice(2,8)}`;
    try{
      const r=await window.storage.set(key,JSON.stringify(entry),true);
      if(!r){setSaveErr("We couldn't save your profile just now. Please try again.");setSaving(false);return;}
      setSubmitted(true);
    }catch(e){setSaveErr("We couldn't save your profile just now. Please try again.");}
    finally{setSaving(false);}
  };

  if(leaderView) return <LeaderView onBack={()=>setLeaderView(false)}/>;

  if(submitted) return(
    <div style={{minHeight:"100vh",background:bg,display:"flex",alignItems:"center",justifyContent:"center",padding:"32px 20px",fontFamily:"'Helvetica Neue',Arial,sans-serif"}}>
      <div style={{background:card,border:`1px solid ${border}`,borderRadius:"20px",padding:"48px 36px",maxWidth:"440px",textAlign:"center"}}>
        <ArcDivider/>
        <div style={{fontFamily:"Georgia,serif",fontSize:"26px",fontWeight:700,color:cream,margin:"20px 0 12px"}}>Welcome, {firstName}</div>
        <div style={{color:muted,fontSize:"14px",lineHeight:1.8,marginBottom:"26px"}}>We are so glad you're here. Your heart is seen, your story matters, and you are not walking this season alone. Our leaders will hold what you've shared with care and prayer.</div>
        <div style={{borderTop:`1px solid ${border}`,borderBottom:`1px solid ${border}`,padding:"18px 0",fontSize:"13px",color:gold,fontStyle:"italic",lineHeight:1.8,fontFamily:"Georgia,serif"}}>
          "But those who drink the water I give them will never thirst again."<br/>
          <span style={{color:copper,fontStyle:"normal",letterSpacing:"1px",fontSize:"11px"}}>JOHN 4:14</span>
        </div>
      </div>
    </div>
  );

  return(
    <div style={{minHeight:"100vh",background:bg,fontFamily:"'Helvetica Neue',Arial,sans-serif",paddingBottom:"60px"}}>
      <div style={{padding:"44px 24px 36px",textAlign:"center",borderBottom:`1px solid #1c1916`}}>
        <img src={LOGO} alt="Women at the Well" style={{width:"170px",height:"170px",objectFit:"contain",margin:"0 auto 8px",display:"block"}}/>
        <div style={{fontSize:"12px",letterSpacing:"3px",textTransform:"uppercase",color:copper,marginBottom:"18px",fontWeight:600}}>2026 · Sister Profile</div>
        <div style={{maxWidth:"380px",margin:"0 auto",fontSize:"13px",color:muted,lineHeight:1.8,fontStyle:"italic",fontFamily:"Georgia,serif"}}>This form helps us pray for you specifically and walk with you intentionally. There are no wrong answers — only honest ones.</div>
      </div>

      <div style={{maxWidth:"540px",margin:"0 auto",padding:"40px 20px 0"}}>

        <Sec ey="Begin Here" title="Your Name" sub="We want to know you — not just your data.">
          <div>
            <label style={lbl}>FIRST NAME <span style={{color:"#a85c5c"}}>*</span></label>
            <input value={firstName} onChange={e=>{setFirstName(e.target.value);setFormErr({});}} placeholder="What your friends call you" style={{...inp,borderColor:formErr.firstName?"#a85c5c":border}}/>
            {formErr.firstName&&<div style={{color:"#e0a0a0",fontSize:"12px",marginTop:"6px"}}>{formErr.firstName}</div>}
          </div>
          <div>
            <label style={lbl}>LAST NAME <span style={opt}>(optional)</span></label>
            <input value={lastName} onChange={e=>setLastName(e.target.value)} placeholder="Completely optional" style={inp}/>
          </div>
          <div>
            <label style={lbl}>EMAIL ADDRESS <span style={opt}>(optional)</span></label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="yourname@email.com" style={inp}/>
          </div>
          <div>
            <label style={lbl}>PHONE NUMBER <span style={opt}>(optional)</span></label>
            <input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="(000) 000-0000" style={inp}/>
          </div>
          <div>
            <label style={lbl}>HOME ADDRESS <span style={opt}>(optional)</span></label>
            <input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Street address" style={inp}/>
          </div>
          <div>
            <label style={lbl}>CITY / AREA <span style={opt}>(optional)</span></label>
            <input value={city} onChange={e=>setCity(e.target.value)} placeholder="City or neighbourhood" style={inp}/>
          </div>
        </Sec>

        <ArcDivider/>
        <div style={{marginTop:"36px"}}>
          <Sec ey="Where I Am" title="My Relationship Season" sub="Wherever you find yourself, you belong here. Select what best reflects where you are right now.">
            {relOpts.map(o=><Card key={o.v} o={o} sel={rel===o.v} onSel={setRel}/>)}
          </Sec>
        </div>

        <Sec ey="Where I Am" title="My Work & Vocation" sub="Your work — paid or unpaid, at home or in an office — is part of your story. Where are you right now?">
          {workOpts.map(o=><Card key={o.v} o={o} sel={work===o.v} onSel={setWork}/>)}
        </Sec>

        <Sec ey="Where I Am" title="Motherhood & Family" sub="Every woman's journey with family is unique and sacred. No season is lesser than another.">
          {momOpts.map(o=><Card key={o.v} o={o} sel={mom===o.v} onSel={setMom}/>)}
        </Sec>

        <ArcDivider flip/>
        <div style={{marginTop:"36px"}}>
          <Sec ey="Carry This With Me" title="Where Can We Pray for You?" sub="Select as many as feel true. This is just between you and your sisters here.">
            {prayerOpts.map(n=><Card key={n} o={{v:n,l:n,d:""}} sel={pNeeds.includes(n)} onSel={toggleNeed} multi/>)}
            <div style={{marginTop:"8px"}}>
              <label style={lbl}>ANYTHING ELSE ON YOUR HEART? <span style={opt}>(optional)</span></label>
              <textarea value={pNote} onChange={e=>setPNote(e.target.value)} rows={3} placeholder="Share as much or as little as you'd like…" style={{...inp,resize:"vertical",lineHeight:1.6}}/>
            </div>
          </Sec>
        </div>

        <Sec ey="Last Thing" title="How Did You Find Us?" sub="">
          {["A friend or family member","My church or pastor","Social media","I've been here before","Other"].map(o=><Card key={o} o={{v:o,l:o,d:""}} sel={heard===o} onSel={setHeard}/>)}
        </Sec>

        <div style={{border:`1px solid ${border}`,borderRadius:"12px",padding:"16px 20px",marginBottom:"28px",fontSize:"13px",color:muted,lineHeight:1.7}}>
          🔒 <strong style={{color:cream}}>Your privacy is sacred to us.</strong> What you share here stays within our leadership team and is used only to pray for you and support your journey. Nothing is shared publicly or without your consent.
        </div>

        {saveErr&&<div style={{border:"1px solid #a85c5c",borderRadius:"10px",padding:"12px 16px",marginBottom:"16px",fontSize:"13px",color:"#e0a0a0",background:"rgba(168,92,92,.08)"}}>{saveErr}</div>}

        <button onClick={submit} disabled={saving} style={{width:"100%",padding:"16px",borderRadius:"12px",border:`1px solid ${gold}`,background:saving?"#3a3024":`linear-gradient(135deg,${copper},${gold})`,color:saving?muted:bg,fontSize:"15px",fontWeight:700,cursor:saving?"default":"pointer",letterSpacing:"1px",textTransform:"uppercase",fontFamily:"Georgia,serif"}}>
          {saving?"Saving…":"Submit My Profile"}
        </button>

        <div style={{textAlign:"center",marginTop:"18px",fontSize:"12px",color:dim,lineHeight:1.6}}>You can update your information at any time by speaking with one of our group leaders.</div>
        <div style={{textAlign:"center",marginTop:"28px"}}>
          <button onClick={()=>setLeaderView(true)} style={{background:"none",border:"none",color:"#3a3028",fontSize:"11px",letterSpacing:"1px",cursor:"pointer",textDecoration:"underline"}}>Group Leader View</button>
        </div>
      </div>
    </div>
  );
}
