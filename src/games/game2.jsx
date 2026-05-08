// games/KasbahGame.jsx
import { useEffect, useRef } from 'react';

export default function KasbahGame() {
  const containerRef = useRef(null);
  const gameInitialized = useRef(false);

  useEffect(() => {
    if (gameInitialized.current) return;
    gameInitialized.current = true;

    const gameHTML = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no"/>
<title>Thawra — Kasbah 1956</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;1,400&family=Space+Mono:wght@400;700&display=swap');

:root{
  --gold:#c4922a;--gold-dim:rgba(196,146,42,0.25);--gold-faint:rgba(196,146,42,0.08);
  --bg:#050300;--bg2:#0a0600;--bg3:#100800;
  --text:#e8d5b0;--text-dim:#9a8560;--text-muted:#5a4220;
  --green:#2d7a3a;--red:#7a2d2d;--blue:#4488ff;
}

*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden;background:var(--bg);font-family:'Crimson Pro',serif;color:var(--text)}

#gc{display:block;width:100vw;height:100vh;cursor:crosshair;background:#000}

#ov{position:fixed;inset:0;pointer-events:none;overflow:hidden}

.hb{
  position:absolute;background:rgba(5,3,0,0.88);
  border:1px solid var(--gold-dim);border-radius:8px;
  padding:5px 12px;font-family:'Space Mono',monospace;
  font-size:11px;color:var(--gold);letter-spacing:1px;text-transform:uppercase;
}
#hloc{top:14px;left:14px}
#hsc{top:14px;right:140px}
#hitm{top:14px;right:14px}

#stambar{position:absolute;top:62px;right:14px;width:120px;height:4px;background:rgba(255,255,255,0.06);border-radius:2px;overflow:hidden}
#stamfill{height:100%;background:linear-gradient(90deg,var(--gold),#ffe0a0);width:100%;transition:width 0.15s}

#daybar{position:absolute;top:62px;left:14px;right:140px;height:2px;background:rgba(255,255,255,0.06);border-radius:1px}
#dayfill{height:100%;background:linear-gradient(90deg,var(--gold),#ffe0a0);border-radius:1px;width:50%;transition:width 1s}

#xhair{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:12px;height:12px;pointer-events:none}
#xhair::before,#xhair::after{content:'';position:absolute;background:rgba(196,146,42,0.6);border-radius:1px}
#xhair::before{width:12px;height:1px;top:5.5px;left:0}
#xhair::after{width:1px;height:12px;left:5.5px;top:0}

#stealth{position:absolute;top:50%;left:50%;transform:translate(-50%,-80px);font-family:'Space Mono',monospace;font-size:10px;color:var(--text-muted);letter-spacing:2px;opacity:0;transition:opacity 0.3s;pointer-events:none}

#eprompt{
  position:absolute;top:42%;left:50%;transform:translate(-50%,-50%);
  display:none;flex-direction:column;align-items:center;gap:8px;
}
#eprompt-key{
  width:40px;height:40px;border:2px solid var(--gold);border-radius:8px;
  background:rgba(5,3,0,0.92);display:flex;align-items:center;justify-content:center;
  font-family:'Space Mono',monospace;font-weight:700;font-size:18px;color:var(--gold);
  animation:pulse 1.1s infinite;
}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(196,146,42,0.5)}50%{box-shadow:0 0 0 8px rgba(196,146,42,0)}}
#eprompt-label{font-family:'Space Mono',monospace;font-size:11px;color:var(--text);letter-spacing:2px;text-transform:uppercase;background:rgba(5,3,0,0.88);padding:4px 12px;border-radius:20px;border:1px solid var(--gold-dim);white-space:nowrap}

#mm{position:absolute;bottom:130px;right:14px;width:90px;height:90px;background:rgba(5,3,0,0.85);border:1px solid var(--gold-dim);border-radius:8px;overflow:hidden}

#detected{position:absolute;top:22%;left:50%;transform:translateX(-50%);font-family:'Space Mono',monospace;font-size:16px;color:#ff4444;letter-spacing:4px;opacity:0;pointer-events:none;transition:opacity 0.4s;white-space:nowrap;text-shadow:0 0 20px rgba(255,68,68,0.5)}

#sflash{position:absolute;top:72px;left:50%;transform:translateX(-50%);font-family:'Space Mono',monospace;font-size:13px;color:var(--green);opacity:0;pointer-events:none;transition:opacity 0.3s;white-space:nowrap}

#shake{position:fixed;inset:0;pointer-events:none;z-index:200;opacity:0}
#shake.active{opacity:1;animation:shake 0.4s ease-in-out}
@keyframes shake{0%,100%{transform:translate(0,0)}25%{transform:translate(-4px,2px)}50%{transform:translate(4px,-2px)}75%{transform:translate(-2px,-4px)}}

#mbox{position:absolute;bottom:14px;left:14px;right:14px;background:rgba(5,3,0,0.9);border:1px solid var(--gold-dim);border-radius:10px;padding:11px 16px}
#mtitle{font-family:'Space Mono',monospace;font-size:9px;color:var(--gold);letter-spacing:2px;text-transform:uppercase;margin-bottom:4px}
#mtext{font-size:13px;color:var(--text);line-height:1.5}
#chint{font-family:'Space Mono',monospace;font-size:10px;color:var(--text-muted);margin-top:5px}

#toast{
  position:absolute;top:70px;left:50%;transform:translateX(-50%);
  background:rgba(5,3,0,0.97);border:1px solid var(--green);border-radius:10px;
  padding:10px 18px;display:flex;align-items:center;gap:12px;
  pointer-events:none;opacity:0;transition:opacity 0.4s;white-space:nowrap;
}
#toast.show{opacity:1}
.ti{font-size:22px}
.tt{font-family:'Space Mono',monospace;font-size:12px;color:var(--text)}
.ts{font-size:10px;color:var(--green);letter-spacing:1px;text-transform:uppercase;margin-top:2px}

#intro{
  position:fixed;inset:0;background:rgba(5,3,0,0.98);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  z-index:100;gap:20px;
}
.intro-title{font-family:'Space Mono',monospace;font-size:clamp(18px,4vw,36px);color:var(--gold);letter-spacing:6px;text-transform:uppercase;text-align:center}
.intro-sub{font-size:clamp(14px,2vw,18px);color:var(--text-dim);text-align:center;max-width:500px;line-height:1.7}
.intro-facts{display:flex;gap:24px;flex-wrap:wrap;justify-content:center}
.ifact{background:var(--gold-faint);border:1px solid var(--gold-dim);border-radius:10px;padding:14px 20px;font-size:12px;color:var(--text-dim);text-align:center;max-width:140px}
.ifact span{display:block;font-size:22px;margin-bottom:6px}
.start-btn{
  background:var(--gold);color:var(--bg);border:none;border-radius:10px;
  padding:14px 40px;font-family:'Space Mono',monospace;font-size:13px;
  letter-spacing:3px;text-transform:uppercase;cursor:pointer;font-weight:700;
  transition:all 0.2s;margin-top:8px;
}
.start-btn:hover{background:#d4a240;transform:translateY(-2px);box-shadow:0 8px 24px rgba(196,146,42,0.3)}
.intro-line{width:200px;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent)}

#victory{
  position:fixed;inset:0;background:rgba(5,3,0,0.98);
  display:none;flex-direction:column;align-items:center;justify-content:center;
  z-index:300;gap:24px;pointer-events:all;
}
.vic-title{font-family:'Space Mono',monospace;font-size:clamp(24px,5vw,48px);color:var(--gold);letter-spacing:4px;text-transform:uppercase;text-align:center}
.vic-sub{font-size:clamp(14px,2.5vw,20px);color:var(--text-dim);text-align:center;max-width:600px;line-height:1.8}
.vic-stats{display:flex;gap:32px;flex-wrap:wrap;justify-content:center}
.vstat{text-align:center}
.vstat-num{font-family:'Space Mono',monospace;font-size:36px;color:var(--gold)}
.vstat-label{font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-top:4px}

#dlg-panel{
  position:absolute;bottom:0;left:0;right:0;
  background:linear-gradient(180deg,rgba(5,3,0,0) 0%,rgba(5,3,0,0.98) 7%);
  padding:6px 16px 16px;display:none;pointer-events:all;
}
#dlg-inner{border:1px solid rgba(196,146,42,0.3);border-radius:12px;background:rgba(8,5,0,0.97);overflow:hidden}

#dlg-hdr{display:flex;align-items:stretch;border-bottom:1px solid rgba(196,146,42,0.15)}
#portrait-wrap{width:88px;min-height:88px;background:#0a0601;border-right:1px solid rgba(196,146,42,0.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;position:relative}
#portrait-canvas{width:88px;height:88px}
#npc-info{padding:12px 16px;flex:1;display:flex;flex-direction:column;justify-content:center}
#npc-name{font-size:17px;font-weight:600;color:#f0ddb0;margin-bottom:2px}
#npc-role{font-family:'Space Mono',monospace;font-size:10px;color:var(--gold);letter-spacing:1px;text-transform:uppercase;margin-bottom:8px}
#lang-bar{display:flex;gap:6px}
.lbtn{padding:3px 10px;border-radius:5px;border:1px solid rgba(196,146,42,0.25);background:transparent;font-size:10px;font-family:'Space Mono',monospace;color:var(--text-muted);cursor:pointer;transition:all 0.15s}
.lbtn.active{background:rgba(196,146,42,0.15);color:var(--gold);border-color:var(--gold)}
.lbtn:hover{color:var(--gold)}

#dlg-body{padding:14px 16px 10px}
#dlg-text{font-size:15px;color:var(--text);line-height:1.75;min-height:56px;margin-bottom:12px;border-left:2px solid rgba(196,146,42,0.3);padding-left:12px;font-style:italic}
#typing-cur{display:inline-block;width:2px;height:14px;background:var(--gold);margin-left:2px;animation:blink 0.7s infinite;vertical-align:middle}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}

#q-wrap{display:none}
#q-label{font-family:'Space Mono',monospace;font-size:9px;color:var(--text-muted);letter-spacing:2px;text-transform:uppercase;margin-bottom:8px}
#q-list{display:flex;flex-direction:column;gap:6px}
.qbtn{
  display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;
  background:var(--gold-faint);border:1px solid rgba(196,146,42,0.15);border-radius:8px;
  padding:9px 13px;cursor:pointer;font-size:14px;color:var(--text-dim);
  transition:all 0.15s;font-family:'Crimson Pro',serif;line-height:1.4;
}
.qbtn:hover:not(:disabled){background:rgba(196,146,42,0.12);border-color:rgba(196,146,42,0.4);color:var(--text)}
.qbtn:disabled{opacity:0.3;cursor:not-allowed;text-decoration:line-through}
.qico{font-size:14px;margin-top:1px;flex-shrink:0}

#dlg-foot{display:flex;justify-content:space-between;align-items:center;padding:8px 16px;border-top:1px solid rgba(196,146,42,0.1)}
#badge-area{display:flex;align-items:center;gap:8px;font-family:'Space Mono',monospace;font-size:10px;color:var(--text-muted)}
#badge-ico{font-size:18px;opacity:0.5}
#close-btn{background:transparent;border:1px solid rgba(196,146,42,0.2);border-radius:6px;padding:5px 16px;font-family:'Space Mono',monospace;font-size:10px;color:var(--text-muted);cursor:pointer;letter-spacing:1px;text-transform:uppercase;transition:all 0.15s;pointer-events:all}
#close-btn:hover{color:var(--gold);border-color:var(--gold)}

#know-panel{
  position:fixed;inset:0;background:rgba(5,3,0,0.97);
  display:none;z-index:50;overflow-y:auto;pointer-events:all;padding:30px;
}
#know-inner{max-width:700px;margin:0 auto}
#know-title{font-family:'Space Mono',monospace;font-size:12px;color:var(--gold);letter-spacing:3px;text-transform:uppercase;margin-bottom:24px;padding-bottom:10px;border-bottom:1px solid var(--gold-dim)}
.know-card{background:var(--gold-faint);border:1px solid var(--gold-dim);border-radius:10px;padding:18px;margin-bottom:16px;opacity:0.3;transition:opacity 0.3s}
.know-card.unlocked{opacity:1}
.kc-head{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.kc-ico{font-size:24px}
.kc-name{font-size:16px;font-weight:600;color:#f0ddb0}
.kc-role{font-family:'Space Mono',monospace;font-size:10px;color:var(--gold);letter-spacing:1px;text-transform:uppercase}
.kc-bio{font-size:13px;color:var(--text-dim);line-height:1.6}
.kc-locked{font-family:'Space Mono',monospace;font-size:10px;color:var(--text-muted);letter-spacing:2px;text-transform:uppercase}
#know-close{position:absolute;top:20px;right:24px;background:transparent;border:1px solid var(--gold-dim);border-radius:6px;padding:6px 16px;font-family:'Space Mono',monospace;font-size:10px;color:var(--text-muted);cursor:pointer;letter-spacing:1px;text-transform:uppercase;transition:all 0.15s}
#know-close:hover{color:var(--gold);border-color:var(--gold)}
</style>
<base target="_blank">
</head>
<body>

<div id="intro">
  <div class="intro-line"></div>
  <div class="intro-title">ثورة · Thawra · Révolution</div>
  <div class="intro-sub">Walk the narrow alleys of the Kasbah of Algiers, 1956.<br>Speak with the martyrs of the revolution. Learn their stories.</div>
  <div class="intro-facts">
    <div class="ifact"><span>🏙️</span>Kasbah d'Alger<br>1956</div>
    <div class="ifact"><span>📜</span>3 Historical<br>Figures</div>
    <div class="ifact"><span>🌍</span>FR · AR · DZ<br>Languages</div>
    <div class="ifact"><span>🎯</span>Knowledge<br>Badges</div>
  </div>
  <button class="start-btn" onclick="startGame()">Entrer dans la Casbah →</button>
  <div style="font-family:monospace;font-size:10px;color:var(--text-muted);letter-spacing:2px">WASD — MOVE &nbsp;·&nbsp; SHIFT — SPRINT &nbsp;·&nbsp; CTRL — CROUCH &nbsp;·&nbsp; MOUSE — LOOK &nbsp;·&nbsp; E — TALK &nbsp;·&nbsp; TAB — KNOWLEDGE</div>
  <div class="intro-line"></div>
</div>

<div id="victory">
  <div class="intro-line"></div>
  <div class="vic-title">✦ L'Algérie Libre ✦</div>
  <div class="vic-sub">You have honored the martyrs of the revolution.<br>Their testimonies live on through your knowledge.</div>
  <div class="vic-stats">
    <div class="vstat"><div class="vstat-num" id="vic-score">0</div><div class="vstat-label">Score</div></div>
    <div class="vstat"><div class="vstat-num" id="vic-badges">0/3</div><div class="vstat-label">Badges</div></div>
    <div class="vstat"><div class="vstat-num" id="vic-pamps">0/3</div><div class="vstat-label">Pamphlets</div></div>
    <div class="vstat"><div class="vstat-num" id="vic-time">0:00</div><div class="vstat-label">Time</div></div>
  </div>
  <button class="start-btn" onclick="location.reload()">Rejouer ↻</button>
  <div class="intro-line"></div>
</div>

<canvas id="gc"></canvas>

<div id="ov">
  <div class="hb" id="hloc">Algiers — Kasbah, 1956</div>
  <div class="hb" id="hsc">Score: 0</div>
  <div class="hb" id="hitm">Badges: 0/3</div>
  <div id="daybar"><div id="dayfill"></div></div>
  <div id="stambar"><div id="stamfill"></div></div>
  <div id="xhair"></div>
  <div id="stealth">🤏 STEALTH MODE</div>
  <div id="eprompt"><div id="eprompt-key">E</div><div id="eprompt-label">—</div></div>
  <div id="mm"><canvas id="mc" width="90" height="90"></canvas></div>
  <div id="detected">⚠ DETECTED</div>
  <div id="sflash">+20 pts</div>
  <div id="shake"></div>
  <div id="toast"><span class="ti" id="ti">🏅</span><div><div class="tt" id="tt">Badge Unlocked!</div><div class="ts" id="ts">Knowledge +1</div></div></div>

  <div id="dlg-panel">
    <div id="dlg-inner">
      <div id="dlg-hdr">
        <div id="portrait-wrap"><canvas id="portrait-canvas" width="88" height="88"></canvas></div>
        <div id="npc-info">
          <div id="npc-name">—</div>
          <div id="npc-role">—</div>
          <div id="lang-bar">
            <button class="lbtn active" data-lang="fr">FR</button>
            <button class="lbtn" data-lang="ar">AR</button>
            <button class="lbtn" data-lang="dz">DZ</button>
          </div>
        </div>
      </div>
      <div id="dlg-body">
        <div id="dlg-text"><span id="typed-text"></span><span id="typing-cur"></span></div>
        <div id="q-wrap">
          <div id="q-label">Ask a question ↓</div>
          <div id="q-list"></div>
        </div>
      </div>
      <div id="dlg-foot">
        <div id="badge-area"><span id="badge-ico">🏅</span><span id="badge-lbl">Complete dialogue to unlock badge</span></div>
        <button id="close-btn">Close [Esc]</button>
      </div>
    </div>
  </div>

  <div id="mbox">
    <div id="mtitle">Mission</div>
    <div id="mtext">Walk through the Kasbah. Approach a glowing figure and press E to speak with a historical figure of the revolution. Avoid French patrols!</div>
    <div id="chint">WASD — move &nbsp;·&nbsp; SHIFT — sprint &nbsp;·&nbsp; CTRL — crouch &nbsp;·&nbsp; Mouse — look &nbsp;·&nbsp; E — talk &nbsp;·&nbsp; Tab — Knowledge Bank &nbsp;·&nbsp; Esc — close</div>
  </div>
</div>

<div id="know-panel" style="position:fixed">
  <button id="know-close" onclick="toggleKnowledge()">✕ Close</button>
  <div id="know-inner">
    <div id="know-title">📚 Knowledge Bank — Revealed Testimonies</div>
    <div id="know-cards"></div>
  </div>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
// NPC DATA
const NPC_DATA = {
  hassiba:{
    id:"hassiba",name:"Hassiba Ben Bouali",
    role:"FLN Bomber Cell — Algiers Network",
    portrait:{skin:0xc8a070,hair:0x1a0a00,hijab:0x3a5a3a,shirt:0x2a4a2a},
    badge:{icon:"🌹",label:"Hassiba Ben Bouali — Martyr of Algiers",sub:"Battle of Algiers Network Unlocked"},
    bio:{
      fr:"Hassiba Ben Bouali était une militante de 19 ans du réseau FLN d'Alger. Née en 1938, elle rejoignit la résistance urbaine sous Yacef Saâdi et fut tuée lors de la destruction de sa cachette par les parachutistes français.",
      ar:"حسيبة بن بوعلي كانت ناشطة في شبكة جبهة التحرير الوطني بالجزائر العاصمة",
      dz:"حسيبة بن بوعلي كانت مناضلة شابة مع شبكة الفلن في العاصمة"
    },
    questions:[
      {id:"q1",icon:"👤",text:{fr:"Comment avez-vous rejoint le FLN ?",ar:"كيف انضممتِ إلى جبهة التحرير الوطني؟",dz:"كيفاش دخلتي للفلن？"},
       answer:{fr:"J'avais 17 ans quand j'ai vu les images du massacre.",ar:"كان عمري 17 سنة",dz:"كان عمري 17 عام"}}
    ]
  },
  ali:{
    id:"ali",name:"Ali la Pointe",
    role:"FLN Urban Commander — Kasbah",
    portrait:{skin:0xb08860,hair:0x0a0500,hijab:null,shirt:0x4a2a10},
    badge:{icon:"⚔️",label:"Ali la Pointe — Lion of the Kasbah",sub:"Urban Guerrilla Network Unlocked"},
    bio:{fr:"Ali Ammar, dit Ali la Pointe, fut l'un des plus redoutables combattants.",ar:"علي عمار",dz:"علي عمار"},
    questions:[{id:"q1",icon:"🔄",text:{fr:"Comment êtes-vous passé de criminel à combattant ?",ar:"كيف تحولت؟",dz:"كيفاش تبدلت؟"},
      answer:{fr:"En prison, j'ai vu comment la France traitait les Algériens.",ar:"في السجن",dz:"في الحبس"}}]
  },
  larbi:{
    id:"larbi",name:"Larbi Ben M'hidi",
    role:"FLN Co-Founder",
    portrait:{skin:0xb89068,hair:0x150a00,hijab:null,shirt:0x1a2a1a},
    badge:{icon:"🌟",label:"Larbi Ben M'hidi — Symbol of the Revolution",sub:"FLN Founding Circle Unlocked"},
    bio:{fr:"Mohamed Larbi Ben M'hidi, co-fondateur du FLN.",ar:"محمد لعربي بن مهيدي",dz:"لعربي بن مهيدي"},
    questions:[{id:"q1",icon:"📅",text:{fr:"Qu'est-ce qui a motivé le 1er novembre 1954 ?",ar:"ما الذي دفع إلى أول نوفمبر؟",dz:"شنو دفع لأول نوفمبر؟"},
      answer:{fr:"124 ans d'occupation.",ar:"124 سنة احتلال",dz:"124 عام احتلال"}}]
  }
};

// Dialogue System
class DialogueSystem {
  constructor(){
    this.active=false; this.npc=null; this.lang='fr';
    this.askedQ=new Set(); this.typingTimer=null;
    this.badgesUnlocked=new Set();
    this.panel=document.getElementById('dlg-panel');
    this._bindUI();
  }
  _bindUI(){
    document.getElementById('close-btn').onclick=()=>this.close();
    document.querySelectorAll('.lbtn').forEach(b=>{
      b.onclick=()=>{
        this.lang=b.dataset.lang;
        document.querySelectorAll('.lbtn').forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
        if(this.npc) this._showBio();
      };
    });
  }
  open(npc){
    this.active=true; this.npc=npc; this.askedQ.clear();
    dialogOpen=true;
    if(pointerLocked) document.exitPointerLock();
    this._drawPortrait(npc);
    document.getElementById('npc-name').textContent=npc.name;
    document.getElementById('npc-role').textContent=npc.role;
    document.getElementById('badge-ico').textContent=npc.badge.icon;
    this.panel.style.display='block';
    this._showBio();
  }
  close(){
    this.active=false; this.npc=null; dialogOpen=false;
    this.panel.style.display='none';
    if(this.typingTimer) clearTimeout(this.typingTimer);
  }
  _showBio(){
    this._typeText(this.npc.bio[this.lang], ()=>this._renderQuestions());
  }
  _renderQuestions(){
    const list=document.getElementById('q-list');
    list.innerHTML='';
    this.npc.questions.forEach(q=>{
      const btn=document.createElement('button');
      btn.className='qbtn';
      btn.innerHTML='<span class="qico">'+q.icon+'</span><span>'+q.text[this.lang]+'</span>';
      btn.onclick=()=>this._answerQ(q,btn);
      list.appendChild(btn);
    });
    document.getElementById('q-wrap').style.display='block';
  }
  _answerQ(q,btn){
    btn.disabled=true;
    this.askedQ.add(q.id);
    this._typeText(q.answer[this.lang],()=>{
      if(this.askedQ.size===this.npc.questions.length) this._tryUnlock();
    });
  }
  _typeText(text,onDone){
    if(this.typingTimer) clearTimeout(this.typingTimer);
    const el=document.getElementById('typed-text');
    el.textContent=''; let i=0;
    const tick=()=>{
      if(i<=text.length){ el.textContent=text.slice(0,i); i++; this.typingTimer=setTimeout(tick,16); }
      else if(onDone) onDone();
    };
    tick();
  }
  _tryUnlock(){
    if(this.badgesUnlocked.has(this.npc.id)) return;
    this.badgesUnlocked.add(this.npc.id);
    badgesEarned++;
    document.getElementById('hitm').textContent='Badges: '+badgesEarned+'/3';
    checkVictory();
  }
  _drawPortrait(npc){
    const cv=document.getElementById('portrait-canvas');
    const ctx=cv.getContext('2d');
    ctx.fillStyle='#0a0601'; ctx.fillRect(0,0,88,88);
    ctx.fillStyle='#c8a070'; ctx.beginPath(); ctx.ellipse(44,44,17,20,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#1a0a00'; ctx.beginPath(); ctx.ellipse(38,43,3,2.5,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(50,43,3,2.5,0,0,Math.PI*2); ctx.fill();
  }
}

// THREE.JS Setup
const canvas=document.getElementById('gc');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.shadowMap.enabled=true;
renderer.setClearColor(0x050200);

const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x150a00,0.038);

const camera=new THREE.PerspectiveCamera(72,window.innerWidth/window.innerHeight,0.05,60);
camera.position.set(0,1.65,0);

// Lighting
const ambient=new THREE.AmbientLight(0x4d3010,1.0); scene.add(ambient);
const sun=new THREE.DirectionalLight(0xffe0a0,0.7);
sun.position.set(8,14,8); sun.castShadow=true;
scene.add(sun);

// Simple ground
const groundMat=new THREE.MeshLambertMaterial({color:0x7a6040});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(50,50),groundMat);
ground.rotation.x=-Math.PI/2;
ground.receiveShadow=true;
scene.add(ground);

// Add some walls/buildings
const wallMat=new THREE.MeshLambertMaterial({color:0xc4a882});
const positions=[[-8,0,-6],[8,0,-6],[-6,0,8],[6,0,8],[-12,0,0],[12,0,0],[0,0,-12],[0,0,12]];
positions.forEach(pos=>{
  const wall=new THREE.Mesh(new THREE.BoxGeometry(1.5,3,1.5),wallMat);
  wall.position.set(pos[0],1.5,pos[2]);
  wall.castShadow=true;
  scene.add(wall);
});

// Stars
const starPos=[];
for(let i=0;i<800;i++) starPos.push((Math.random()-.5)*80,(4+Math.random()*16),(Math.random()-.5)*80);
const starGeo=new THREE.BufferGeometry();
starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));
const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:0.07}));
scene.add(stars);

// Game State
const keys={};
let yaw=-Math.PI/4,pitch=-0.2,pointerLocked=false,dialogOpen=false,gameStarted=false;
let score=0,badgesEarned=0,pampsCollected=0,gameTime=0,victoryShown=false;
let isSprinting=false,isCrouching=false,stamina=100;
let audioCtx=null,nearestNPC=null;
const dlgSystem=new DialogueSystem();

// NPCs
const NPC_POSITIONS=[{x:-8,z:-8,data:NPC_DATA.hassiba},{x:8,z:-10,data:NPC_DATA.ali},{x:-2,z:12,data:NPC_DATA.larbi}];
const npcs=[];
NPC_POSITIONS.forEach(pos=>{
  const g=new THREE.Group();
  g.position.set(pos.x,0,pos.z);
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.65,0.85,0.45),new THREE.MeshLambertMaterial({color:0xc4922a}));
  body.position.y=0.65; g.add(body);
  const head=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.55,0.55),new THREE.MeshLambertMaterial({color:0xf5cba7}));
  head.position.y=1.3; g.add(head);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.9,2.1,32),new THREE.MeshBasicMaterial({color:0xc4922a,transparent:true,opacity:0.12,side:THREE.DoubleSide}));
  ring.rotation.x=-Math.PI/2; ring.position.y=0.02; g.add(ring);
  scene.add(g);
  npcs.push({g,ringMat:ring.material,data:pos.data});
});

// Pamphlets
const PAMP_POSITIONS=[{x:4,z:-9},{x:-9,z:4},{x:13,z:11}];
const pamphlets=[];
PAMP_POSITIONS.forEach((p,i)=>{
  const m=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.02,0.4),new THREE.MeshLambertMaterial({color:0xf0ddb0}));
  m.position.set(p.x,0.18,p.z);
  const gl=new THREE.PointLight(0xc4922a,1.5,3);
  gl.position.set(p.x,0.8,p.z);
  scene.add(m); scene.add(gl);
  pamphlets.push({mesh:m,glow:gl,collected:false});
});

// Guards
const guardPositions=[[-4,-4],[4,-4],[4,4],[-4,4]];
const guards=[];
guardPositions.forEach(pos=>{
  const g=new THREE.Group();
  g.position.set(pos[0],0,pos[1]);
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.52,0.82,0.30),new THREE.MeshLambertMaterial({color:0x1a3388}));
  body.position.y=0.97; g.add(body);
  const head=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.38,0.36),new THREE.MeshLambertMaterial({color:0xc8a080}));
  head.position.y=1.58; g.add(head);
  scene.add(g);
  guards.push({g,pos,idx:0});
});

function startGame(){
  gameStarted=true;
  document.getElementById('intro').style.display='none';
  canvas.requestPointerLock();
}

function toggleKnowledge(){
  const panel=document.getElementById('know-panel');
  panel.style.display=panel.style.display==='block'?'none':'block';
  if(pointerLocked) document.exitPointerLock();
}

function checkVictory(){
  if(badgesEarned>=3 && !victoryShown){
    victoryShown=true;
    document.getElementById('vic-score').textContent=score;
    document.getElementById('vic-badges').textContent=badgesEarned+'/3';
    document.getElementById('victory').style.display='flex';
    if(pointerLocked) document.exitPointerLock();
  }
}

function updateKnowledgeCards(){
  const wrap=document.getElementById('know-cards');
  wrap.innerHTML='';
  Object.values(NPC_DATA).forEach(npc=>{
    const unlocked=dlgSystem.badgesUnlocked.has(npc.id);
    const card=document.createElement('div');
    card.className='know-card'+(unlocked?' unlocked':'');
    card.innerHTML=unlocked?'<div class="kc-head"><span class="kc-ico">'+npc.badge.icon+'</span><div><div class="kc-name">'+npc.name+'</div><div class="kc-role">'+npc.role+'</div></div></div><div class="kc-bio">'+npc.bio.fr+'</div>':'<div class="kc-head"><span class="kc-ico">🔒</span><div><div class="kc-name">'+npc.name+'</div><div class="kc-role">'+npc.role+'</div></div></div><div class="kc-locked">Approach and speak to unlock</div>';
    wrap.appendChild(card);
  });
}

function flashScore(msg){ const el=document.getElementById('sflash'); el.textContent=msg; el.style.opacity='1'; setTimeout(()=>el.style.opacity='0',1600); }

// Input handlers
canvas.addEventListener('click',()=>{ if(!pointerLocked&&!dialogOpen&&gameStarted) canvas.requestPointerLock(); });
document.addEventListener('pointerlockchange',()=>{ pointerLocked=document.pointerLockElement===canvas; });
document.addEventListener('mousemove',e=>{
  if(!pointerLocked||dialogOpen) return;
  yaw-=e.movementX*0.0022;
  pitch=Math.max(-0.75,Math.min(0.5,pitch-e.movementY*0.0022));
});
document.addEventListener('keydown',e=>{
  keys[e.code]=true;
  if(e.code==='ShiftLeft') isSprinting=true;
  if(e.code==='ControlLeft') isCrouching=true;
  if(e.code==='KeyE'&&nearestNPC&&!dialogOpen) dlgSystem.open(nearestNPC.data);
  if(e.code==='Escape'&&dialogOpen) dlgSystem.close();
  if(e.code==='Tab'){e.preventDefault();toggleKnowledge();}
});
document.addEventListener('keyup',e=>{
  keys[e.code]=false;
  if(e.code==='ShiftLeft') isSprinting=false;
  if(e.code==='ControlLeft') isCrouching=false;
});

// Game loop
let prevTime=performance.now();
function animate(){
  requestAnimationFrame(animate);
  const now=performance.now();
  const dt=Math.min((now-prevTime)/1000,0.05);
  prevTime=now;
  const t=Date.now()/1000;
  
  if(gameStarted && !victoryShown) gameTime+=dt;
  
  // Stamina
  if(isSprinting && stamina>0) stamina-=dt*35;
  else if(!isSprinting && stamina<100) stamina+=dt*20;
  document.getElementById('stamfill').style.width=stamina+'%';
  
  // Player movement
  if(!dialogOpen){
    let spd=4;
    if(isSprinting && stamina>0) spd=7;
    if(isCrouching) spd=1.5;
    
    const mv=new THREE.Vector3();
    if(keys['KeyW']||keys['ArrowUp']) mv.z-=1;
    if(keys['KeyS']||keys['ArrowDown']) mv.z+=1;
    if(keys['KeyA']||keys['ArrowLeft']) mv.x-=1;
    if(keys['KeyD']||keys['ArrowRight']) mv.x+=1;
    if(mv.length()>0){
      mv.normalize().multiplyScalar(spd*dt);
      mv.applyEuler(new THREE.Euler(0,yaw,0));
      let newX=camera.position.x+mv.x;
      let newZ=camera.position.z+mv.z;
      newX=Math.max(-22,Math.min(22,newX));
      newZ=Math.max(-22,Math.min(22,newZ));
      camera.position.x=newX;
      camera.position.z=newZ;
    }
    const targetHeight=isCrouching?1.0:1.65;
    camera.position.y+=(targetHeight-camera.position.y)*0.15;
  }
  camera.rotation.order='YXZ';
  camera.rotation.y=yaw;
  camera.rotation.x=pitch;
  
  // Pamphlets
  pamphlets.forEach(p=>{
    if(p.collected) return;
    const dx=camera.position.x-p.mesh.position.x;
    const dz=camera.position.z-p.mesh.position.z;
    if(Math.sqrt(dx*dx+dz*dz)<1.5){
      p.collected=true;
      scene.remove(p.mesh);
      scene.remove(p.glow);
      pampsCollected++;
      score+=20;
      flashScore('+20 pts — Pamphlet collected!');
      document.getElementById('hsc').textContent='Score: '+score;
    }
  });
  
  // NPC proximity
  let closest=null,closestD=Infinity;
  npcs.forEach(n=>{
    const dx=camera.position.x-n.g.position.x;
    const dz=camera.position.z-n.g.position.z;
    const d=Math.sqrt(dx*dx+dz*dz);
    n.ringMat.opacity=d<3.2?0.18:0.05;
    if(d<3.2 && d<closestD){closestD=d;closest=n;}
  });
  nearestNPC=closest;
  document.getElementById('eprompt').style.display=closest&&!dialogOpen?'flex':'none';
  if(closest) document.getElementById('eprompt-label').textContent=closest.data.name;
  
  // Guards
  guards.forEach(g=>{
    g.g.rotation.y=Math.sin(t)*0.5;
    const dx=camera.position.x-g.g.position.x;
    const dz=camera.position.z-g.g.position.z;
    const dist=Math.sqrt(dx*dx+dz*dz);
    if(dist<2.5) score=Math.max(0,score-Math.round(dt*12));
  });
  
  document.getElementById('hsc').textContent='Score: '+score;
  document.getElementById('hitm').textContent='Badges: '+badgesEarned+'/3';
  
  renderer.render(scene,camera);
}

// Initialize
window.startGame=startGame;
window.toggleKnowledge=toggleKnowledge;
window.updateKnowledgeCards=updateKnowledgeCards;
window.flashScore=flashScore;
animate();
<\/script>
</body>
</html>`;

    const iframe = document.createElement('iframe');
    iframe.srcDoc = gameHTML;
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.sandbox = 'allow-same-origin allow-scripts allow-popups allow-forms allow-modals allow-pointer-lock';
    iframe.allow = 'pointer-lock; autoplay';
    
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
      containerRef.current.appendChild(iframe);
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  return <div ref={containerRef} style={{ width: '100%', height: '100%', background: '#050300' }} />;
}