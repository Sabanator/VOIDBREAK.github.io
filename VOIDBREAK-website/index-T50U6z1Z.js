(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Math.PI*2;function t(e,t,n){return e<t?t:e>n?n:e}function n(e,t,n){return e+(t-e)*n}function r(e,t,r,i){return n(e,t,1-Math.exp(-r*i))}function i(e=0,t=1){return e+Math.random()*(t-e)}function a(e){return e[Math.floor(Math.random()*e.length)]}function o(e){return`#${e.toString(16).padStart(6,`0`)}`}function s(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e4?`${(e/1e3).toFixed(e>=1e5?0:1)}K`:Math.round(e).toLocaleString(`en-US`)}function c(e){let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${(t%60).toString().padStart(2,`0`)}`}var l={pistol:{freq:210,endFreq:65,duration:.14,noise:.1,filter:1900,gain:.3,type:`square`},smg:{freq:260,endFreq:110,duration:.07,noise:.06,filter:2600,gain:.17,type:`square`},shotgun:{freq:110,endFreq:38,duration:.32,noise:.26,filter:1200,gain:.4,type:`sawtooth`},rifle:{freq:190,endFreq:52,duration:.2,noise:.14,filter:2400,gain:.32,type:`square`},beam:{freq:980,endFreq:360,duration:.12,noise:.015,filter:4200,gain:.11,type:`sine`},cannon:{freq:74,endFreq:28,duration:.42,noise:.22,filter:800,gain:.42,type:`sawtooth`},launcher:{freq:130,endFreq:48,duration:.24,noise:.16,filter:1400,gain:.3,type:`triangle`},blade:{freq:420,endFreq:1250,duration:.22,noise:.05,filter:3e3,gain:.2,type:`sine`},bow:{freq:760,endFreq:140,duration:.34,noise:.035,filter:5200,gain:.3,type:`sine`},lightning:{freq:1200,endFreq:90,duration:.38,noise:.24,filter:6800,gain:.34,type:`sawtooth`}},u=class{ctx=null;master=null;noiseBuffer=null;volume=.65;muted=!1;paused=!1;lastShot=0;lastHit=0;ambientGain=null;get ready(){return this.ctx!==null}init(){if(this.ctx)this.ctx.resume();else try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let n=t.createGain();n.gain.value=this.muted?0:this.volume;let r=t.createDynamicsCompressor();r.threshold.value=-18,r.knee.value=24,r.ratio.value=8,r.attack.value=.003,r.release.value=.24,n.connect(r),r.connect(t.destination),this.master=n,this.noiseBuffer=this.makeNoise(t,1.2),this.startAmbient(t,n)}catch{this.ctx=null}}makeNoise(e,t){let n=Math.floor(e.sampleRate*t),r=e.createBuffer(1,n,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<n;e+=1)i[e]=Math.random()*2-1;return r}startAmbient(e,t){try{let n=e.createGain();n.gain.value=.028;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=240,r.Q.value=4;let i=e.createOscillator();i.type=`sawtooth`,i.frequency.value=38;let a=e.createOscillator();a.type=`sine`,a.frequency.value=57;let o=e.createOscillator();o.frequency.value=.07;let s=e.createGain();s.gain.value=60,o.connect(s),s.connect(r.frequency),i.connect(r),a.connect(r),r.connect(n),n.connect(t),i.start(),a.start(),o.start(),this.ambientGain=n}catch{}}setVolume(e){this.volume=t(e,0,1),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted||this.paused?0:this.volume,this.ctx.currentTime,.05)}setMuted(e){this.muted=e,this.setVolume(this.volume)}setPaused(e){this.paused=e,this.setVolume(this.volume)}tone(e,t,n,r,i){let a=this.ctx,o=this.master;if(a&&o&&!this.paused)try{let s=a.createOscillator(),c=a.createGain();s.type=r;let l=a.currentTime;s.frequency.setValueAtTime(e,l),s.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+n),c.gain.setValueAtTime(i,l),c.gain.exponentialRampToValueAtTime(1e-4,l+n),s.connect(c),c.connect(o),s.start(l),s.stop(l+n+.02)}catch{}}noise(e,t,n,r=`lowpass`){let i=this.ctx,a=this.master;if(i&&a&&this.noiseBuffer&&!this.paused)try{let o=i.currentTime,s=i.createBufferSource();s.buffer=this.noiseBuffer;let c=i.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(120,t*.35),o+e);let l=i.createGain();l.gain.setValueAtTime(n,o),l.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(c),c.connect(l),l.connect(a),s.start(o,Math.random()*.2,e+.02)}catch{}}shot(e,t=1){if(!this.ctx||this.paused)return;let n=performance.now();if(n-this.lastShot<26)return;this.lastShot=n;let r=l[e],a=t*i(.94,1.06);this.tone(r.freq*a,r.endFreq*a,r.duration,r.type,r.gain),r.noise>0&&this.noise(r.duration,r.filter*a,r.noise)}explosion(e=1){this.ctx&&(this.tone(90/Math.max(.6,e),24,.55*Math.min(1.7,e),`sine`,.34),this.noise(.55,900,.3,`lowpass`))}hit(e=!1){if(!this.ctx)return;let t=performance.now();t-this.lastHit<28||(this.lastHit=t,this.tone(e?1500:900,e?1100:650,.045,`square`,e?.09:.05))}kill(){this.tone(180,70,.12,`triangle`,.1),this.noise(.14,900,.09)}crit(){this.tone(1800,2400,.09,`sine`,.1)}reload(){this.tone(520,380,.035,`square`,.04),this.tone(300,220,.05,`square`,.035)}pickup(){this.tone(660,990,.1,`sine`,.08),window.setTimeout(()=>this.tone(990,1480,.12,`sine`,.06),60)}dash(){this.noise(.22,2400,.1,`highpass`),this.tone(260,520,.18,`sine`,.05)}jump(){this.tone(220,340,.1,`sine`,.04)}hurt(){this.noise(.24,600,.16),this.tone(110,48,.26,`sawtooth`,.1)}empty(){this.tone(340,300,.04,`square`,.03)}ui(e=`click`){e===`hover`?this.tone(1200,1200,.03,`sine`,.012):e===`back`?this.tone(420,260,.1,`sine`,.045):this.tone(700,980,.09,`sine`,.05)}card(){this.tone(420,840,.24,`sine`,.07),window.setTimeout(()=>this.tone(630,1260,.3,`triangle`,.05),80)}banner(){this.tone(140,280,.5,`sawtooth`,.045),this.tone(210,420,.6,`sine`,.045)}boss(){this.tone(58,30,1.2,`sawtooth`,.3),this.noise(1.1,500,.16),window.setTimeout(()=>this.tone(44,26,1.4,`square`,.22),240)}levelUp(){this.tone(330,660,.18,`triangle`,.08),window.setTimeout(()=>this.tone(495,990,.22,`triangle`,.07),130),window.setTimeout(()=>this.tone(660,1320,.26,`sine`,.06),270)}},d=class{keys=new Set;pressed=new Set;mouseLeft=!1;mouseRight=!1;mouseLeftPressed=!1;mouseRightPressed=!1;dx=0;dy=0;wheel=0;locked=!1;lockGraceUntil=0;lockEnabled=!1;onLockChange=null;onKeyDown=null;target;bound=!1;constructor(e){this.target=e}bind(){this.bound||(this.bound=!0,window.addEventListener(`keydown`,this.handleKeyDown),window.addEventListener(`keyup`,this.handleKeyUp),window.addEventListener(`mousedown`,this.handleMouseDown),window.addEventListener(`mouseup`,this.handleMouseUp),window.addEventListener(`mousemove`,this.handleMouseMove),window.addEventListener(`wheel`,this.handleWheel,{passive:!1}),window.addEventListener(`blur`,this.handleBlur),document.addEventListener(`pointerlockchange`,this.handleLock),this.target.addEventListener(`click`,this.handleCanvasClick),this.target.addEventListener(`contextmenu`,e=>e.preventDefault()))}dispose(){this.bound&&(this.bound=!1,window.removeEventListener(`keydown`,this.handleKeyDown),window.removeEventListener(`keyup`,this.handleKeyUp),window.removeEventListener(`mousedown`,this.handleMouseDown),window.removeEventListener(`mouseup`,this.handleMouseUp),window.removeEventListener(`mousemove`,this.handleMouseMove),window.removeEventListener(`wheel`,this.handleWheel),window.removeEventListener(`blur`,this.handleBlur),document.removeEventListener(`pointerlockchange`,this.handleLock),this.target.removeEventListener(`click`,this.handleCanvasClick))}requestLock(){if(document.pointerLockElement!==this.target)try{let e=this.target.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>void 0)}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}consumePress(e){return this.pressed.has(e)?(this.pressed.delete(e),!0):!1}consumeWheel(){let e=this.wheel;return this.wheel=0,e}consumeMouseDelta(){let e={dx:this.dx,dy:this.dy};return this.dx=0,this.dy=0,e}endFrame(){this.pressed.clear(),this.mouseLeftPressed=!1,this.mouseRightPressed=!1,this.wheel=0,this.dx=0,this.dy=0}clear(){this.keys.clear(),this.pressed.clear(),this.mouseLeft=!1,this.mouseRight=!1,this.mouseLeftPressed=!1,this.mouseRightPressed=!1,this.wheel=0,this.dx=0,this.dy=0}handleCanvasClick=()=>{this.lockEnabled&&!this.locked&&this.requestLock()};handleKeyDown=e=>{if(e.target?.closest?.(`input, textarea, select, [contenteditable="true"]`))return;let t=e.code;this.locked&&(t===`Tab`||t===`Space`)&&e.preventDefault(),this.keys.has(t)||this.pressed.add(t),this.keys.add(t),this.onKeyDown&&this.onKeyDown(t)};handleKeyUp=e=>{this.keys.delete(e.code)};handleMouseDown=e=>{this.locked&&(e.button===0&&(this.mouseLeft=!0,this.mouseLeftPressed=!0),e.button===2&&(this.mouseRight=!0,this.mouseRightPressed=!0))};handleMouseUp=e=>{e.button===0&&(this.mouseLeft=!1),e.button===2&&(this.mouseRight=!1)};handleMouseMove=e=>{!this.locked||performance.now()<this.lockGraceUntil||(this.dx+=e.movementX,this.dy+=e.movementY)};handleWheel=e=>{this.locked&&(e.preventDefault(),this.wheel+=Math.sign(e.deltaY))};handleBlur=()=>{this.keys.clear(),this.mouseLeft=!1,this.mouseRight=!1};handleLock=()=>{this.locked=document.pointerLockElement===this.target,this.dx=0,this.dy=0,this.lockGraceUntil=this.locked?performance.now()+140:0,this.locked||(this.keys.clear(),this.mouseLeft=!1,this.mouseRight=!1),this.onLockChange?.(this.locked)}},f=[{id:`ballistics`,name:`BALLISTICS`,desc:`+4% weapon damage per rank`,detail:`Recalibrated accelerators for every weapon in the armory.`,costs:[180,380,700,1150,1750]},{id:`plating`,name:`PLATING`,desc:`+8 maximum health per rank`,detail:`Subdermal weave. Keeps the important parts inside.`,costs:[160,340,640,1050,1600]},{id:`cybernetics`,name:`CYBERNETICS`,desc:`+6 maximum shield per rank`,detail:`A bigger capacitor. Same loud discharge.`,costs:[200,420,760,1250,1850]},{id:`logistics`,name:`LOGISTICS`,desc:`-5% reload time per rank`,detail:`Pre-staged magazines, pre-chewed fingernails.`,costs:[170,360,660,1080,1650]},{id:`salvage`,name:`SALVAGE`,desc:`+8% cores earned per rank`,detail:`A better deal with whoever is buying the salvage.`,costs:[150,320,600,1e3,1500]},{id:`vitality`,name:`VITALITY`,desc:`+10 maximum health per rank`,detail:`Redundant organs, installed on a schedule.`,costs:[170,350,650,1050,1550]},{id:`mobility`,name:`MOBILITY`,desc:`+3% movement speed per rank`,detail:`Lighter frame, faster legs, same bad decisions.`,costs:[190,390,700,1120,1680]},{id:`fortune`,name:`FORTUNE`,desc:`+8% cores from drops per rank`,detail:`The hive drops more when it thinks nobody is counting.`,costs:[140,300,560,940,1420]}];function p(e){return f.find(t=>t.id===e)}function m(e,t){return e.costs[Math.min(t,e.costs.length-1)]??0}var h={sensitivity:1,fov:90,volume:.65,quality:`high`,shake:!0,damageNumbers:!0,invertY:!1,muted:!1,crosshair:`#7ff5ff`},g=`voidbreak.save.v1`;function _(){return{version:1,seen:{},weaponKills:{},weaponDrops:{},skins:{},equippedSkin:``,crateOpens:0,cores:250,meta:{ballistics:0,plating:0,cybernetics:0,logistics:0,salvage:0,vitality:0,mobility:0,fortune:0},settings:{...h},best:{},runs:[],achievements:{},totals:{runs:0,kills:0,bosses:0,playtime:0,bestCombo:0,discoveries:0},maxSector:0,lastSector:1,lastWeapon:`m7`}}function v(e,t,n,r){return typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r}function y(e){let t=_();if(!e||typeof e!=`object`)return t;let n=e,r=n.meta??{},i=n.settings??{},a=n.totals??{},o={ballistics:v(r.ballistics,0,5,0),plating:v(r.plating,0,5,0),cybernetics:v(r.cybernetics,0,5,0),logistics:v(r.logistics,0,5,0),salvage:v(r.salvage,0,5,0),vitality:v(r.vitality,0,5,0),mobility:v(r.mobility,0,5,0),fortune:v(r.fortune,0,5,0)},s=i.quality,c={sensitivity:v(i.sensitivity,.15,3,h.sensitivity),fov:v(i.fov,70,110,h.fov),volume:v(i.volume,0,1,h.volume),quality:s===`low`||s===`medium`||s===`high`?s:`high`,shake:i.shake!==!1,damageNumbers:i.damageNumbers!==!1,invertY:i.invertY===!0,muted:i.muted===!0,crosshair:typeof i.crosshair==`string`&&/^#[0-9a-fA-F]{6}$/.test(i.crosshair)?i.crosshair:h.crosshair},l={};if(n.seen&&typeof n.seen==`object`)for(let[e,t]of Object.entries(n.seen))t===!0&&(l[e]=!0);let u={};if(n.weaponKills&&typeof n.weaponKills==`object`)for(let[e,t]of Object.entries(n.weaponKills))typeof t==`number`&&Number.isFinite(t)&&t>0&&(u[e]=Math.round(t));let d={};if(n.weaponDrops&&typeof n.weaponDrops==`object`)for(let[e,t]of Object.entries(n.weaponDrops))t===!0&&e.length>0&&e.length<=80&&(d[e]=!0);let f={};if(n.skins&&typeof n.skins==`object`)for(let[e,t]of Object.entries(n.skins))t===!0&&e.length>0&&e.length<=80&&(f[e]=!0);let p=typeof n.equippedSkin==`string`&&n.equippedSkin.length<=80&&f[n.equippedSkin]?n.equippedSkin:``,m=Array.isArray(n.runs)?n.runs.filter(e=>!!e&&typeof e==`object`&&typeof e.score==`number`).slice(0,40):[],g={};if(n.achievements&&typeof n.achievements==`object`)for(let[e,t]of Object.entries(n.achievements))typeof t==`number`&&Number.isFinite(t)&&t>0&&(g[e]=Math.round(t));let y=v(n.maxSector,0,999,0);return{version:1,seen:l,weaponKills:u,weaponDrops:d,skins:f,equippedSkin:p,crateOpens:v(n.crateOpens,0,9999999,0),cores:v(n.cores,0,9999999,t.cores),meta:o,settings:c,best:n.best&&typeof n.best==`object`?n.best:{},runs:m,achievements:g,totals:{runs:v(a.runs,0,9999999,0),kills:v(a.kills,0,99999999,0),bosses:v(a.bosses,0,999999,0),playtime:v(a.playtime,0,99999999,0),bestCombo:v(a.bestCombo,0,9999,0),discoveries:v(a.discoveries,0,9999,0)},maxSector:y,lastSector:v(n.lastSector,1,999,Math.max(1,y)),lastWeapon:typeof n.lastWeapon==`string`&&n.lastWeapon.length>0&&n.lastWeapon.length<=80?n.lastWeapon:`m7`}}function b(){try{let e=localStorage.getItem(g);return e?y(JSON.parse(e)):_()}catch{return _()}}function x(e){try{localStorage.setItem(g,JSON.stringify(e))}catch{}}function S(){let e=_();return x(e),e}function C(e,t){return!e.seen[t]&&(e.seen[t]=!0,e.totals.discoveries=Object.keys(e.seen).length,!0)}function w(e){return 1+e.meta.salvage*.08}function T(e,t,n){e.cores+=Math.max(0,Math.round(n*w(e))),e.totals.runs+=1,e.totals.kills+=t.kills,e.totals.bosses+=t.bosses,e.totals.playtime+=t.time,e.totals.bestCombo=Math.max(e.totals.bestCombo,0),e.totals.discoveries=Object.keys(e.seen).length,e.maxSector=Math.max(e.maxSector,t.sector),e.runs=[t,...e.runs].slice(0,40);let r=e.best[t.mode];(!r||t.score>r.score)&&(e.best[t.mode]={score:t.score,sector:t.sector,date:t.date,time:t.time,victory:t.victory}),x(e)}var E=[{id:`overclock`,name:`Overclock`,rarity:`Common`,desc:`+10% fire rate with every weapon.`,flavor:`The heat sink was optional anyway.`,effects:[{kind:`firerate`,value:.1}],maxStacks:5},{id:`hi-cal`,name:`High Caliber`,rarity:`Common`,desc:`+12% weapon damage.`,flavor:`More mass. More consequence.`,effects:[{kind:`damage`,value:.12}],maxStacks:5},{id:`hollow-point`,name:`Hollow Point`,rarity:`Rare`,desc:`+30% headshot damage.`,flavor:`Anatomy, but make it ballistics.`,effects:[{kind:`headshot`,value:.3}],maxStacks:3},{id:`bloodthirst`,name:`Bloodthirst`,rarity:`Rare`,desc:`Heal 3 HP per kill.`,flavor:`You stopped asking where it comes from.`,effects:[{kind:`lifesteal`,value:3}],maxStacks:4},{id:`light-feet`,name:`Light Feet`,rarity:`Common`,desc:`+8% movement speed.`,flavor:`The best armor is not being there.`,effects:[{kind:`moveSpeed`,value:.08}],maxStacks:3},{id:`kinetic-barrier`,name:`Kinetic Barrier`,rarity:`Common`,desc:`+25 maximum shield.`,flavor:`A second skin made of hard light.`,effects:[{kind:`maxShield`,value:25}],maxStacks:4},{id:`capacitor-loop`,name:`Capacitor Loop`,rarity:`Rare`,desc:`Shield regeneration starts 30% sooner.`,flavor:`The delay was a design flaw.`,effects:[{kind:`shieldDelay`,value:.3}],maxStacks:3},{id:`extended-mags`,name:`Extended Mags`,rarity:`Common`,desc:`+25% magazine capacity.`,flavor:`Reloading is a conversation you can skip.`,effects:[{kind:`magSize`,value:.25}],maxStacks:4},{id:`fast-hands`,name:`Fast Hands`,rarity:`Common`,desc:`-18% reload time.`,flavor:`Muscle memory, upgraded.`,effects:[{kind:`reload`,value:.18}],maxStacks:4},{id:`demolitionist`,name:`Demolitionist`,rarity:`Rare`,desc:`+30% explosion radius and grenade blast.`,flavor:`Everything is a doorway with enough force.`,effects:[{kind:`blastRadius`,value:.3}],maxStacks:3},{id:`volatile-cores`,name:`Volatile Cores`,rarity:`Rare`,desc:`Kills have a 30% chance to detonate for 70 damage.`,flavor:`The hive is full of things that want to pop.`,effects:[{kind:`explodeOnKill`,value:.3}],maxStacks:2},{id:`incendiary`,name:`Incendiary Rounds`,rarity:`Rare`,desc:`Hits have a 30% chance to ignite: 9 damage/s for 3s.`,flavor:`A little warmth goes a long way.`,effects:[{kind:`burnOnHit`,value:.3}],maxStacks:2},{id:`cryo-coating`,name:`Cryo Coating`,rarity:`Rare`,desc:`Hits have a 35% chance to slow by 40% for 2s.`,flavor:`Hold still. This will only hurt a lot.`,effects:[{kind:`slowOnHit`,value:.35}],maxStacks:2},{id:`static-arc`,name:`Static Arc`,rarity:`Epic`,desc:`Hits arc to 1 extra enemy for 45% damage.`,flavor:`The air remembers your bullets.`,effects:[{kind:`chainOnHit`,value:1}],maxStacks:3},{id:`executioner`,name:`Executioner`,rarity:`Epic`,desc:`+55% damage to enemies below 30% health.`,flavor:`Finish the sentence.`,effects:[{kind:`execute`,value:.55}],maxStacks:2},{id:`adrenal-surge`,name:`Adrenal Surge`,rarity:`Epic`,desc:`Dashing slows every enemy to 35% for 1.6s.`,flavor:`Time is something you can borrow.`,effects:[{kind:`dashSlow`,value:1}],maxStacks:1},{id:`phase-step`,name:`Phase Step`,rarity:`Rare`,desc:`Dashing grants 0.6s of invulnerability.`,flavor:`For a moment, you are a rumor.`,effects:[{kind:`dashIframe`,value:1}],maxStacks:1},{id:`aerial-rig`,name:`Aerial Rig`,rarity:`Rare`,desc:`Gain a second jump.`,flavor:`Gravity is a suggestion.`,effects:[{kind:`doubleJump`,value:1}],maxStacks:1},{id:`scavenger`,name:`Scavenger`,rarity:`Common`,desc:`+35% ammo from pickups and kills return 3 rounds.`,flavor:`Waste not.`,effects:[{kind:`scavenge`,value:.35},{kind:`ammoOnKill`,value:3}],maxStacks:3},{id:`reactive-plating`,name:`Reactive Plating`,rarity:`Rare`,desc:`Reflect 40% of melee damage back at attackers.`,flavor:`Touch me again.`,effects:[{kind:`thorns`,value:.4}],maxStacks:2},{id:`deadeye`,name:`Deadeye`,rarity:`Epic`,desc:`+10% critical chance. Crits deal 1.8× damage.`,flavor:`You stopped blinking years ago.`,effects:[{kind:`critChance`,value:.1}],maxStacks:3},{id:`glass-cannon`,name:`Glass Cannon`,rarity:`Mythic`,desc:`+35% damage. -25% maximum health.`,flavor:`Hit first. Hit once.`,effects:[{kind:`damage`,value:.35},{kind:`maxHp`,value:-.25}],maxStacks:1},{id:`guardian`,name:`Guardian Drone`,rarity:`Mythic`,desc:`A friendly drone follows you and fires at enemies.`,flavor:`It was lonely in the armory.`,effects:[{kind:`guardian`,value:1}],maxStacks:1},{id:`piercing`,name:`Piercing Rounds`,rarity:`Epic`,desc:`+1 penetration on every weapon.`,flavor:`Two problems, one hole.`,effects:[{kind:`pierce`,value:1}],maxStacks:3},{id:`entropic-field`,name:`Entropic Field`,rarity:`Epic`,desc:`Enemies within 7m move 25% slower.`,flavor:`The room itself is on your side.`,effects:[{kind:`auraSlow`,value:1}],maxStacks:1},{id:`second-wind`,name:`Second Wind`,rarity:`Mythic`,desc:`Once per run, survive a lethal hit at 50% health.`,flavor:`Not yet.`,effects:[{kind:`revive`,value:1}],maxStacks:1},{id:`grenadier`,name:`Grenadier`,rarity:`Rare`,desc:`-30% grenade cooldown, +25% grenade damage.`,flavor:`Pockets full of bad news.`,effects:[{kind:`grenade`,value:.3},{kind:`blastRadius`,value:.25}],maxStacks:2},{id:`slipstream`,name:`Slipstream`,rarity:`Rare`,desc:`-30% dash cooldown.`,flavor:`Blink and you miss you.`,effects:[{kind:`dashCooldown`,value:.3}],maxStacks:2},{id:`bounty-hunter`,name:`Bounty Hunter`,rarity:`Common`,desc:`+20% score from every kill.`,flavor:`Someone is keeping a ledger.`,effects:[{kind:`score`,value:.2}],maxStacks:3},{id:`reinforced-skeleton`,name:`Reinforced Skeleton`,rarity:`Rare`,desc:`+20 maximum health.`,flavor:`Bone, but professionally.`,effects:[{kind:`maxHpFlat`,value:20}],maxStacks:3}];Object.fromEntries(E.map(e=>[e.id,e]));var D={Common:56,Rare:30,Epic:12,Mythic:3},O={Common:`#9fb0c4`,Rare:`#5fb8ff`,Epic:`#b28dff`,Mythic:`#ffb347`};function k(e,t=3){let n=E.filter(t=>(e[t.id]??0)<t.maxStacks),r=[],i=[...n];for(;r.length<t&&i.length>0;){let e=0;for(let t of i)e+=D[t.rarity];let t=Math.random()*e,n=i.length-1;for(let e=0;e<i.length;e+=1){let r=i[e];if(t-=D[r.rarity],t<=0){n=e;break}}let a=i.splice(n,1)[0];a&&r.push(a)}return r}function A(e,t){let n={};for(let t of E){let r=e[t.id]??0;if(!(r<=0))for(let e of t.effects)n[e.kind]=(n[e.kind]??0)+e.value*r}let r=(t.plating??0)*8+(t.vitality??0)*10,i=Math.max(.35,1+(n.maxHp??0));return{damage:1+(n.damage??0)+(t.ballistics??0)*.04,firerate:1+(n.firerate??0),headshot:1+(n.headshot??0),lifesteal:n.lifesteal??0,moveSpeed:1+(n.moveSpeed??0)+(t.mobility??0)*.03,maxShield:(t.cybernetics??0)*6+(n.maxShield??0),shieldDelay:Math.max(.35,1-(n.shieldDelay??0)),magSize:1+(n.magSize??0),reload:Math.max(.35,1-(n.reload??0)-(t.logistics??0)*.05),blastRadius:1+(n.blastRadius??0),explodeOnKill:n.explodeOnKill??0,burnChance:n.burnOnHit??0,slowChance:n.slowOnHit??0,chainOnHit:n.chainOnHit??0,execute:n.execute??0,dashSlow:(n.dashSlow??0)>0,dashIframe:(n.dashIframe??0)>0,doubleJump:(n.doubleJump??0)>0,scavenge:n.scavenge??0,thorns:n.thorns??0,critChance:n.critChance??0,guardian:(n.guardian??0)>0,pierce:n.pierce??0,auraSlow:(n.auraSlow??0)>0,revive:(n.revive??0)>0,grenade:n.grenade??0,dashCooldown:Math.max(.35,1-(n.dashCooldown??0)),score:1+(n.score??0),maxHpMult:i,maxHpBonus:r,maxHpFlat:n.maxHpFlat??0,ammoOnKill:n.ammoOnKill??0,coreGain:(t.fortune??0)*.08}}var j=[{id:`onslaught`,name:`ONSLAUGHT`,subtitle:`ENDLESS ESCALATION`,desc:`Three waves per sector, a fresh hive mutation every sector, a boss every fifth, and a Core Vault waiting between runs. Any sector you reach is yours to redeploy into.`,accent:`#ff7a3c`,tags:[`ROGUELITE`,`ENDLESS`,`SIGNATURE`],rules:[`3 waves per sector · new mutation every sector`,`Boss every 5th sector`,`Choose 1 of 3 augments after every wave`,`Permanent guns come from the Core Vault`],scoreMult:1,creditMult:1},{id:`bossrush`,name:`BOSS RUSH`,subtitle:`ONLY THE KINGS`,desc:`No filler. Every sector is a named boss with a full health bar and a personal grudge. You get a breath and an augment between thrones.`,accent:`#ff4d6d`,tags:[`BOSSES ONLY`,`PUNISHING`],rules:[`Every sector is a boss encounter`,`One augment between each boss`,`Full heal after each throne`,`Boss HP scales with sector`],scoreMult:1.6,creditMult:1.4},{id:`gauntlet`,name:`GAUNTLET`,subtitle:`TWELVE WAVES. ONE LIFE.`,desc:`A fixed, hand-tuned run: twelve escalating waves, twelve arena shifts, and a victory screen with your name on it. Score is king.`,accent:`#ffd15c`,tags:[`12 WAVES`,`SCORE ATTACK`,`VICTORY`],rules:[`Exactly 12 waves · choose 1 augment every wave`,`Sector theme shifts every wave`,`No sector weapon unlocks — crate arsenal only`,`Survive all 12 to complete the run`],scoreMult:2,creditMult:1.6},{id:`chaos`,name:`CHAOS`,subtitle:`THE RULES KEEP CHANGING`,desc:`A random arena-wide mutation every single wave: low gravity, volatile corpses, swarms, bloodlust. Double cores. No promises.`,accent:`#b06bff`,tags:[`RANDOM MODIFIERS`,`2× CORES`],rules:[`A new chaos mutation every wave`,`Mutations affect you and the hive`,`Double core rewards`,`Boss every 5th sector`],scoreMult:1.5,creditMult:2},{id:`nightmare`,name:`NIGHTMARE`,subtitle:`NO SHIELD. NO MERCY.`,desc:`Everything is faster, tougher and meaner. Your shield never regenerates. Elites are everywhere. The scoreboard is watching.`,accent:`#9dff6b`,tags:[`HARDCORE`,`3× SCORE`],rules:[`Enemies: +45% HP, +35% damage, +15% speed`,`Shield does not regenerate`,`Elite mutation chance starts at 25%`,`Triple score · triple the fall`],scoreMult:3,creditMult:3},{id:`range`,name:`RANGE`,subtitle:`TEST EVERY WEAPON`,desc:`A sandbox in the ruins. Every weapon unlocked, infinite ammo, invulnerable, and a rack of training constructs that politely reassemble.`,accent:`#5fd6ff`,tags:[`SANDBOX`,`ALL WEAPONS`,`NO FAIL`],rules:[`Every weapon available immediately`,`Infinite ammo and health`,`Training dummies respawn`,`No score, no death — just practice`],scoreMult:0,creditMult:0}],M=Object.fromEntries(j.map(e=>[e.id,e]));function N(e){return M[e]}function ee(e){return e===`gauntlet`?12:20}function te(e){return e===`gauntlet`||e===`bossrush`?1:3}function ne(e={}){return{speed:40,radius:.16,gravity:0,life:3,explode:0,explodeDamage:0,homing:0,bounce:0,returnToPlayer:!1,cluster:0,pull:0,pullRadius:0,pullDuration:0,split:0,...e}}var re=[{id:`m7`,name:`M7 Sidearm`,className:`Sidearm`,tagline:`Reliable is a weapon.`,desc:`Standard-issue kinetic pistol. Never runs dry, never asks questions, still hits like a truck to the skull.`,mechanic:`ALT — OVERCHARGE: the next 3 rounds deal triple damage and punch through targets.`,rarity:`Common`,model:`pistol`,color:12175320,accent:7328767,damage:24,pellets:1,rpm:320,mag:14,reserve:999,reload:1.1,spread:.5,range:70,minDamageFactor:.6,auto:!1,headshot:2,recoil:.8,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:{id:`overcharge`,name:`Overcharge`,desc:`Next 3 rounds: ×3 damage, +2 pierce.`,cooldown:9},stats:{impact:4,rate:4,range:7,handling:9}},{id:`vector`,scope:`holo`,name:`Vector-9`,className:`SMG`,tagline:`Hold the trigger. Solve the room.`,desc:`A 900-RPM swarm of low-caliber rounds. Its spread is a suggestion, not a contract.`,mechanic:`Full-auto. Move fast, spray close, reload often.`,rarity:`Uncommon`,model:`smg`,color:9675960,accent:10223467,damage:11,pellets:1,rpm:900,mag:34,reserve:340,reload:1.5,spread:2.1,range:42,minDamageFactor:.4,auto:!0,headshot:1.6,recoil:.6,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:null,stats:{impact:2,rate:10,range:4,handling:8}},{id:`breachline`,name:`Breachline`,className:`Shotgun`,tagline:`Knock first. Then stop knocking.`,desc:`Nine tungsten slugs in a fistful of thunder. Point at the problem, remove the problem.`,mechanic:`ALT — DRAGON’S BREATH: a wide cone of burning shrapnel.`,rarity:`Rare`,model:`shotgun`,color:9072729,accent:16751178,damage:10,pellets:9,rpm:78,mag:6,reserve:60,reload:2.2,spread:5.4,range:30,minDamageFactor:.15,auto:!1,headshot:1.4,recoil:2.6,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:{id:`breath`,name:`Dragon’s Breath`,desc:`Incendiary cone, wide and burning.`,cooldown:6},stats:{impact:9,rate:2,range:2,handling:5}},{id:`longshot`,name:`Longshot DMR`,className:`Marksman`,tagline:`One breath. One line. One answer.`,desc:`A precision rifle that rewards patience with skull-level punctuation. Headshots hit for 2.5×.`,mechanic:`ALT — RAIL SHOT: hypervelocity round that pierces 5 targets.`,rarity:`Rare`,model:`rifle`,color:9478312,accent:8384767,damage:74,pellets:1,rpm:160,mag:8,reserve:72,reload:1.9,spread:.15,range:110,minDamageFactor:.75,auto:!1,headshot:2.5,recoil:1.7,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:{id:`railshot`,name:`Rail Shot`,desc:`Piercing hypervelocity round.`,cooldown:7},stats:{impact:8,rate:3,range:10,handling:6}},{id:`ember-lance`,scope:`thermal`,name:`Ember Lance`,className:`Beam`,tagline:`A line of light that remembers.`,desc:`A continuous thermal lance. Every tick stacks burn on the target; the burn keeps working after you stop.`,mechanic:`Continuous beam. Damage ignores range falloff and applies stacking burn.`,rarity:`Epic`,model:`beam`,color:2830136,accent:16738862,damage:12,pellets:1,rpm:780,mag:90,reserve:360,reload:2.1,spread:.3,range:60,minDamageFactor:.8,auto:!0,headshot:1.8,recoil:.25,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`burn`,beam:!0,beamStyle:`solid`,charge:null,alt:null,stats:{impact:5,rate:9,range:7,handling:7}},{id:`rico`,scope:`holo`,name:`RICO-7`,className:`Smart SMG`,tagline:`Every bullet gets a second opinion.`,desc:`Smart-bounce ammunition curves off the first target and finds a second one. Crowds are a suggestion.`,mechanic:`Rounds ricochet to a second nearby enemy for 70% damage.`,rarity:`Rare`,model:`smg`,color:7043982,accent:16765276,damage:16,pellets:1,rpm:540,mag:26,reserve:260,reload:1.6,spread:1.5,range:48,minDamageFactor:.45,auto:!0,headshot:1.7,recoil:.65,pierce:0,chain:0,ricochet:1,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:null,stats:{impact:4,rate:7,range:5,handling:8}},{id:`arc-coil`,scope:`thermal`,name:`Arc Coil`,className:`Chain Light`,tagline:`The room is the circuit.`,desc:`Fires a bolt that forks through up to three more bodies. Tight groups become one very loud mistake.`,mechanic:`Chains to 3 additional enemies within 7m at 60% falloff per link.`,rarity:`Epic`,model:`beam`,color:2767416,accent:4124880,damage:23,pellets:1,rpm:330,mag:22,reserve:220,reload:1.7,spread:.6,range:55,minDamageFactor:.6,auto:!0,headshot:1.5,recoil:.5,pierce:0,chain:3,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!0,beamStyle:`arc`,charge:null,alt:null,stats:{impact:6,rate:6,range:6,handling:7}},{id:`cryo-needler`,scope:`thermal`,name:`Cryo Needler`,className:`Cryo`,tagline:`Stand still. Permanently.`,desc:`Needles of metastable ice build chill with every hit. Frozen targets take 60% more damage and shatter.`,mechanic:`Chill stacks build to FREEZE. Frozen enemies cannot move and take +60% damage.`,rarity:`Epic`,model:`rifle`,color:4876922,accent:8382207,damage:18,pellets:1,rpm:460,mag:24,reserve:240,reload:1.5,spread:.9,range:50,minDamageFactor:.55,auto:!0,headshot:1.8,recoil:.55,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`freeze`,beam:!1,charge:null,alt:null,stats:{impact:5,rate:7,range:6,handling:8}},{id:`gravity-well`,name:`Gravity Well`,className:`Singularity`,tagline:`Make a room where none existed.`,desc:`Lobs a collapsing mass that drags everything toward the impact point, then detonates.`,mechanic:`Impacts create a 4.5m pull field for 1.4s before exploding. ALT — COLLAPSE: implodes immediately with double radius.`,rarity:`Epic`,model:`launcher`,color:4209240,accent:11566591,damage:45,pellets:1,rpm:70,mag:4,reserve:28,reload:2.3,spread:.4,range:80,minDamageFactor:1,auto:!1,headshot:1.2,recoil:1.8,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:ne({speed:34,radius:.3,gravity:2,life:4,explode:4.6,explodeDamage:85,pull:10,pullRadius:6.5,pullDuration:1.4}),special:`none`,beam:!1,charge:null,alt:{id:`collapse`,name:`Collapse`,desc:`Implosion with double radius and pull.`,cooldown:8},stats:{impact:8,rate:3,range:6,handling:5}},{id:`pyroclast`,name:`Pyroclast`,className:`Flame`,tagline:`The arena is the fuel.`,desc:`A pressurized napalm projector. Short range, enormous appetite, and everything it touches keeps cooking.`,mechanic:`Cone of fire. Burn stacks intensify the longer you hold the trigger.`,rarity:`Rare`,model:`cannon`,color:5389098,accent:16747069,damage:7,pellets:1,rpm:1120,mag:160,reserve:480,reload:2.6,spread:7.5,range:17,minDamageFactor:.1,auto:!0,headshot:1.2,recoil:.18,pierce:1,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`burn`,beam:!0,beamStyle:`lava`,charge:null,alt:null,stats:{impact:4,rate:10,range:1,handling:6}},{id:`hivemind`,name:`Hivemind`,className:`Seeker`,tagline:`They know where you are going.`,desc:`Launches a pod of autonomous seekers that hunt independently. Cover is a temporary opinion.`,mechanic:`Fires 3 homing drones per shot. ALT — SWARM: empty the pod at once.`,rarity:`Epic`,model:`launcher`,color:3885626,accent:11075435,damage:26,pellets:3,rpm:105,mag:9,reserve:54,reload:2.2,spread:3.2,range:90,minDamageFactor:1,auto:!1,headshot:1.2,recoil:1.1,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:ne({speed:22,radius:.22,life:5,explode:2.2,explodeDamage:18,homing:5}),special:`none`,beam:!1,charge:null,alt:{id:`swarm`,name:`Full Swarm`,desc:`Release 8 seekers in one volley.`,cooldown:9},stats:{impact:6,rate:4,range:8,handling:6}},{id:`railspike`,scope:`sniper`,name:`Railspike`,className:`Railgun`,tagline:`Draw the line. Erase it.`,desc:`A shoulder-mounted linear accelerator. Hold to charge; release to remove everything on the line. Pierce 6.`,mechanic:`CHARGE weapon. Up to ×2.6 damage. Penetrates six targets.`,rarity:`Epic`,model:`rifle`,color:4147800,accent:10479871,damage:210,pellets:1,rpm:50,mag:5,reserve:35,reload:2.2,spread:.05,range:160,minDamageFactor:.9,auto:!1,headshot:2,recoil:3,pierce:6,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!0,beamStyle:`solid`,charge:{time:1.1,max:2.6},alt:null,stats:{impact:10,rate:2,range:10,handling:4}},{id:`prism`,scope:`iron`,name:`Prism Array`,className:`Prism`,tagline:`Splinter the light, splinter the room.`,desc:`A crystal-flecked scattergun. Each pellet refracts into two more shards when it finds flesh.`,mechanic:`Pellets split into 2 shards on hit, each dealing 45% damage.`,rarity:`Epic`,model:`shotgun`,color:4865882,accent:13870847,damage:12,pellets:8,rpm:96,mag:8,reserve:64,reload:2,spread:4.6,range:34,minDamageFactor:.3,auto:!1,headshot:1.5,recoil:2.2,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`refract`,beam:!1,charge:null,alt:null,stats:{impact:8,rate:3,range:3,handling:6}},{id:`boomer`,name:`Boomer`,className:`Grenade`,tagline:`One bounce. Three smaller problems.`,desc:`A drum-fed launcher. Grenades bounce, stick, split into bomblets, and make a small argument for peace.`,mechanic:`Cluster grenades. ALT — AIRBURST: detonate at a fixed range.`,rarity:`Epic`,model:`launcher`,color:5917234,accent:16761415,damage:55,pellets:1,rpm:82,mag:6,reserve:42,reload:2.1,spread:.8,range:70,minDamageFactor:1,auto:!1,headshot:1.2,recoil:1.6,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:ne({speed:32,radius:.28,gravity:7,life:2.2,explode:3.4,explodeDamage:70,bounce:2,cluster:3}),special:`none`,beam:!1,charge:null,alt:{id:`airburst`,name:`Airburst`,desc:`Detonates after 14m, wherever it is.`,cooldown:5},stats:{impact:9,rate:4,range:4,handling:5}},{id:`chrono`,name:`Chrono`,className:`Temporal`,tagline:`You are already too late.`,desc:`Rounds carry a temporal charge that slows whatever they touch. Kills leave a lingering stasis field.`,mechanic:`Hits slow by 35%. ALT — STASIS: freeze everything within 12m for 3s.`,rarity:`Epic`,model:`smg`,color:3557974,accent:7534079,damage:19,pellets:1,rpm:660,mag:34,reserve:280,reload:1.7,spread:1.2,range:48,minDamageFactor:.5,auto:!0,headshot:1.7,recoil:.55,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`slow`,beam:!1,charge:null,alt:{id:`stasis`,name:`Stasis`,desc:`Freezes every enemy within 12m for 3s.`,cooldown:12},stats:{impact:4,rate:8,range:5,handling:8}},{id:`necrospike`,scope:`thermal`,name:`Necrospike`,className:`Necrotic`,tagline:`Waste nothing. Especially the dead.`,desc:`Bone-shard rifle. Enemies killed by it rise again as a temporary husk that fights for you.`,mechanic:`Kills raise a friendly husk for 18s. Husks fire at your enemies.`,rarity:`Exotic`,model:`rifle`,color:4865850,accent:10354539,damage:52,pellets:1,rpm:190,mag:7,reserve:56,reload:1.8,spread:.5,range:62,minDamageFactor:.6,auto:!1,headshot:2.2,recoil:1.5,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`necro`,beam:!1,charge:null,alt:null,stats:{impact:7,rate:4,range:7,handling:6}},{id:`mirrorlight`,scope:`thermal`,name:`Mirrorlight`,className:`Refraction`,tagline:`Geometry is a weapon.`,desc:`A refraction laser that banks off arena walls. Each surface it touches makes the next hit 25% stronger.`,mechanic:`Beam reflects up to 3 times. +25% damage per bounce. Walls are your friends.`,rarity:`Epic`,model:`beam`,color:3820118,accent:13234431,damage:9,pellets:1,rpm:1200,mag:100,reserve:320,reload:2.2,spread:.2,range:70,minDamageFactor:.9,auto:!0,headshot:1.7,recoil:.15,pierce:0,chain:0,ricochet:0,wallBounce:3,projectile:null,special:`refract`,beam:!0,beamStyle:`prism`,charge:null,alt:null,stats:{impact:4,rate:10,range:7,handling:9}},{id:`riftblade`,name:`Riftblade`,className:`Glaive`,tagline:`Throw it away. It comes back.`,desc:`A spinning shard of folded space. Cuts through everything on the way out and everything on the way home.`,mechanic:`Returns to you, hitting enemies on both passes. Pierces 5. ALT — RECALL: instant return.`,rarity:`Exotic`,model:`blade`,color:4143698,accent:13667327,damage:95,pellets:1,rpm:82,mag:5,reserve:35,reload:1.9,spread:.2,range:90,minDamageFactor:1,auto:!1,headshot:1.4,recoil:1.2,pierce:5,chain:0,ricochet:0,wallBounce:0,projectile:ne({speed:42,radius:.55,life:2.6,explode:0,returnToPlayer:!0}),special:`none`,beam:!1,charge:null,alt:{id:`recall`,name:`Recall`,desc:`Instantly recall the glaive.`,cooldown:4},stats:{impact:8,rate:4,range:8,handling:7}},{id:`antimatter`,name:`Antimatter`,className:`Launcher`,tagline:`There was a room here.`,desc:`A shoulder-fired annihilation charge. Six and a half meters of everything you dislike becoming plasma.`,mechanic:`Huge blast radius. ALT — CLUSTER: splits into 5 bomblets mid-flight.`,rarity:`Exotic`,model:`cannon`,color:4864580,accent:16735098,damage:130,pellets:1,rpm:38,mag:3,reserve:21,reload:2.8,spread:.3,range:100,minDamageFactor:1,auto:!1,headshot:1.2,recoil:3,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:ne({speed:42,radius:.35,gravity:1.5,life:4,explode:6.5,explodeDamage:190}),special:`none`,beam:!1,charge:null,alt:{id:`cluster`,name:`Cluster`,desc:`Splits into 5 bomblets mid-flight.`,cooldown:7},stats:{impact:10,rate:2,range:8,handling:4}},{id:`godsplitter`,name:`Godsplitter`,className:`Exotic`,tagline:`Aim at the idea of a monster.`,desc:`The hive’s own weapon, reverse-engineered. Charges a lance of pure entropy that pierces everything and detonates on the far side.`,mechanic:`CHARGE. Pierces 10, explodes at the end of the line. ALT — NOVA: radial annihilation burst.`,rarity:`Mythic`,model:`rifle`,color:3025466,accent:16731550,damage:320,pellets:1,rpm:28,mag:3,reserve:15,reload:3,spread:.02,range:200,minDamageFactor:.8,auto:!1,headshot:2,recoil:4,pierce:10,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!0,beamStyle:`solid`,charge:{time:1.4,max:3.2},alt:{id:`nova`,name:`Nova`,desc:`Radial burst: 260 damage in 12m.`,cooldown:14},stats:{impact:10,rate:1,range:10,handling:2}},{id:`cinderfang`,scope:`holo`,name:`Cinderfang`,className:`SMG`,tagline:`Warm to the touch.`,desc:`A compact incendiary vector. Every third round carries a coal that keeps eating after the burst ends.`,mechanic:`Full-auto. Applies burn on hit; stacks intensify while the trigger is held.`,rarity:`Common`,model:`smg`,color:5911336,accent:16747069,damage:13,pellets:1,rpm:820,mag:32,reserve:260,reload:1.5,spread:1.7,range:40,minDamageFactor:.4,auto:!0,headshot:1.6,recoil:.55,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`burn`,beam:!1,charge:null,alt:null,stats:{impact:3,rate:9,range:4,handling:8}},{id:`lucky-seven`,scope:`iron`,name:`Lucky Seven`,className:`Sidearm`,tagline:`Seven answers. Make them count.`,desc:`A hand-built seven-shooter with a hair trigger, an iron sight and an unreasonable opinion about skulls.`,mechanic:`Headshots deal ×3 damage. Iron sight tightens the already tiny spread.`,rarity:`Rare`,model:`pistol`,color:7035452,accent:16765276,damage:40,pellets:1,rpm:220,mag:7,reserve:98,reload:1.6,spread:.3,range:80,minDamageFactor:.7,auto:!1,headshot:3,recoil:1.4,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:null,stats:{impact:6,rate:3,range:8,handling:7}},{id:`wraith-carbine`,scope:`holo`,name:`Wraith Carbine`,className:`Carbine`,tagline:`One shot. Two graves.`,desc:`A whisper-quiet carbine that arcs its discharge into the nearest body behind the first.`,mechanic:`Every hit chains once to a nearby enemy for 60% damage.`,rarity:`Rare`,model:`rifle`,color:4015698,accent:11061503,damage:26,pellets:1,rpm:400,mag:24,reserve:192,reload:1.7,spread:.7,range:60,minDamageFactor:.6,auto:!1,headshot:2,recoil:.9,pierce:0,chain:1,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:null,stats:{impact:5,rate:5,range:6,handling:8}},{id:`gravedigger`,scope:`iron`,name:`Gravedigger`,className:`Shotgun`,tagline:`It brings its own mourners.`,desc:`Bone-loaded buckshot. Anything it kills gets back up wearing the wrong uniform.`,mechanic:`Kills raise a friendly husk for 18s. Seven pellets, short range, no apologies.`,rarity:`Epic`,model:`shotgun`,color:4865850,accent:10354539,damage:16,pellets:7,rpm:64,mag:5,reserve:40,reload:2.1,spread:5.6,range:26,minDamageFactor:.15,auto:!1,headshot:1.4,recoil:2.5,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`necro`,beam:!1,charge:null,alt:null,stats:{impact:9,rate:2,range:2,handling:5}},{id:`manticore`,name:`Manticore`,className:`Launcher`,tagline:`Three heads. None of them miss.`,desc:`A pod of autonomous stingers that split up to flank, then converge with a shared detonation.`,mechanic:`Fires 3 homing seekers. ALT — SWARM: empty the pod in one volley.`,rarity:`Epic`,model:`launcher`,color:4864810,accent:16757575,damage:34,pellets:3,rpm:90,mag:6,reserve:36,reload:2.4,spread:2.8,range:90,minDamageFactor:1,auto:!1,headshot:1.2,recoil:1.2,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:ne({speed:24,radius:.24,life:5,explode:2.6,explodeDamage:22,homing:6}),special:`none`,beam:!1,charge:null,alt:{id:`swarm`,name:`Full Swarm`,desc:`Release 8 seekers in one volley.`,cooldown:9},stats:{impact:6,rate:4,range:7,handling:6}},{id:`sunfall`,scope:`thermal`,name:`Sunfall`,className:`Beam`,tagline:`Daylight, delivered personally.`,desc:`A stolen solar lance that writes a burning line across everything in front of it.`,mechanic:`Continuous beam. Chains to 3 targets and applies intense burn.`,rarity:`Exotic`,model:`beam`,color:5915161,accent:16764764,damage:16,pellets:1,rpm:880,mag:120,reserve:360,reload:2.3,spread:.25,range:66,minDamageFactor:.9,auto:!0,headshot:1.8,recoil:.2,pierce:0,chain:3,ricochet:0,wallBounce:0,projectile:null,special:`burn`,beam:!0,beamStyle:`solid`,charge:null,alt:null,stats:{impact:6,rate:9,range:7,handling:8}},{id:`nullpoint`,scope:`sniper`,name:`Nullpoint`,className:`Railgun`,tagline:`There is a hole where the target was.`,desc:`A forbidden linear accelerator. The projectile is the absence left behind by the shot.`,mechanic:`CHARGE to ×2.9 damage. Pierces 8 targets. Precision scope.`,rarity:`Exotic`,model:`rifle`,color:3029578,accent:13232383,damage:260,pellets:1,rpm:45,mag:4,reserve:24,reload:2.4,spread:.04,range:190,minDamageFactor:.95,auto:!1,headshot:2.4,recoil:3.2,pierce:8,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!0,beamStyle:`solid`,charge:{time:1.25,max:2.9},alt:null,stats:{impact:10,rate:2,range:10,handling:4}},{id:`seraphim`,scope:`thermal`,name:`Seraphim`,className:`Mythic Beam`,tagline:`A halo made of fire.`,desc:`A cathedral-lattice laser that chooses four more sins to burn before it finishes with you.`,mechanic:`Chains to 4 targets, pierces 3, and applies elite burn. Thermal optic.`,rarity:`Mythic`,model:`beam`,color:4862752,accent:16767370,damage:24,pellets:1,rpm:1e3,mag:140,reserve:420,reload:2.2,spread:.2,range:78,minDamageFactor:.9,auto:!0,headshot:2.1,recoil:.1,pierce:3,chain:4,ricochet:0,wallBounce:0,projectile:null,special:`burn`,beam:!0,beamStyle:`seraph`,charge:null,alt:null,stats:{impact:8,rate:10,range:8,handling:9}},{id:`leviathan`,name:`Leviathan`,className:`Siege Cannon`,tagline:`The room was the target.`,desc:`A ship-killer cut down to shoulder size. The impact leaves a crater; the bomblets leave a memory.`,mechanic:`Massive blast plus 4 cluster bomblets. ALT — CLUSTER: split the shell mid-flight.`,rarity:`Mythic`,model:`cannon`,color:3160902,accent:16740429,damage:165,pellets:1,rpm:32,mag:3,reserve:18,reload:3.1,spread:.4,range:110,minDamageFactor:1,auto:!1,headshot:1.2,recoil:3.4,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:ne({speed:40,radius:.4,gravity:1,life:4.5,explode:7.8,explodeDamage:260,cluster:4}),special:`none`,beam:!1,charge:null,alt:{id:`cluster`,name:`Cluster`,desc:`Splits into 5 bomblets mid-flight.`,cooldown:9},stats:{impact:10,rate:1,range:9,handling:3}},{id:`oblivion`,name:`Oblivion`,className:`Gravity Launcher`,tagline:`First it gathers. Then it forgives nothing.`,desc:`A collapsing dark-matter shell that drags the room into one bright, temporary star.`,mechanic:`Creates an 8m gravity well before a colossal detonation. ALT — COLLAPSE: immediate double-radius implosion.`,rarity:`Mythic`,model:`launcher`,color:3024958,accent:14264063,damage:150,pellets:1,rpm:36,mag:3,reserve:18,reload:2.9,spread:.5,range:100,minDamageFactor:1,auto:!1,headshot:1.2,recoil:3,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:ne({speed:36,radius:.38,gravity:1.4,life:4,explode:6.8,explodeDamage:210,pull:12,pullRadius:8,pullDuration:1.6}),special:`none`,beam:!1,charge:null,alt:{id:`collapse`,name:`Collapse`,desc:`Implosion with double radius and pull.`,cooldown:8},stats:{impact:10,rate:2,range:9,handling:3}},{id:`scrapper`,scope:`iron`,name:`Scrapper`,className:`Shotgun`,tagline:`Six bad ideas, one trigger.`,desc:`A cut-down industrial shotgun welded from street signs and bad temper. The spread is a suggestion.`,mechanic:`Six pellets with a wide cone. Point-blank damage is brutal; distance is a rumour.`,rarity:`Common`,model:`shotgun`,color:5982774,accent:14135658,damage:9,pellets:6,rpm:72,mag:6,reserve:42,reload:2.2,spread:6.5,range:22,minDamageFactor:.15,auto:!1,headshot:1.35,recoil:2.6,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:null,stats:{impact:8,rate:2,range:2,handling:4}},{id:`talon-9`,scope:`holo`,name:`Talon-9`,className:`SMG`,tagline:`Cheap, loud, and always nearby.`,desc:`A stamped-metal bullet hose with a magnetic feed and a distinct lack of patience.`,mechanic:`High-capacity full-auto. Hits ricochet once to a nearby hostile.`,rarity:`Common`,model:`smg`,color:4082262,accent:9427199,damage:11,pellets:1,rpm:900,mag:34,reserve:272,reload:1.4,spread:1.8,range:42,minDamageFactor:.4,auto:!0,headshot:1.5,recoil:.5,pierce:0,chain:0,ricochet:1,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:{id:`overcharge`,name:`Overcharge`,desc:`Spend the magazine for a short, violent damage spike.`,cooldown:10},stats:{impact:2,rate:10,range:4,handling:8}},{id:`rook-12`,scope:`holo`,name:`Rook-12`,className:`Marksman Rifle`,tagline:`One clean line through the room.`,desc:`A salvaged anti-materiel action rebuilt as a shoulder rifle. It punches through the first body and keeps its opinion.`,mechanic:`Precision semi-auto. Rounds pierce one hostile. ALT — RAIL SHOT: a charged penetrating line.`,rarity:`Uncommon`,model:`rifle`,color:4932152,accent:11075504,damage:34,pellets:1,rpm:250,mag:10,reserve:80,reload:1.8,spread:.35,range:85,minDamageFactor:.75,auto:!1,headshot:2.5,recoil:1.1,pierce:1,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:{id:`railshot`,name:`Rail Shot`,desc:`A charged shot that punches through the whole lane.`,cooldown:8},stats:{impact:6,rate:4,range:9,handling:6}},{id:`lava-spitter`,scope:`thermal`,name:`Lava Spitter`,className:`Lava Projector`,tagline:`The floor remembers.`,desc:`A magma-fed projector that pours a slow, heavy ribbon of molten rock. Whatever it misses, the pool finishes.`,mechanic:`Continuous lava beam. Impacts leave burning pools on the floor that keep damaging anything standing in them.`,rarity:`Epic`,model:`cannon`,color:3808274,accent:16738847,damage:17,pellets:1,rpm:720,mag:96,reserve:320,reload:2.4,spread:.5,range:36,minDamageFactor:.7,auto:!0,headshot:1.5,recoil:.28,pierce:1,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`burn`,beam:!0,beamStyle:`lava`,charge:null,alt:null,stats:{impact:7,rate:8,range:4,handling:6}},{id:`hailstorm`,scope:`holo`,name:`Hailstorm`,className:`Rotary`,tagline:`One trigger pull. A weather event.`,desc:`A four-barrel micro-rotary tuned past the point of reason. The barrel cluster spins so fast the rounds blur into a single stream.`,mechanic:`4800 RPM — four times the fastest conventional weapon. 1,280-round drum, 5,120 reserve.`,rarity:`Epic`,model:`smg`,color:3361372,accent:11071743,damage:4.5,pellets:1,rpm:4800,mag:1280,reserve:5120,reload:2.8,spread:2.6,range:55,minDamageFactor:.55,auto:!0,headshot:1.3,recoil:.055,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,charge:null,alt:null,stats:{impact:2,rate:10,range:6,handling:4}},{id:`thunderfall`,name:`Thunderfall`,className:`Skyfall`,tagline:`The sky answers.`,desc:`A captive storm bound to a conductor rod. Holding it lifts you out of the arena; three bolts later, the storm lets you down.`,mechanic:`Hover while charged and ignore damage. Each bolt calls a 14m strike that vaporises non-boss hostiles. 3 bolts, then land and reload.`,rarity:`Mythic`,model:`lightning`,color:1583162,accent:10348799,damage:620,pellets:1,rpm:100,mag:3,reserve:12,reload:3.6,spread:0,range:110,minDamageFactor:1,auto:!0,headshot:1,recoil:2,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!1,hover:!0,lightning:{radius:14},charge:null,alt:null,stats:{impact:10,rate:3,range:10,handling:3}},{id:`debug-stick`,scope:`iron`,name:`DEBUG STICK`,className:`Bow`,tagline:`Reality is a typo.`,desc:`A bow strung with raw console light. Drawing it rewrites every hostile in the room into a fine, drifting ash.`,mechanic:`Every non-boss hostile in the arena is vaporised instantly, regardless of direction. Bosses take heavy damage.`,rarity:`Mythic`,model:`bow`,color:793124,accent:10485759,damage:900,pellets:1,rpm:34,mag:2,reserve:8,reload:2.6,spread:0,range:32,minDamageFactor:1,auto:!1,headshot:1,recoil:3,pierce:0,chain:0,ricochet:0,wallBounce:0,projectile:null,special:`none`,beam:!0,beamStyle:`light`,vaporise:!0,charge:null,alt:null,stats:{impact:10,rate:3,range:7,handling:6}}],ie=Object.fromEntries(re.map(e=>[e.id,e])),ae=re.length,oe={Common:1,Uncommon:1,Rare:1,Epic:1.2,Exotic:1.45,Mythic:1.8};function se(e){return e.damage*oe[e.rarity]}function ce(e){return se(e)*e.pellets}var le={Common:`#9fb0c4`,Uncommon:`#6ee7a8`,Rare:`#5fb8ff`,Epic:`#b28dff`,Exotic:`#ffb347`,Mythic:`#ff6b9d`},ue=[`Common`,`Uncommon`,`Rare`,`Epic`,`Exotic`,`Mythic`],de=[{id:`field-grey`,name:`Field Grey`,rarity:`Common`,base:7306118,accent:10466500,metalness:.55,roughness:.6,emissive:.4,finish:`MATTE`},{id:`desert-tan`,name:`Desert Tan`,rarity:`Common`,base:11768420,accent:14862490,metalness:.35,roughness:.7,emissive:.3,finish:`MATTE`},{id:`navy-issue`,name:`Navy Issue`,rarity:`Common`,base:3099240,accent:8368352,metalness:.6,roughness:.5,emissive:.5,finish:`MATTE`},{id:`olive-drab`,name:`Olive Drab`,rarity:`Common`,base:6253370,accent:11979892,metalness:.4,roughness:.68,emissive:.35,finish:`MATTE`},{id:`carbon-black`,name:`Carbon Black`,rarity:`Common`,base:2764340,accent:9411240,metalness:.8,roughness:.34,emissive:.6,finish:`METAL`},{id:`bone-white`,name:`Bone White`,rarity:`Common`,base:13617074,accent:16774358,metalness:.25,roughness:.62,emissive:.4,finish:`PEARL`},{id:`rust-coat`,name:`Rust Coat`,rarity:`Common`,base:9063210,accent:16751178,metalness:.45,roughness:.82,emissive:.3,finish:`WEATHERED`},{id:`arctic-wash`,name:`Arctic Wash`,rarity:`Uncommon`,base:11130597,accent:15794175,metalness:.5,roughness:.44,emissive:.7,finish:`PEARL`},{id:`toxic-lime`,name:`Toxic Lime`,rarity:`Uncommon`,base:4946475,accent:11992906,metalness:.55,roughness:.48,emissive:1.1,finish:`NEON`},{id:`crimson-tape`,name:`Crimson Tape`,rarity:`Uncommon`,base:9383733,accent:16739179,metalness:.5,roughness:.52,emissive:.8,finish:`STRIPED`},{id:`cobalt-stripe`,name:`Cobalt Stripe`,rarity:`Uncommon`,base:2509462,accent:7052799,metalness:.65,roughness:.4,emissive:.9,finish:`STRIPED`},{id:`brass-tack`,name:`Brass Tack`,rarity:`Uncommon`,base:9071146,accent:15781754,metalness:.9,roughness:.28,emissive:.55,finish:`METAL`},{id:`mint-circuit`,name:`Mint Circuit`,rarity:`Uncommon`,base:2054730,accent:5632184,metalness:.6,roughness:.4,emissive:1.2,finish:`CIRCUIT`},{id:`neon-dusk`,name:`Neon Dusk`,rarity:`Rare`,base:3941460,accent:16732067,metalness:.7,roughness:.32,emissive:1.4,finish:`NEON`},{id:`hazard-stripe`,name:`Hazard Stripe`,rarity:`Rare`,base:2368542,accent:15909424,metalness:.45,roughness:.55,emissive:.9,finish:`STRIPED`},{id:`deep-sea`,name:`Deep Sea`,rarity:`Rare`,base:871002,accent:6877408,metalness:.55,roughness:.28,emissive:1,finish:`PEARL`},{id:`ember-vein`,name:`Ember Vein`,rarity:`Rare`,base:4856334,accent:16747069,metalness:.6,roughness:.46,emissive:1.5,finish:`VEINED`},{id:`glacier-split`,name:`Glacier Split`,rarity:`Rare`,base:3495534,accent:14087935,metalness:.5,roughness:.2,emissive:.9,finish:`FROST`},{id:`violet-circuit`,name:`Violet Circuit`,rarity:`Rare`,base:3810136,accent:13081599,metalness:.68,roughness:.34,emissive:1.3,finish:`CIRCUIT`},{id:`solar-flare`,name:`Solar Flare`,rarity:`Epic`,fx:`solar`,base:6961682,accent:16764764,metalness:.7,roughness:.3,emissive:1.7,finish:`HOLO`},{id:`voidglass`,name:`Voidglass`,rarity:`Epic`,fx:`void`,base:1971248,accent:11041279,metalness:.55,roughness:.12,emissive:1.6,finish:`HOLO`},{id:`bloodforged`,name:`Bloodforged`,rarity:`Epic`,fx:`blood`,base:3804692,accent:16735083,metalness:.85,roughness:.4,emissive:1.2,finish:`VEINED`},{id:`aurora-shell`,name:`Aurora Shell`,rarity:`Epic`,fx:`aurora`,base:870980,accent:8035583,metalness:.5,roughness:.24,emissive:1.5,finish:`HOLO`},{id:`obsidian-gold`,name:`Obsidian Gold`,rarity:`Exotic`,fx:`gilded`,base:1316378,accent:13938487,metalness:.95,roughness:.18,emissive:1,finish:`GILDED`},{id:`plasma-heart`,name:`Plasma Heart`,rarity:`Exotic`,fx:`plasma`,base:2755868,accent:16727434,metalness:.5,roughness:.1,emissive:2,finish:`PLASMA`},{id:`jade-dragon`,name:`Jade Dragon`,rarity:`Exotic`,fx:`jade`,base:997930,accent:14090160,metalness:.75,roughness:.22,emissive:1.1,finish:`PEARL`},{id:`celestial-ink`,name:`Celestial Ink`,rarity:`Exotic`,fx:`stars`,base:528938,accent:13228287,metalness:.6,roughness:.16,emissive:1.4,finish:`STARFIELD`},{id:`absolute-gold`,name:`Absolute Gold`,rarity:`Mythic`,fx:`gold`,base:13938487,accent:16774064,metalness:1,roughness:.08,emissive:1.6,finish:`FULL GOLD`},{id:`violet-ice`,name:`Violet Ice`,rarity:`Mythic`,fx:`ice`,base:4930262,accent:14998015,metalness:.35,roughness:.05,emissive:2.2,finish:`PURPLE ICE`},{id:`glitch-pink`,name:`Glitch Pink`,rarity:`Mythic`,fx:`glitch`,base:16723872,accent:65493,metalness:.8,roughness:.2,emissive:2.6,finish:`GLITCH`}];function fe(e){return e?.fx?`skin-premium skin-rarity-${e.rarity.toLowerCase()} skin-fx-${e.fx}`:``}function pe(e){return e?.rarity===`Mythic`?24:e?.rarity===`Exotic`?10:0}var me=Object.fromEntries(de.map(e=>[e.id,e])),he=de.length,ge={Common:40,Uncommon:28,Rare:18,Epic:9,Exotic:4,Mythic:1},_e=le;function ve(e){return`#${e.toString(16).padStart(6,`0`)}`}function ye(e,t){return!!e.skins?.[t.id]}function be(e){return de.filter(t=>ye(e,t)).length}function xe(){let e=[`Common`,`Uncommon`,`Rare`,`Epic`,`Exotic`,`Mythic`],t=e.reduce((e,t)=>e+ge[t],0),n=Math.random()*t;for(let t of e)if(n-=ge[t],n<0){let e=de.filter(e=>e.rarity===t);return e[Math.floor(Math.random()*e.length)]??de[0]??null}return de[0]??null}var Se={Common:48,Uncommon:27,Rare:15,Epic:7,Exotic:2.4,Mythic:.6},Ce=[`Common`,`Uncommon`,`Rare`,`Epic`,`Exotic`,`Mythic`].map(e=>({rarity:e,color:le[e],percent:Se[e]})),we={Common:40,Uncommon:65,Rare:100,Epic:170,Exotic:280,Mythic:550};function P(e,t){return t.id===`m7`||!!e.weaponDrops?.[t.id]}function Te(e){return re.filter(t=>P(e,t)).length}var Ee=`debug-stick`;function De(e){let t=re.find(e=>e.id===Ee);return!t||P(e,t)||re.some(t=>t.id!==Ee&&!P(e,t))?null:t}function F(){let e=Math.random()*100;for(let t of Ce)if(e-=Se[t.rarity],e<0)return t.rarity;return`Common`}function Oe(e){if(e.cores<240)return{ok:!1,reason:`INSUFFICIENT CORES`,cost:240,rarity:null,duplicate:!1,color:`#8193a8`,weapon:null,skin:null,skinDuplicate:!1,salvage:0,newBalance:e.cores,crateOpens:e.crateOpens};let t=De(e);if(t)return{ok:!0,cost:240,rarity:`Mythic`,duplicate:!1,color:le.Mythic,weapon:t,skin:null,skinDuplicate:!1,salvage:0,newBalance:e.cores-240,crateOpens:e.crateOpens+1};let n=F(),r=re.filter(t=>t.id!==Ee||P(e,t)),i=r.filter(e=>e.rarity===n),a=i.length>0?i:r,o=a[Math.floor(Math.random()*a.length)]??re[0]??null,s=o?.rarity??n,c=o?P(e,o):!1,l=c?xe():null,u=!!(l&&ye(e,l)),d=c&&(!l||u)?we[l?.rarity??s]:0;return{ok:!0,cost:240,rarity:s,duplicate:c,color:le[s],weapon:o,skin:l,skinDuplicate:u,salvage:d,newBalance:e.cores-240+d,crateOpens:e.crateOpens+1}}function I(e,t=38,n){let r=[],i=n?re.filter(e=>e.id!==n):re;for(let e=0;e<t;e+=1){let e=F(),t=i.filter(t=>t.rarity===e),n=t.length>0?t:i,a=n[Math.floor(Math.random()*n.length)]??re[0];a&&r.push(a)}return r.push(e),r}var L=[{id:`first-blood`,name:`FIRST BLOOD`,desc:`Score your first kill in the hive.`,category:`COMBAT`,tier:`bronze`,glyph:`✦`},{id:`hundred-club`,name:`HUNDRED CLUB`,desc:`Score 100 kills in a single run.`,category:`COMBAT`,tier:`silver`,glyph:`✕`},{id:`headhunter`,name:`HEADHUNTER`,desc:`Score 25 headshot kills in a single run.`,category:`COMBAT`,tier:`gold`,glyph:`⌖`},{id:`chain-reaction`,name:`CHAIN REACTION`,desc:`Reach a 25 kill streak.`,category:`COMBAT`,tier:`silver`,glyph:`⟡`},{id:`scope-creep`,name:`SCOPE CREEP`,desc:`Score 10 kills while aiming through a scope.`,category:`COMBAT`,tier:`bronze`,glyph:`◎`},{id:`throne-breaker`,name:`THRONE BREAKER`,desc:`Defeat a named boss.`,category:`COMBAT`,tier:`silver`,glyph:`♛`},{id:`flawless-sector`,name:`FLAWLESS SECTOR`,desc:`Clear a sector without taking any damage.`,category:`SURVIVAL`,tier:`gold`,glyph:`◇`},{id:`descent-1`,name:`DESCENT I`,desc:`Reach sector 5 in a single run.`,category:`SURVIVAL`,tier:`bronze`,glyph:`▼`},{id:`descent-2`,name:`DESCENT II`,desc:`Reach sector 10 in a single run.`,category:`SURVIVAL`,tier:`silver`,glyph:`▼`},{id:`descent-3`,name:`DESCENT III`,desc:`Reach sector 15 in a single run.`,category:`SURVIVAL`,tier:`gold`,glyph:`▼`},{id:`throne-audit`,name:`THRONE AUDIT`,desc:`Defeat 10 named bosses in a single run.`,category:`PROGRESSION`,tier:`gold`,glyph:`☠`},{id:`endless-answer`,name:`ENDLESS ANSWER`,desc:`Reach sector 15 in Onslaught.`,category:`PROGRESSION`,tier:`gold`,glyph:`∞`},{id:`hive-breaker`,name:`HIVE BREAKER`,desc:`Clear any protocol.`,category:`PROGRESSION`,tier:`silver`,glyph:`△`},{id:`field-notes`,name:`FIELD NOTES`,desc:`Register 25 bestiary signatures.`,category:`ARCHIVE`,tier:`bronze`,glyph:`▤`},{id:`xenographer`,name:`XENOGRAPHER`,desc:`Register 75 bestiary signatures.`,category:`ARCHIVE`,tier:`silver`,glyph:`▥`},{id:`complete-archive`,name:`COMPLETE ARCHIVE`,desc:`Register every bestiary signature.`,category:`ARCHIVE`,tier:`gold`,glyph:`▦`},{id:`armory-raid`,name:`ARMORY RAID`,desc:`Unlock 10 weapons.`,category:`PROGRESSION`,tier:`silver`,glyph:`▰`},{id:`full-loadout`,name:`FULL LOADOUT`,desc:`Unlock every weapon in the arsenal.`,category:`PROGRESSION`,tier:`gold`,glyph:`▣`},{id:`core-protocol`,name:`CORE PROTOCOL`,desc:`Bank 1,000 cores.`,category:`PROGRESSION`,tier:`silver`,glyph:`◈`},{id:`ten-lives`,name:`TEN LIVES`,desc:`Complete 10 runs.`,category:`PROGRESSION`,tier:`silver`,glyph:`✚`}],ke=Object.fromEntries(L.map(e=>[e.id,e])),Ae=[`COMBAT`,`SURVIVAL`,`PROGRESSION`,`ARCHIVE`],je=[{id:`grunt`,name:`Grunt`,role:`Line Infantry`,behavior:`melee`,hp:58,speed:3,damage:11,radius:.55,height:1.9,tier:1,firstLevel:1,desc:`The hive’s standard soldier: cheap, endless, and always walking toward you.`,tell:`Closes to melee range. No ranged attack.`},{id:`sprinter`,name:`Stalker`,role:`Skirmisher`,behavior:`melee`,hp:34,speed:5.7,damage:8,radius:.42,height:1.7,tier:1,firstLevel:1,desc:`A whip-thin hunter that sprints the long way around cover to reach your flank.`,tell:`Extremely fast, fragile. Circles before lunging.`},{id:`swarmling`,name:`Mite`,role:`Swarm`,behavior:`melee`,hp:16,speed:6.2,damage:5,radius:.3,height:1,tier:1,firstLevel:1,desc:`A palm-sized hive drone that arrives in a tide and dies in a spray.`,tell:`Tiny and numerous. Dangerous in packs, trivial alone.`},{id:`spitter`,name:`Spitter`,role:`Artillery`,behavior:`ranged`,hp:60,speed:2.6,damage:9,radius:.5,height:1.8,tier:1,firstLevel:1,desc:`A bloated sac on legs that lobs corrosive bolts in lazy arcs.`,tell:`Keeps its distance and fires slow projectiles you can dodge.`},{id:`splitter`,name:`Divider`,role:`Breacher`,behavior:`melee`,hp:95,speed:2.9,damage:12,radius:.6,height:2,tier:2,firstLevel:4,desc:`Two organisms pretending to be one. Killing the shell releases the argument.`,tell:`Splits into two smaller copies when killed.`},{id:`brute`,name:`Brute`,role:`Shock Unit`,behavior:`melee`,hp:210,speed:2,damage:26,radius:.85,height:2.6,tier:2,firstLevel:4,desc:`A wall of muscle and scavenged plating. It does not dodge; things dodge it.`,tell:`Slow, heavily armoured, knocks you back on hit.`},{id:`drone`,name:`Wasp`,role:`Air Support`,behavior:`ranged`,hp:46,speed:4.2,damage:7,radius:.45,height:1.3,tier:2,firstLevel:4,desc:`A hovering gun platform with an insect’s patience and a wasp’s temper.`,tell:`Flies above cover and strafes while shooting.`},{id:`bomber`,name:`Bomber`,role:`Suicide Unit`,behavior:`suicide`,hp:52,speed:4.5,damage:40,radius:.5,height:1.7,tier:2,firstLevel:4,desc:`A volatile sack of gas with just enough brain to find you.`,tell:`Rushes in and detonates. Shoot it before it arrives.`},{id:`charger`,name:`Ram`,role:`Breaker`,behavior:`charge`,hp:90,speed:3.1,damage:20,radius:.6,height:2,tier:2,firstLevel:4,desc:`All horn, no hesitation. It winds up, then commits.`,tell:`Telegraphs a long line then dashes across the arena.`},{id:`sniper`,name:`Marksman`,role:`Overwatch`,behavior:`sniper`,hp:55,speed:2.1,damage:24,radius:.45,height:2.1,tier:3,firstLevel:9,desc:`It paints a thread of light on your chest and waits for you to stand still.`,tell:`Long-range laser telegraph, then a heavy hitscan shot.`},{id:`shielder`,name:`Bulwark`,role:`Defender`,behavior:`melee`,hp:130,speed:2.4,damage:13,radius:.65,height:2,tier:3,firstLevel:9,desc:`A slab of living barricade that carries its wall in front of it.`,tell:`Frontal shield absorbs most damage. Flank it.`},{id:`wraith`,name:`Wraith`,role:`Infiltrator`,behavior:`melee`,hp:76,speed:3.4,damage:17,radius:.5,height:2.1,tier:3,firstLevel:9,desc:`It flickers between this room and somewhere much worse.`,tell:`Phases out of reality, becoming untouchable, then blinks closer.`},{id:`summoner`,name:`Summoner`,role:`Controller`,behavior:`summoner`,hp:115,speed:2,damage:0,radius:.6,height:2.2,tier:3,firstLevel:9,desc:`A hovering nerve cluster that speaks in opened doors.`,tell:`Holds back and spawns Mites. Kill it first.`},{id:`turret`,name:`Sentinel`,role:`Emplacement`,behavior:`stationary`,hp:150,speed:0,damage:10,radius:.7,height:1.8,tier:3,firstLevel:9,desc:`A hive-grown gun that rooted itself where the fighting was best.`,tell:`Cannot move. Fires accurate bursts at long range.`},{id:`herald`,name:`Herald`,role:`Support`,behavior:`support`,hp:100,speed:2.5,damage:8,radius:.55,height:2.2,tier:4,firstLevel:14,desc:`It sings, and every monster nearby remembers how to be worse.`,tell:`Heals and hastens nearby enemies. Priority target.`},{id:`mimic`,name:`Mimic`,role:`Ambusher`,behavior:`ambush`,hp:165,speed:2.7,damage:22,radius:.65,height:2,tier:4,firstLevel:14,desc:`It has been a supply crate for three days. It is very patient.`,tell:`Disguises as a pickup crate, then erupts when you get close.`}];Object.fromEntries(je.map(e=>[e.id,e]));var Me=[{id:`ferrite`,name:`Ferrite`,adjective:`Iron`,color:14205604,glow:16769716,css:`#d8c2a4`,trait:`plated`,traitName:`Plated`,blurb:`Rust-world stock, hammered into armor. No trick — just weight.`,hp:1.1,speed:.95,damage:1,note:`Takes 10% less damage from every source.`},{id:`ember`,name:`Ember`,adjective:`Cinder`,color:16735022,glow:16752988,css:`#ff6a3d`,trait:`burn`,traitName:`Ignition`,blurb:`A furnace with legs. Everything it touches keeps burning.`,hp:.9,speed:1.06,damage:1.1,note:`Its attacks ignite you for damage over time.`},{id:`cryo`,name:`Cryo`,adjective:`Rime`,color:6280959,glow:12054527,css:`#5fd6ff`,trait:`chill`,traitName:`Rimebite`,blurb:`Grown in a dead vault, where even time froze.`,hp:1.1,speed:.9,damage:.95,note:`Its attacks chill you, slowing movement.`},{id:`volt`,name:`Volt`,adjective:`Arc`,color:4124880,glow:11075568,css:`#3ef0d0`,trait:`chain`,traitName:`Discharge`,blurb:`A walking short circuit that learned to aim.`,hp:.9,speed:1.12,damage:1,note:`Periodically erupts in a chain-lightning nova.`},{id:`toxic`,name:`Toxic`,adjective:`Bile`,color:12123964,glow:15138718,css:`#b8ff3c`,trait:`venom`,traitName:`Corrosion`,blurb:`Hive-grown tissue, acidic and hungry.`,hp:1,speed:.95,damage:1.05,note:`Its attacks poison you, stacking damage over time.`},{id:`void`,name:`Void`,adjective:`Null`,color:10513407,glow:14073087,css:`#a06bff`,trait:`blink`,traitName:`Fold`,blurb:`It is not here. Then it is behind you.`,hp:.85,speed:1.1,damage:1.1,note:`Blinks through space and drags you with its gravity shots.`},{id:`solar`,name:`Solar`,adjective:`Solar`,color:16761415,glow:16773296,css:`#ffc247`,trait:`frenzy`,traitName:`Flare`,blurb:`A caged star wearing a body it stole.`,hp:1,speed:1.18,damage:1.15,note:`Enrages below half health: faster and deadlier.`},{id:`psi`,name:`Psi`,adjective:`Psi`,color:16736168,glow:16761308,css:`#ff5fa8`,trait:`ward`,traitName:`Ward`,blurb:`Its mind arrives before its body. Both are hostile.`,hp:1.2,speed:.98,damage:.85,note:`Carries a regenerating psionic overshield.`}],Ne=Object.fromEntries(Me.map(e=>[e.id,e]));function Pe(){let e=[];for(let n of je)for(let r of Me){let i=Math.round(n.hp*r.hp),a=Math.round(n.speed*r.speed*10)/10,o=Math.round(n.damage*r.damage),s=r.hp+r.speed+r.damage-3,c=t(Math.round(1.4+n.tier*1.7+s*2.5+n.hp/120),1,10);e.push({id:`${r.id}-${n.id}`,name:`${r.adjective} ${n.name}`,archetype:n,element:r,hp:i,speed:a,damage:o,threat:c,firstLevel:n.firstLevel,blurb:`${n.desc} ${r.blurb}`,tell:`${n.tell} ${r.note}`})}return e.sort((e,t)=>e.firstLevel===t.firstLevel?e.archetype.tier===t.archetype.tier?e.element.id===t.element.id?e.archetype.id.localeCompare(t.archetype.id):e.element.id.localeCompare(t.element.id):e.archetype.tier-t.archetype.tier:e.firstLevel-t.firstLevel)}var Fe=Pe(),Ie=Object.fromEntries(Fe.map(e=>[e.id,e])),Le=[{id:`hollow-king`,name:`The Hollow King`,title:`Warden of the Rust Gate`,level:5,element:`ferrite`,hpMult:1,damage:26,speed:2.5,scale:2.6,desc:`A throne of welded armor with something furious still moving inside it.`,gimmick:`Royal Slam sends expanding shockwaves; calls Iron Grunts to kneel.`,pattern:`royal-slam`},{id:`cinder-tyrant`,name:`Cinder Tyrant`,title:`The Furnace That Walks`,level:10,element:`ember`,hpMult:1.12,damage:31,speed:2.8,scale:2.7,desc:`It burned its own world down and has been looking for a second one ever since.`,gimmick:`Fire novas and a blazing charge that leaves the floor burning.`,pattern:`fire-nova`},{id:`rimebound`,name:`Rimebound Colossus`,title:`Last Tenant of Vault IX`,level:15,element:`cryo`,hpMult:1.22,damage:33,speed:2.2,scale:2.9,desc:`The vault froze around it. It kept growing anyway.`,gimmick:`Sweeping frost beam, walls of ice, and a shattering ground pound.`,pattern:`frost-siege`},{id:`stormherald`,name:`Stormherald Vex`,title:`Voice of the Arc Choir`,level:20,element:`volt`,hpMult:1.3,damage:34,speed:3.3,scale:2.5,desc:`It does not walk. It arrives, all at once, in a shell of lightning.`,gimmick:`Teleports, then releases expanding rings of chain lightning.`,pattern:`storm-blink`},{id:`broodmother`,name:`Broodmother Sallow`,title:`The Wet Cathedral`,level:25,element:`toxic`,hpMult:1.38,damage:30,speed:2.1,scale:3,desc:`A nursery the size of a building. Every child is hungry.`,gimmick:`Floods the arena with acid pools and endless Mites.`,pattern:`brood-flood`},{id:`unmaker`,name:`The Unmaker`,title:`Hole in the Shape of a God`,level:30,element:`void`,hpMult:1.46,damage:37,speed:3,scale:2.8,desc:`Nothing about it is where it appears to be, including the parts trying to kill you.`,gimmick:`Collapses space with black holes and blink strikes from behind.`,pattern:`void-collapse`},{id:`solarch`,name:`Solarch, Last Light`,title:`The Star That Ate Its Sky`,level:35,element:`solar`,hpMult:1.55,damage:39,speed:3.6,scale:2.7,desc:`It remembers being worshipped. It would like that again, at any cost.`,gimmick:`Sweeping solar lances and a radiant enrage below half health.`,pattern:`solar-lance`},{id:`nyx`,name:`Nyx, the Mindflayer`,title:`A Thought With Teeth`,level:40,element:`psi`,hpMult:1.64,damage:36,speed:2.9,scale:2.6,desc:`It does not need to reach you. It has been inside your head for hours.`,gimmick:`Throws psionic rings, shields itself, and projects mirror doubles.`,pattern:`psi-mirror`},{id:`twin-warden`,name:`The Twin Warden`,title:`Two Keys, One Lock`,level:45,element:`ferrite`,hpMult:1.74,damage:40,speed:2.7,scale:2.9,desc:`Twin executioners bolted into one body. They disagree about everything but you.`,gimmick:`Alternates between crushing charges and sweeping blade arcs.`,pattern:`twin-arsenal`},{id:`ashen-choir`,name:`The Ashen Choir`,title:`A Thousand Throats of Fire`,level:50,element:`ember`,hpMult:1.86,damage:42,speed:2.6,scale:3.1,desc:`Every voice it has stolen is still singing.`,gimmick:`Raises walls of flame and hurls screaming fireballs in salvos.`,pattern:`ashen-salvo`},{id:`null-star`,name:`Null Star`,title:`The End of the Ledger`,level:55,element:`void`,hpMult:2,damage:44,speed:3.1,scale:2.9,desc:`A collapsed god, still warm enough to hate.`,gimmick:`Pulls you into a collapsing singularity while it feeds.`,pattern:`singularity`},{id:`final-shape`,name:`The Final Shape`,title:`Whatever Comes After the Hive`,level:60,element:`psi`,hpMult:2.2,damage:48,speed:3.4,scale:3.2,desc:`The hive dreamed a better monster and this one ate the dream.`,gimmick:`Uses every boss pattern. Phases. Heals. Refuses to be the last.`,pattern:`final-shape`}],Re=Fe.length+Le.length;function ze(e){return Ie[e]}function Be(e,t){let n=Fe.filter(t=>t.firstLevel<=e),r=n.length>0?n:Fe.slice(0,8),i=t=>t===1?e>=10?1.4:3:t===2?e>=8?2.6:1.8:t===3?e>=14?2.4:1.2:e>=20?2.2:.7,a=r.map(e=>({item:e,weight:i(e.archetype.tier)*(1+t*.04)})),o=0;for(let e of a)o+=e.weight;let s=Math.random()*o;for(let e of a)if(s-=e.weight,s<=0)return e.item;return a[a.length-1]?.item??Fe[0]}function Ve(e){let t=Le.find(t=>t.level===e);if(t)return t;let n=Math.floor((e-5)/5)%Le.length;return Le[Math.max(0,n)]}function He(e){return Le[e%Le.length]}var Ue=[{id:`frenzy`,name:`FRENZY`,desc:`The hive moves 25% faster.`,color:`#ff7a3c`,hp:1,speed:1.25,damage:1,count:1,eliteBonus:0,gravity:1,volatile:!1},{id:`titan`,name:`TITAN`,desc:`All monsters gain 35% health.`,color:`#ffd15c`,hp:1.35,speed:1,damage:1,count:1,eliteBonus:0,gravity:1,volatile:!1},{id:`savage`,name:`SAVAGE`,desc:`Enemy damage up 25%.`,color:`#ff4d6d`,hp:1,speed:1,damage:1.25,count:1,eliteBonus:0,gravity:1,volatile:!1},{id:`swarm`,name:`SWARM`,desc:`60% more monsters, but they are fragile.`,color:`#b8ff3c`,hp:.78,speed:1.05,damage:.9,count:1.6,eliteBonus:0,gravity:1,volatile:!1},{id:`elites`,name:`ELITE SURGE`,desc:`Elite mutations are far more common.`,color:`#ffb347`,hp:1.05,speed:1,damage:1.05,count:1,eliteBonus:.28,gravity:1,volatile:!1},{id:`lowgrav`,name:`LOW GRAVITY`,desc:`Gravity is 45% weaker. You can jump the arena.`,color:`#7ff5ff`,hp:1,speed:1,damage:1,count:1,eliteBonus:0,gravity:.55,volatile:!1},{id:`volatile`,name:`VOLATILE CORPSES`,desc:`Every monster detonates on death.`,color:`#ff8a3d`,hp:.92,speed:1.05,damage:1,count:1,eliteBonus:0,gravity:1,volatile:!0},{id:`glass`,name:`GLASS HIVE`,desc:`Enemies lose 35% health and gain 25% speed.`,color:`#ff5fa8`,hp:.65,speed:1.25,damage:1,count:1.1,eliteBonus:.05,gravity:1,volatile:!1},{id:`armored`,name:`ARMORED`,desc:`Enemies gain 45% health, lose 12% speed.`,color:`#d8c2a4`,hp:1.45,speed:.88,damage:1.05,count:.9,eliteBonus:.12,gravity:1,volatile:!1},{id:`overclocked`,name:`OVERCLOCKED`,desc:`Every monster is faster and angrier.`,color:`#3ef0d0`,hp:.95,speed:1.35,damage:1.15,count:1.05,eliteBonus:.08,gravity:1,volatile:!1}],We=class{engine;events;mode=`onslaught`;sector=1;wave=1;wavesPerSector=3;phase=`idle`;modifier=null;totalWaves=0;elapsed=0;queue=[];spawnTimer=0;spawnInterval=.5;waveKills=0;waveStartKills=0;dummyTimer=0;constructor(e,t){this.engine=e,this.events=t}start(e,t=1){this.mode=e,this.sector=Math.min(ee(e),Math.max(1,Math.floor(t))),this.wave=1,this.wavesPerSector=te(e),this.totalWaves=e===`gauntlet`?12:0,this.elapsed=0,this.phase=`idle`,this.queue=[],this.modifier=null,this.waveKills=0,this.engine.engineGravity=1,this.engine.volatileDeaths=!1,this.engine.spawnScaling=this.spawnMultipliers(),this.engine.player.gravityScale=1,this.engine.prepareSector(this.sector),this.engine.player.heal(this.engine.player.maxHp),this.engine.refillAmmo(1),this.events.onSectorStart(this.sector,this.engine.themeName),e===`range`?(this.phase=`range`,this.spawnDummies(6),this.engine.hooks.banner(`PRACTICE RANGE`,`ALL WEAPONS · NO DEATH · NO SCORE`,`sector`)):this.beginWave()}update(e){if(this.phase!==`done`&&this.phase!==`idle`&&this.phase!==`cleared`){if(this.elapsed+=e,this.phase===`range`)this.dummyTimer-=e,this.engine.getEnemyCount()<6&&this.dummyTimer<=0&&(this.spawnDummies(1),this.dummyTimer=1.5);else if(this.phase===`spawning`){if(this.spawnTimer-=e,this.spawnTimer<=0&&this.queue.length>0){let e=this.queue.shift();if(e){let t=ze(e.speciesId);if(t){let n=this.engine.arena.randomSpawn(this.engine.player.pos,16,29),r=this.spawnMultipliers();this.engine.spawnSpecies(t,n,this.sector,e.elite,r)}this.spawnTimer=this.spawnInterval}}this.queue.length===0&&(this.phase=`fighting`)}else this.phase===`fighting`&&this.engine.getEnemyCount()===0&&this.completeWave()}}get isBossWave(){return this.mode===`bossrush`?!0:this.mode===`gauntlet`?this.sector%4==0:this.mode!==`range`&&this.sector%5==0&&this.wave===this.wavesPerSector}get remaining(){return this.queue.length+this.engine.getEnemyCount()}get progressLabel(){return this.mode===`range`?`PRACTICE RANGE`:this.mode===`gauntlet`?`WAVE ${this.sector} / 12`:this.mode===`bossrush`?`THRONE ${this.sector}`:`SECTOR ${this.sector.toString().padStart(2,`0`)} · WAVE ${this.wave}/${this.wavesPerSector}`}beginWave(){if(this.waveStartKills=this.engine.kills,this.applyWaveMutation(),this.engine.spawnScaling=this.spawnMultipliers(),this.isBossWave){this.spawnBossWave();return}this.queue=this.buildWave(),this.phase=`spawning`,this.spawnTimer=1.15,this.spawnInterval=t(.62-this.sector*.012,.28,.62);let e=this.modifier?`${this.modifier.name} · ${this.modifier.desc}`:`THE HIVE IS AWAKE`;this.engine.hooks.banner(this.mode===`gauntlet`?`WAVE ${this.sector.toString().padStart(2,`0`)}`:`WAVE ${this.wave.toString().padStart(2,`0`)}`,e,`wave`)}spawnBossWave(){let e,t;this.mode===`bossrush`?(e=He(this.sector-1),t=4+this.sector*2):this.mode===`gauntlet`?(e=He(Math.max(0,Math.floor(this.sector/4)-1)),t=this.sector*2):(e=Ve(this.sector),t=this.sector),this.engine.spawnBoss(e,t,this.engine.spawnScaling),this.events.onBossWave(e),this.engine.hooks.banner(`${e.name.toUpperCase()}`,e.title,`boss`),this.phase=`fighting`,this.queue=[]}buildWave(){let e=this.modifier;M[this.mode];let n=6+this.sector*1.55+this.wave*1.5;this.mode===`bossrush`&&(n=3+this.sector),this.mode===`gauntlet`&&(n=5+this.sector*1.35),n*=e?.count??1;let r=t(Math.round(n),4,38),i=t((this.mode===`nightmare`?.25:.035)+this.sector*.008+this.wave*.006+(e?.eliteBonus??0),0,.55),a=[];for(let e=0;e<r;e+=1){let e=Be(this.sector+1,this.wave),t=0;Math.random()<i&&(t=Math.random()<.72?1:2),a.push({speciesId:e.id,elite:t})}return a}spawnMultipliers(){let e=1,t=1,n=1;this.mode===`nightmare`?(e*=1.45,t*=1.35,n*=1.15):this.mode===`chaos`?(e*=1.12,t*=1.08,n*=1.04):this.mode===`gauntlet`&&(e*=1.05);let r=this.modifier;return r&&(e*=r.hp,t*=r.damage,n*=r.speed),{hp:e,damage:t,speed:n}}applyWaveMutation(){if(this.engine.engineGravity=1,this.engine.volatileDeaths=!1,this.engine.player.gravityScale=1,this.mode===`chaos`){let e=a(Ue);this.modifier=e,this.engine.engineGravity=e.gravity,this.engine.player.gravityScale=e.gravity,this.engine.volatileDeaths=e.volatile,this.engine.hooks.toast(`MUTATION — ${e.name}`,`chaos`)}else if(this.mode===`onslaught`){this.wave===1&&(this.modifier=this.sector<=1?null:a(Ue),this.modifier&&this.engine.hooks.toast(`SECTOR MUTATION — ${this.modifier.name}`,`chaos`));let e=this.modifier;e&&(this.engine.engineGravity=e.gravity,this.engine.player.gravityScale=e.gravity,this.engine.volatileDeaths=e.volatile)}else this.modifier=null}completeWave(){if(this.phase===`cleared`||this.phase===`done`)return;this.phase=`cleared`,this.waveKills=this.engine.kills-this.waveStartKills,this.wave,this.wavesPerSector;let e=this.mode===`gauntlet`&&this.sector>=12,t=M[this.mode].scoreMult,n=Math.round((140+this.sector*55+this.wave*70+(this.isBossWave?900:0))*Math.max(0,t));this.engine.score+=n;let r=2+Math.floor(this.sector/3);this.engine.runCores+=r,this.engine.player.heal(Math.min(12,this.engine.player.maxHp*.08)),this.engine.refillAmmo(.12),this.events.onWaveClear({sector:this.sector,wave:this.wave,wavesPerSector:this.wavesPerSector,boss:this.isBossWave,isFinal:e,modifier:this.modifier,bonus:n,kills:this.waveKills,cores:r})}advance(){if(this.phase!==`cleared`||this.mode===`range`)return;if(this.mode===`gauntlet`&&this.sector>=12){this.phase=`done`,this.events.onRunComplete();return}if(this.wave<this.wavesPerSector){this.wave+=1,this.beginWave();return}this.sector+=1,this.wave=1,this.engine.prepareSector(this.sector);let e=this.mode===`bossrush`?1:.24;this.engine.player.heal(this.engine.player.maxHp*e),this.mode!==`nightmare`&&(this.engine.player.shield=this.engine.player.maxShield),this.engine.refillAmmo(this.mode===`bossrush`?.65:.4),this.events.onSectorStart(this.sector,this.engine.themeName),this.engine.hooks.banner(`SECTOR ${this.sector.toString().padStart(2,`0`)}`,`${this.engine.themeName} · ${M[this.mode].name}`,`sector`),this.beginWave()}spawnDummies(e){let t=[`ferrite-brute`,`cryo-shielder`,`ember-spitter`,`void-wraith`,`solar-charger`,`psi-sentinel`,`toxic-mimic`,`volt-drone`];for(let n=0;n<e;n+=1){let e=ze(t[Math.floor(i(0,t.length))]??`ferrite-grunt`);if(!e)continue;let n=this.engine.arena.randomOpenPoint(5,24);this.engine.spawnDummy(e,n,24)}}stop(){this.phase=`done`,this.queue=[]}},Ge=1e3,Ke=1001,qe=1002,Je=1003,Ye=1004,Xe=1005,Ze=1006,Qe=1007,$e=1008,et=1009,tt=1010,nt=1011,rt=1012,it=1013,at=1014,ot=1015,st=1016,ct=1017,lt=1018,ut=1020,dt=35902,ft=35899,pt=1021,mt=1022,ht=1023,gt=1026,_t=1027,vt=1028,yt=1029,bt=1030,xt=1031,St=1033,Ct=33776,wt=33777,Tt=33778,Et=33779,Dt=35840,Ot=35841,kt=35842,At=35843,jt=36196,Mt=37492,Nt=37496,Pt=37488,Ft=37489,It=37490,Lt=37491,Rt=37808,zt=37809,Bt=37810,Vt=37811,Ht=37812,Ut=37813,Wt=37814,Gt=37815,Kt=37816,qt=37817,Jt=37818,Yt=37819,Xt=37820,Zt=37821,Qt=36492,$t=36494,en=36495,tn=36283,nn=36284,rn=36285,an=36286,on=2300,sn=2301,cn=2302,ln=2303,un=2400,dn=2401,fn=2402,pn=3200,mn=`srgb`,hn=`srgb-linear`,gn=`linear`,_n=`srgb`,vn=7680,yn=35044,bn=2e3;function xn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Sn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Cn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function wn(){let e=Cn(`canvas`);return e.style.display=`block`,e}var Tn={};function En(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Dn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function On(...e){let t=e.join(` `);t in Tn||(Tn[t]=!0,R(...e))}function kn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var An={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Mn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Nn=Math.PI/180,Pn=180/Math.PI;function Fn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Mn[e&255]+Mn[e>>8&255]+Mn[e>>16&255]+Mn[e>>24&255]+`-`+Mn[t&255]+Mn[t>>8&255]+`-`+Mn[t>>16&15|64]+Mn[t>>24&255]+`-`+Mn[n&63|128]+Mn[n>>8&255]+`-`+Mn[n>>16&255]+Mn[n>>24&255]+Mn[r&255]+Mn[r>>8&255]+Mn[r>>16&255]+Mn[r>>24&255]).toLowerCase()}function In(e,t,n){return Math.max(t,Math.min(n,e))}function Ln(e,t){return(e%t+t)%t}function Rn(e,t,n){return(1-n)*e+n*t}function zn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Bn(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vn(e,t){if(t.constructor===Float32Array)return e;let n=Bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Hn(e,t){if(t.constructor===Float32Array)return e;let n=Bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=In(this.x,e.x,t.x),this.y=In(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=In(this.x,e,t),this.y=In(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(In(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(In(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=In(this.x,e.x,t.x),this.y=In(this.y,e.y,t.y),this.z=In(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=In(this.x,e,t),this.y=In(this.y,e,t),this.z=In(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wn.copy(this).projectOnVector(e),this.sub(Wn)}reflect(e){return this.sub(Wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(In(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wn=new V,Gn=new Un,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return On(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Kn.makeScale(e,t)),this}rotate(e){return On(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Kn.makeRotation(-e)),this}translate(e,t){return On(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Kn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kn=new H,qn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yn(){let e={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Zn(e.r),e.g=Zn(e.g),e.b=Zn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Qn(e.r),e.g=Qn(e.g),e.b=Qn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hn]:{primaries:t,whitePoint:r,transfer:gn,toXYZ:qn,fromXYZ:Jn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:r,transfer:_n,toXYZ:qn,fromXYZ:Jn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),e}var Xn=Yn();function Zn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Qn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var $n,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$n===void 0&&($n=Cn(`canvas`)),$n.width=e.width,$n.height=e.height;let t=$n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=$n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Cn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Zn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Zn(t[e]/255)*255):t[e]=Zn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new V,or=class e extends jn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ke,i=Ke,a=Ze,o=$e,s=ht,c=et,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=Fn(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ge:e.x-=Math.floor(e.x);break;case Ke:e.x=e.x<0?0:1;break;case qe:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ge:e.y-=Math.floor(e.y);break;case Ke:e.y=e.y<0?0:1;break;case qe:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=In(this.x,e.x,t.x),this.y=In(this.y,e.y,t.y),this.z=In(this.z,e.z,t.z),this.w=In(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=In(this.x,e,t),this.y=In(this.y,e,t),this.z=In(this.z,e,t),this.w=In(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new V,mr=new fr,hr=new V(0,0,0),gr=new V(1,1,1),_r=new V,vr=new V,yr=new V,br=new fr,xr=new Un,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-In(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(In(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-In(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(In(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new V,Er=new Un,Dr=new fr,Or=new V,kr=new V,Ar=new V,jr=new Un,Mr=new V(1,0,0),Nr=new V(0,1,0),Pr=new V(0,0,1),Fr={type:`added`},Ir={type:`removed`},Lr={type:`childadded`,child:null},Rr={type:`childremoved`,child:null},zr=class e extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=Fn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Sr,r=new Un,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new H}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Mr,e)}rotateY(e){return this.rotateOnAxis(Nr,e)}rotateZ(e){return this.rotateOnAxis(Pr,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mr,e)}translateY(e){return this.translateOnAxis(Nr,e)}translateZ(e){return this.translateOnAxis(Pr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Or.copy(e):Or.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt(kr,Or,this.up):Dr.lookAt(Or,kr,this.up),this.quaternion.setFromRotationMatrix(Dr),r&&(Dr.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(Dr),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fr),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ir),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fr),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Ar),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,jr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};zr.DEFAULT_UP=new V(0,1,0),zr.DEFAULT_MATRIX_AUTO_UPDATE=!0,zr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Br=class extends zr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Vr={type:`move`},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Br,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Br,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Br,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Br;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ur={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Kr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Xn.workingColorSpace){if(e=Ln(e,1),t=In(t,0,1),n=In(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kr(i,r,e+1/3),this.g=Kr(i,r,e),this.b=Kr(i,r,e-1/3)}return Xn.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=Ur[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Xn.workingToColorSpace(qr.copy(this),e),Math.round(In(qr.r*255,0,255))*65536+Math.round(In(qr.g*255,0,255))*256+Math.round(In(qr.b*255,0,255))}getHexString(e=mn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xn.workingColorSpace){Xn.workingToColorSpace(qr.copy(this),t);let n=qr.r,r=qr.g,i=qr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Xn.workingColorSpace){return Xn.workingToColorSpace(qr.copy(this),t),e.r=qr.r,e.g=qr.g,e.b=qr.b,e}getStyle(e=mn){Xn.workingToColorSpace(qr.copy(this),e);let t=qr.r,n=qr.g,r=qr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(Gr);let n=Rn(Wr.h,Gr.h,t),r=Rn(Wr.s,Gr.s,t),i=Rn(Wr.l,Gr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qr=new U;U.NAMES=Ur;var Jr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Yr=class extends zr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xr=new V,Zr=new V,Qr=new V,$r=new V,ei=new V,ti=new V,ni=new V,ri=new V,ii=new V,ai=new V,oi=new sr,si=new sr,ci=new sr,li=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Xr.subVectors(e,t),r.cross(Xr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Xr.subVectors(r,t),Zr.subVectors(n,t),Qr.subVectors(e,t);let a=Xr.dot(Xr),o=Xr.dot(Zr),s=Xr.dot(Qr),c=Zr.dot(Zr),l=Zr.dot(Qr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$r)!==null&&$r.x>=0&&$r.y>=0&&$r.x+$r.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,$r)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,$r.x),s.addScaledVector(a,$r.y),s.addScaledVector(o,$r.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oi.setScalar(0),si.setScalar(0),ci.setScalar(0),oi.fromBufferAttribute(e,t),si.fromBufferAttribute(e,n),ci.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oi,i.x),a.addScaledVector(si,i.y),a.addScaledVector(ci,i.z),a}static isFrontFacing(e,t,n,r){return Xr.subVectors(n,t),Zr.subVectors(e,t),Xr.cross(Zr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xr.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),Xr.cross(Zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ei.subVectors(r,n),ti.subVectors(i,n),ri.subVectors(e,n);let s=ei.dot(ri),c=ti.dot(ri);if(s<=0&&c<=0)return t.copy(n);ii.subVectors(e,r);let l=ei.dot(ii),u=ti.dot(ii);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ei,a);ai.subVectors(e,i);let f=ei.dot(ai),p=ti.dot(ai);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ni.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ni,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ei,a).addScaledVector(ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fi):fi.fromBufferAttribute(r,t),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pi.copy(e.boundingBox)),pi.applyMatrix4(e.matrixWorld),this.union(pi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bi),xi.subVectors(this.max,bi),mi.subVectors(e.a,bi),hi.subVectors(e.b,bi),gi.subVectors(e.c,bi),_i.subVectors(hi,mi),vi.subVectors(gi,hi),yi.subVectors(mi,gi);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-yi.z,yi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,yi.z,0,-yi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-yi.y,yi.x,0];return!wi(t,mi,hi,gi,xi)||(t=[1,0,0,0,1,0,0,0,1],!wi(t,mi,hi,gi,xi))?!1:(Si.crossVectors(_i,vi),t=[Si.x,Si.y,Si.z],wi(t,mi,hi,gi,xi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new V,new V,new V,new V,new V,new V,new V,new V],fi=new V,pi=new ui,mi=new V,hi=new V,gi=new V,_i=new V,vi=new V,yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V;function wi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ci.fromArray(e,a);let o=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),s=t.dot(Ci),c=n.dot(Ci),l=r.dot(Ci);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ti=new V,Ei=new B,Di=0,Oi=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Di++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yn,this.updateRanges=[],this.gpuType=ot,this.version=0,this._normalizationScale=e===void 0?void 0:Bn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix3(e),this.setXY(t,Ei.x,Ei.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyMatrix3(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyMatrix4(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyNormalMatrix(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.transformDirection(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Vn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Hn(e,this.array):Math.round(e*t)}},ki=class extends Oi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ai=class extends Oi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ji=class extends Oi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mi=new ui,Ni=new V,Pi=new V,Fi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Mi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ni.subVectors(e,this.center);let t=Ni.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ni,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ni.copy(e.center).add(Pi)),this.expandByPoint(Ni.copy(e.center).sub(Pi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=0,Li=new fr,Ri=new zr,zi=new V,Bi=new ui,Vi=new ui,Hi=new V,Ui=class e extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ii++}),this.uuid=Fn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(xn(e)?Ai:ki)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,n){return Li.makeTranslation(e,t,n),this.applyMatrix4(Li),this}scale(e,t,n){return Li.makeScale(e,t,n),this.applyMatrix4(Li),this}lookAt(e){return Ri.lookAt(e),Ri.updateMatrix(),this.applyMatrix4(Ri.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ji(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Bi.setFromBufferAttribute(n),this.morphTargetsRelative?(Hi.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(Hi),Hi.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(Hi)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Bi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Vi.setFromBufferAttribute(n),this.morphTargetsRelative?(Hi.addVectors(Bi.min,Vi.min),Bi.expandByPoint(Hi),Hi.addVectors(Bi.max,Vi.max),Bi.expandByPoint(Hi)):(Bi.expandByPoint(Vi.min),Bi.expandByPoint(Vi.max))}Bi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Hi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Hi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Hi.fromBufferAttribute(a,t),o&&(zi.fromBufferAttribute(e,t),Hi.add(zi)),r=Math.max(r,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Oi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Oi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hi.fromBufferAttribute(e,t),Hi.normalize(),e.setXYZ(t,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Oi(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Wi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yn,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Fn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ki=new V,qi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Bn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyMatrix4(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyNormalMatrix(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.transformDirection(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){En(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Oi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){En(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Vn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Hn(e,this.data.array):Math.round(e*t)}},Ji=new V,Yi=new V,Xi=new H,Zi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ji.subVectors(n,t).cross(Yi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ji),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xi.getNormalMatrix(e),r=this.coplanarPoint(Ji).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qi=0,$i=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qi++}),this.uuid=Fn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vn,this.stencilZFail=vn,this.stencilZPass=vn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Zi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ea=class extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ta,na=new V,ra=new V,ia=new V,aa=new B,oa=new B,sa=new fr,ca=new V,la=new V,ua=new V,da=new B,fa=new B,pa=new B,ma=class extends zr{constructor(e=new ea){if(super(),this.isSprite=!0,this.type=`Sprite`,ta===void 0){ta=new Ui;let e=new Wi(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute(`position`,new qi(e,3,0,!1)),ta.setAttribute(`uv`,new qi(e,2,3,!1))}this.geometry=ta,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ra.setFromMatrixScale(this.matrixWorld),sa.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ra.multiplyScalar(-ia.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ha(ca.set(-.5,-.5,0),ia,a,ra,r,i),ha(la.set(.5,-.5,0),ia,a,ra,r,i),ha(ua.set(.5,.5,0),ia,a,ra,r,i),da.set(0,0),fa.set(1,0),pa.set(1,1);let o=e.ray.intersectTriangle(ca,la,ua,!1,na);if(o===null&&(ha(la.set(-.5,.5,0),ia,a,ra,r,i),fa.set(0,1),o=e.ray.intersectTriangle(ca,ua,la,!1,na),o===null))return;let s=e.ray.origin.distanceTo(na);s<e.near||s>e.far||t.push({distance:s,point:na.clone(),uv:li.getInterpolation(na,ca,la,ua,da,fa,pa,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ha(e,t,n,r,i,a){aa.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?oa.copy(aa):(oa.x=a*aa.x-i*aa.y,oa.y=i*aa.x+a*aa.y),e.copy(t),e.x+=oa.x,e.y+=oa.y,e.applyMatrix4(sa)}var ga=new V,_a=new V,va=new V,ya=new V,ba=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ga.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,t),ga.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_a.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(_a);let i=e.distanceTo(t)*.5,a=-this.direction.dot(va),o=ya.dot(this.direction),s=-ya.dot(va),c=ya.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_a).addScaledVector(va,d),f}intersectSphere(e,t){if(e.radius<0)return null;ga.subVectors(e.center,this.origin);let n=ga.dot(this.direction),r=ga.dot(ga)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},W=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xa=new fr,Sa=new ba,Ca=new Fi,wa=new V,Ta=new V,Ea=new V,Da=new V,Oa=new V,ka=new V,Aa=new V,ja=new V,G=class extends zr{constructor(e=new Ui,t=new W){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ka.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Oa.fromBufferAttribute(s,e),a?ka.addScaledVector(Oa,r):ka.addScaledVector(Oa.sub(t),r))}t.add(ka)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Sa.copy(e.ray).recast(e.near),Ca.containsPoint(Sa.origin)===!1&&(Sa.intersectSphere(Ca,wa)===null||Sa.origin.distanceToSquared(wa)>(e.far-e.near)**2)||(xa.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(xa),(n.boundingBox===null||Sa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Sa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Na(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Na(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Na(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Na(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ma(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ja.copy(s),ja.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ja);return l<n.near||l>n.far?null:{distance:l,point:ja.clone(),object:e}}function Na(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ta),e.getVertexPosition(c,Ea),e.getVertexPosition(l,Da);let u=Ma(e,t,n,r,Ta,Ea,Da,Aa);if(u){let e=new V;li.getBarycoord(Aa,Ta,Ea,Da,e),i&&(u.uv=li.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=li.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=li.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};li.getNormal(Ta,Ea,Da,t.normal),u.face=t,u.barycoord=e}return u}var Pa=class extends or{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Je,l=Je,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fa=new Fi,Ia=new B(.5,.5),La=new V,Ra=class{constructor(e=new Zi,t=new Zi,n=new Zi,r=new Zi,i=new Zi,a=new Zi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fa)}intersectsSprite(e){return Fa.center.set(0,0,0),Fa.radius=.7071067811865476+Ia.distanceTo(e.center),Fa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(La.x=r.normal.x>0?e.max.x:e.min.x,La.y=r.normal.y>0?e.max.y:e.min.y,La.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},za=new fr,Ba=class e{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];za.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ra),n[e].setFromProjectionMatrix(za,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ra),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Va=class extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ha=new V,Ua=new V,Wa=new fr,Ga=new ba,Ka=new Fi,qa=new V,Ja=new V,Ya=class extends zr{constructor(e=new Ui,t=new Va){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ha.fromBufferAttribute(t,e-1),Ua.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ha.distanceTo(Ua);e.setAttribute(`lineDistance`,new ji(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),Ka.radius+=i,e.ray.intersectsSphere(Ka)===!1)return;Wa.copy(r).invert(),Ga.copy(e.ray).applyMatrix4(Wa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Xa(this,e,Ga,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Xa(this,e,Ga,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Xa(this,e,Ga,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Xa(this,e,Ga,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Xa(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ha.fromBufferAttribute(s,i),Ua.fromBufferAttribute(s,a),n.distanceSqToSegment(Ha,Ua,qa,Ja)>r)return;qa.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(qa);if(!(c<t.near||c>t.far))return{distance:c,point:Ja.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Za=new V,Qa=new V,$a=class extends Ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Za.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Za.distanceTo(Qa);e.setAttribute(`lineDistance`,new ji(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},eo=class extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},to=new fr,no=new ba,ro=new Fi,io=new V,ao=class extends zr{constructor(e=new Ui,t=new eo){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ro.radius+=i,e.ray.intersectsSphere(ro)===!1)return;to.copy(r).invert(),no.copy(e.ray).applyMatrix4(to);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);io.fromBufferAttribute(l,n),oo(io,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)io.fromBufferAttribute(l,a),oo(io,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function oo(e,t,n,r,i,a,o){let s=no.distanceSqToPoint(e);if(s<n){let n=new V;no.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var so=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends or{constructor(e,t,n=at,r,i,a,o=Je,s=Je,c,l=gt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uo=class extends lo{constructor(e,t=at,n=301,r,i,a=Je,o=Je,s,c=gt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fo=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},K=class e extends Ui{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ji(c,3)),this.setAttribute(`normal`,new ji(l,3)),this.setAttribute(`uv`,new ji(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},po=class e extends Ui{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ji(a,3)),this.setAttribute(`normal`,new ji(o,3)),this.setAttribute(`uv`,new ji(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mo=class e extends Ui{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ji(u,3)),this.setAttribute(`normal`,new ji(d,3)),this.setAttribute(`uv`,new ji(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ho=class e extends mo{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class e extends Ui{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new ji(i,3)),this.setAttribute(`normal`,new ji(i.slice(),3)),this.setAttribute(`uv`,new ji(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_o=new V,vo=new V,yo=new V,bo=new li,xo=class extends Ui{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(Nn*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=bo;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),bo.getNormal(yo),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=bo[c[e]],o=bo[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(yo.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:yo.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;_o.fromBufferAttribute(a,t),vo.fromBufferAttribute(a,n),d.push(_o.x,_o.y,_o.z),d.push(vo.x,vo.y,vo.z)}this.setAttribute(`position`,new ji(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},So=class e extends go{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Co=class e extends go{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wo=class e extends Ui{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ji(p,3)),this.setAttribute(`normal`,new ji(m,3)),this.setAttribute(`uv`,new ji(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},To=class e extends Ui{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ji(s,3)),this.setAttribute(`normal`,new ji(c,3)),this.setAttribute(`uv`,new ji(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Eo=class e extends Ui{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ji(p,3)),this.setAttribute(`normal`,new ji(m,3)),this.setAttribute(`uv`,new ji(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Do=class e extends Ui{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ji(c,3)),this.setAttribute(`normal`,new ji(l,3)),this.setAttribute(`uv`,new ji(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Oo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ao(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ao(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ko(e){let t={};for(let n=0;n<e.length;n++){let r=Oo(e[n]);for(let e in r)t[e]=r[e]}return t}function Ao(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function jo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Mo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xn.workingColorSpace}var No={clone:Oo,merge:ko},Po=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Io=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Po,this.fragmentShader=Fo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oo(e.uniforms),this.uniformsGroups=jo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lo=class extends Io{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},q=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ro=class extends q{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return In(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},zo=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ho(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Uo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Wo=class extends Uo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:un,endingEnd:un}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dn:i=e,o=2*t-n;break;case fn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dn:a=e,s=2*n-t;break;case fn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Go=class extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ko=class extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qo=class extends Uo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Xo(n,t,g,y,r);i[p]=Jo(x,o,_,b,m)}return i}};function Jo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Yo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Xo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Jo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Yo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Zo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ho(e.settings)&&(n.settings={inTangents:Vo(e.settings.inTangents,Array),outTangents:Vo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case on:t=this.InterpolantFactoryMethodDiscrete;break;case sn:t=this.InterpolantFactoryMethodLinear;break;case cn:t=this.InterpolantFactoryMethodSmooth;break;case ln:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return on;case this.InterpolantFactoryMethodLinear:return sn;case this.InterpolantFactoryMethodSmooth:return cn;case this.InterpolantFactoryMethodBezier:return ln}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ho(this.settings)&&(Qo(this.settings.inTangents,e),Qo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ho(this.settings)&&($o(this.settings.inTangents,e),$o(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Sn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ho(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Qo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function $o(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Zo.prototype.ValueTypeName=``,Zo.prototype.TimeBufferType=Float32Array,Zo.prototype.ValueBufferType=Float32Array,Zo.prototype.DefaultInterpolation=sn;var es=class extends Zo{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName=`bool`,es.prototype.ValueBufferType=Array,es.prototype.DefaultInterpolation=on,es.prototype.InterpolantFactoryMethodLinear=void 0,es.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Zo{constructor(e,t,n,r){super(e,t,n,r)}};ts.prototype.ValueTypeName=`color`;var ns=class extends Zo{constructor(e,t,n,r){super(e,t,n,r)}};ns.prototype.ValueTypeName=`number`;var rs=class extends Uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Un.slerpFlat(i,0,a,c-o,a,c,s);return i}},is=class extends Zo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rs(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName=`quaternion`,is.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Zo{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName=`string`,as.prototype.ValueBufferType=Array,as.prototype.DefaultInterpolation=on,as.prototype.InterpolantFactoryMethodLinear=void 0,as.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Zo{constructor(e,t,n,r){super(e,t,n,r)}};os.prototype.ValueTypeName=`vector`;var ss=class extends zr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cs=class extends ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(zr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ls=new fr,us=new V,ds=new V,fs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=et,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;us.setFromMatrixPosition(e.matrixWorld),t.position.copy(us),ds.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ds),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ls.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ls,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ls)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ps=new V,ms=new Un,hs=new V,gs=class extends zr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ps,ms,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ps,ms,hs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ps,ms,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ps,ms,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new V,vs=new B,ys=new B,bs=class extends gs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pn*2*Math.atan(Math.tan(Nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,vs,ys),t.subVectors(ys,vs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xs=class extends fs{constructor(){super(new bs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Pn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ss=class extends ss{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(zr.DEFAULT_UP),this.updateMatrix(),this.target=new zr,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new xs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cs=class extends fs{constructor(){super(new bs(90,1,.5,500)),this.isPointLightShadow=!0}},ws=class extends ss{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends gs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Es=class extends fs{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(zr.DEFAULT_UP),this.updateMatrix(),this.target=new zr,this.shadow=new Es}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Os=class extends ss{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},ks=-90,As=1,js=class extends zr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bs(ks,As,e,t);r.layers=this.layers,this.add(r);let i=new bs(ks,As,e,t);i.layers=this.layers,this.add(i);let a=new bs(ks,As,e,t);a.layers=this.layers,this.add(a);let o=new bs(ks,As,e,t);o.layers=this.layers,this.add(o);let s=new bs(ks,As,e,t);s.layers=this.layers,this.add(s);let c=new bs(ks,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ms=class extends bs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ns=`\\[\\]\\.:\\/`,Ps=RegExp(`[\\[\\]\\.:\\/]`,`g`),Fs=`[^\\[\\]\\.:\\/]`,Is=`[^`+Ns.replace(`\\.`,``)+`]`,Ls=`((?:WC+[\\/:])*)`.replace(`WC`,Fs),Rs=`(WCOD+)?`.replace(`WCOD`,Is),zs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Fs),Bs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Fs),Vs=RegExp(`^`+Ls+Rs+zs+Bs+`$`),Hs=[`material`,`materials`,`bones`,`map`],Us=class{constructor(e,t,n){let r=n||Ws.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ws=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ps,``)}static parseTrackName(e){let t=Vs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Hs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;z(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ws.Composite=Us,Ws.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ws.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ws.prototype.GetterByBindingType=[Ws.prototype._getValue_direct,Ws.prototype._getValue_array,Ws.prototype._getValue_arrayElement,Ws.prototype._getValue_toArray],Ws.prototype.SetterByBindingTypeAndVersioning=[[Ws.prototype._setValue_direct,Ws.prototype._setValue_direct_setNeedsUpdate,Ws.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_array,Ws.prototype._setValue_array_setNeedsUpdate,Ws.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_arrayElement,Ws.prototype._setValue_arrayElement_setNeedsUpdate,Ws.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_fromArray,Ws.prototype._setValue_fromArray_setNeedsUpdate,Ws.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Gs(e,t,n,r){let i=Ks(r);switch(n){case pt:return e*t;case vt:return e*t/i.components*i.byteLength;case yt:return e*t/i.components*i.byteLength;case bt:return e*t*2/i.components*i.byteLength;case xt:return e*t*2/i.components*i.byteLength;case mt:return e*t*3/i.components*i.byteLength;case ht:return e*t*4/i.components*i.byteLength;case St:return e*t*4/i.components*i.byteLength;case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ot:case At:return Math.max(e,16)*Math.max(t,8)/4;case Dt:case kt:return Math.max(e,8)*Math.max(t,8)/2;case jt:case Mt:case Pt:case Ft:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Nt:case It:case Lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Bt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ht:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ut:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Wt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Gt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Kt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case qt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Jt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Xt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Zt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Qt:case $t:case en:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tn:case nn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rn:case an:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ks(e){switch(e){case et:case tt:return{byteLength:1,components:1};case rt:case nt:case st:return{byteLength:2,components:1};case ct:case lt:return{byteLength:2,components:4};case at:case it:case ot:return{byteLength:4,components:1};case dt:case ft:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function qs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Js(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Ys={basic:{uniforms:ko([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:ko([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:ko([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:ko([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:ko([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new U(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:ko([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:ko([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:ko([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:ko([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:ko([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:ko([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:ko([Y.common,Y.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:ko([Y.lights,Y.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Ys.physical={uniforms:ko([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Xs={r:0,b:0,g:0},Zs=new fr,Qs=new H;Qs.set(-1,0,0,0,1,0,0,0,1);function $s(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new K(1,1,1),new Io({name:`BackgroundCubeMaterial`,uniforms:Oo(Ys.backgroundCube.uniforms),vertexShader:Ys.backgroundCube.vertexShader,fragmentShader:Ys.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qs),l.material.toneMapped=Xn.getTransfer(i.colorSpace)!==_n,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new wo(2,2),new Io({name:`BackgroundMaterial`,uniforms:Oo(Ys.background.uniforms),vertexShader:Ys.background.vertexShader,fragmentShader:Ys.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Xn.getTransfer(i.colorSpace)!==_n,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Xs,Mo(e)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ec(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function nc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Zi,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ic=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new so(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new K(5,5,5),i=new Io({name:`CubemapFromEquirect`,uniforms:Oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ze),new js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ac=256,oc=3,sc=20,cc=256,lc=16,uc=3,dc=new V,fc=new U,pc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new js(1,10,null),this._boxMesh=new G(new K(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fc));let h=new js(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ac,zn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ac:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mc(e,!1,!1),n=Math.log2(e)-oc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gc(),this._integrationMaterial=_c());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-uc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function mc(e,t,n){return new ic(e,{minFilter:$e,generateMipmaps:t,type:st,colorSpace:hn,depthBuffer:n})}function hc(e,t,n){return new Io({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gc(){return hc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _c(){return hc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vc(){return hc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yc(){return hc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bc(){return hc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new ic(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new pc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new pc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Sc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&On(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ai:ki)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function wc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Tc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ec(e,t,n){let r=new WeakMap,i=new sr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ur(h,p,m,u);g.type=ot,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Dc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Oc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function kc(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ui;u.setAttribute(`position`,new ji([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ji([0,2,0,0,2,0],2));let d=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new Ts(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new lr(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new lo(t,n),a===!0&&(l.format=_t,l.type=ut)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Oc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ac=new or,jc=new lo(1,1),Mc=new uo(1),Nc=new ur,Pc=new dr,Fc=new so,Ic=[],Lc=[],Rc=new Float32Array(16),zc=new Float32Array(9),Bc=new Float32Array(4);function Vc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ic[i];if(a===void 0&&(a=new Float32Array(i),Ic[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Uc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wc(e,t){let n=Lc[t];n===void 0&&(n=new Int32Array(t),Lc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2fv(this.addr,t),Uc(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hc(n,t))return;e.uniform3fv(this.addr,t),Uc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4fv(this.addr,t),Uc(n,t)}}function Yc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;Bc.set(r),e.uniformMatrix2fv(this.addr,!1,Bc),Uc(n,r)}}function Xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;zc.set(r),e.uniformMatrix3fv(this.addr,!1,zc),Uc(n,r)}}function Zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;Rc.set(r),e.uniformMatrix4fv(this.addr,!1,Rc),Uc(n,r)}}function Qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2iv(this.addr,t),Uc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hc(n,t))return;e.uniform3iv(this.addr,t),Uc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4iv(this.addr,t),Uc(n,t)}}function nl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2uiv(this.addr,t),Uc(n,t)}}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hc(n,t))return;e.uniform3uiv(this.addr,t),Uc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4uiv(this.addr,t),Uc(n,t)}}function ol(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ol(jc):Ac,n.setTexture2D(t||a,i)}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pc,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ol(Mc):Fc,n.setTextureCube(t||a,i)}function ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nc,i)}function dl(e){switch(e){case 5126:return Gc;case 35664:return Kc;case 35665:return qc;case 35666:return Jc;case 35674:return Yc;case 35675:return Xc;case 35676:return Zc;case 5124:case 35670:return Qc;case 35667:case 35671:return $c;case 35668:case 35672:return el;case 35669:case 35673:return tl;case 5125:return nl;case 36294:return rl;case 36295:return il;case 36296:return al;case 35678:case 36198:case 36298:case 36306:case 35682:return sl;case 35679:case 36299:case 36307:return cl;case 35680:case 36300:case 36308:case 36293:return ll;case 36289:case 36303:case 36311:case 36292:return ul}}function fl(e,t){e.uniform1fv(this.addr,t)}function pl(e,t){let n=Vc(t,this.size,2);e.uniform2fv(this.addr,n)}function ml(e,t){let n=Vc(t,this.size,3);e.uniform3fv(this.addr,n)}function hl(e,t){let n=Vc(t,this.size,4);e.uniform4fv(this.addr,n)}function gl(e,t){let n=Vc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _l(e,t){let n=Vc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vl(e,t){let n=Vc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yl(e,t){e.uniform1iv(this.addr,t)}function bl(e,t){e.uniform2iv(this.addr,t)}function xl(e,t){e.uniform3iv(this.addr,t)}function Sl(e,t){e.uniform4iv(this.addr,t)}function Cl(e,t){e.uniform1uiv(this.addr,t)}function wl(e,t){e.uniform2uiv(this.addr,t)}function Tl(e,t){e.uniform3uiv(this.addr,t)}function El(e,t){e.uniform4uiv(this.addr,t)}function Dl(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ol(jc):Ac;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ol(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pc,a[e])}function kl(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ol(Mc):Fc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Al(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nc,a[e])}function jl(e){switch(e){case 5126:return fl;case 35664:return pl;case 35665:return ml;case 35666:return hl;case 35674:return gl;case 35675:return _l;case 35676:return vl;case 5124:case 35670:return yl;case 35667:case 35671:return bl;case 35668:case 35672:return xl;case 35669:case 35673:return Sl;case 5125:return Cl;case 36294:return wl;case 36295:return Tl;case 36296:return El;case 35678:case 36198:case 36298:case 36306:case 35682:return Dl;case 35679:case 36299:case 36307:return Ol;case 35680:case 36300:case 36308:case 36293:return kl;case 36289:case 36303:case 36311:case 36292:return Al}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dl(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jl(t.type)}},Pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Il(e,t){e.seq.push(t),e.map[t.id]=t}function Ll(e,t,n){let r=e.name,i=r.length;for(Fl.lastIndex=0;;){let a=Fl.exec(r),o=Fl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Il(n,l===void 0?new Ml(s,e,t):new Nl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pl(s),Il(n,e)),n=e}}}var Rl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ll(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Bl=37297,Vl=0;function Hl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ul=new H;function Wl(e){Xn._getMatrix(Ul,Xn.workingColorSpace,e);let t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(Xn.getTransfer(e)){case gn:return[t,`LinearTransferOETF`];case _n:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hl(e.getShaderSource(t),r)}return i}function Kl(e,t){let n=Wl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ql={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Jl(e,t){let n=ql[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yl=new V;function Xl(){return Xn.getLuminanceCoefficients(Yl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yl.x.toFixed(4)}, ${Yl.y.toFixed(4)}, ${Yl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(eu).join(`
`)}function Ql(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $l(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function eu(e){return e!==``}function tu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ru=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(e){return e.replace(ru,au)}function au(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return iu(n)}var ou=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(e){return e.replace(ou,cu)}function cu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var uu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function du(e){return uu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fu={302:`ENVMAP_MODE_REFRACTION`};function pu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var mu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:mu[e.combine]||`ENVMAP_BLENDING_NONE`}function gu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=du(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=pu(n),d=hu(n),f=Zl(n),p=Ql(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(eu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(eu).join(`
`),g.length>0&&(g+=`
`)):(h=[lu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(eu).join(`
`),g=[lu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:Jl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,Kl(`linearToOutputTexel`,n.outputColorSpace),Xl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(eu).join(`
`)),o=iu(o),o=tu(o,n),o=nu(o,n),s=iu(s),s=tu(s,n),s=nu(s,n),o=su(o),s=su(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=zl(i,i.VERTEX_SHADER,v),x=zl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Gl(i,b,`vertex`),n=Gl(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Rl(i,m),w=$l(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Bl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _u=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=_u++,this.code=e,this.usedTimes=0}};function bu(e){return e===1030||e===37490||e===36285}function xu(e,t,n,r,i,a){let o=new Cr,s=new vu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ys[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,P=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,Oe=!!i.specularColorMap,I=!!i.specularIntensityMap,L=ye&&!!i.transmissionMap,ke=ye&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Ie.length-1:null,envMapSize:re?Ie[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&bu(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:F,specularColorMap:Oe,specularIntensityMap:I,transmission:ye,transmissionMap:L,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:I&&p(i.specularIntensityMap.channel),transmissionMapUv:L&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ys[t];n=No.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new gu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Su(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Cu),r.length>1&&r.sort(t||wu),i.length>1&&i.sort(t||wu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Eu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Tu,e.set(t,[i])):n>=r.length?(i=new Tu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Du(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Ou(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ku=0;function Au(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ju(e){let t=new Du,n=Ou(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new fr,o=new fr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Au);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ku++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Mu(e){let t=new ju(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Nu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Mu(e),t.set(n,[a])):r>=i.length?(a=new Mu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Iu=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Lu=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Ru=new fr,zu=new V,Bu=new V;function Vu(e,t,n){let r=new Ra,i=new B,a=new B,o=new sr,s=new zo,c=new Bo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Io({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Pu,fragmentShader:Fu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ui;m.setAttribute(`position`,new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new G(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new lr(i.x,i.y,{format:bt,type:st,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new lo(i.x,i.y,ot),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Je,d.map.depthTexture.magFilter=Je}else l.isPointLight?(d.map=new ic(i.x),d.map.depthTexture=new uo(i.x,at)):(d.map=new lr(i.x,i.y),d.map.depthTexture=new lo(i.x,i.y,at)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ze,d.map.depthTexture.magFilter=Ze):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Je,d.map.depthTexture.magFilter=Je);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),zu.setFromMatrixPosition(l.matrixWorld),e.position.copy(zu),Bu.copy(e.position),Bu.add(Iu[t]),e.up.copy(Lu[t]),e.lookAt(Bu),e.updateMatrixWorld(),n.makeTranslation(-zu.x,-zu.y,-zu.z),Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(i.x,i.y,{format:bt,type:st}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Hu(e,t){function n(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=An[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=ee>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new sr().fromArray(ie),se=new sr().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+M-1),ne!==t&&(e.activeTexture(t),ne=t)}function P(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+M-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:P,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:F,texSubImage3D:Oe,compressedTexSubImage2D:I,compressedTexSubImage3D:L,scissor:Fe,viewport:Ie,reset:ze}}function Uu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Cn(`canvas`)}function v(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gn:Xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),ee(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ee(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(){te=0}function re(){return te}function ie(e){te=e}function ae(){let e=te;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&I(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function le(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[Ge]:e.REPEAT,[Ke]:e.CLAMP_TO_EDGE,[qe]:e.MIRRORED_REPEAT},fe={[Je]:e.NEAREST,[Ye]:e.NEAREST_MIPMAP_NEAREST,[Xe]:e.NEAREST_MIPMAP_LINEAR,[Ze]:e.LINEAR,[Qe]:e.LINEAR_MIPMAP_NEAREST,[$e]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=oe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Xn.getPrimaries(Xn.workingColorSpace),r=o.colorSpace===``?null:Xn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=L(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===_t,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&_e(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Gs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Gs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ke(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ke(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Xn.getPrimaries(Xn.workingColorSpace),r=o.colorSpace===``?null:Xn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=L(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);me(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===_t,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ke(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,F(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=F(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)}function P(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=F(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)}function Te(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let Ee=[];function De(t){if(t.samples>0){if(Oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function F(e){return Math.min(i.maxSamples,e.samples)}function Oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function I(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function L(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=ne,this.getTextureUnits=re,this.setTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=we,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Oe,this.dispose=j}function Wu(e,t){function n(n,r=``){let i,a=Xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Gu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ku=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Io({vertexShader:Gu,fragmentShader:Ku,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new wo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends jn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new qu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new bs;T.viewport=new sr;let E=new bs;E.viewport=new sr;let D=[T,E],O=new Ms,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Hr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Hr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Hr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_t:gt,a=_.stencil?ut:at);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new lr(d.textureWidth,d.textureHeight,{format:ht,type:et,depthTexture:new lo(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new lr(f.framebufferWidth,f.framebufferHeight,{format:ht,type:et,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Pn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new bs,o.layers.enable(n),o.viewport=new sr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new fo,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new qs;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Yu=new fr,Xu=new H;Xu.set(-1,0,0,0,1,0,0,0,1);function Zu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Mo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Yu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Xu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Qu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var $u=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ed=null;function td(){return ed===null&&(ed=new Pa($u,16,16,bt,st),ed.name=`DFG_LUT`,ed.minFilter=Ze,ed.magFilter=Ze,ed.wrapS=Ke,ed.wrapT=Ke,ed.generateMipmaps=!1,ed.needsUpdate=!0),ed}var nd=class{constructor(e={}){let{canvas:t=wn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=et}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([St,xt,yt]),g=new Set([et,at,rt,ut,ct,lt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=mn;let j=0,M=0,N=null,ee=-1,te=null,ne=new sr,re=new sr,ie=null,ae=new U(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new sr(0,0,se,ce),pe=new sr(0,0,se,ce),me=!1,he=new Ra,ge=new Ba,_e=!1,ve=!1,ye=new fr,be=new V,xe=new sr,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return N===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,De,F,Oe,I,L,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Je,!1),t.addEventListener(`webglcontextrestored`,Ye,!1),t.addEventListener(`webglcontextcreationerror`,Xe,!1),P===null){let t=`webgl2`;if(P=Te(t,e),P===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ke()}catch(e){throw t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),z(`WebGLRenderer: `+e.message),e}function Ke(){Ee=new Sc(P),Ee.init(),Ue=new Wu(P,Ee),De=new nc(P,Ee,e,Ue),F=new Hu(P,Ee),De.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),Oe=new Tc(P),I=new Su,L=new Uu(P,Ee,F,I,De,Ue,Oe),ke=new xc(T),Ae=new Js(P),We=new ec(P,Ae),je=new Cc(P,Ae,Oe,We),Me=new Dc(P,je,Ae,We,Oe),Be=new Ec(P,De,L),Le=new rc(I),Ne=new xu(T,ke,Ee,De,We,Le),Pe=new Zu(T,I),Fe=new Eu,Ie=new Nu(Ee),ze=new $s(T,ke,F,Me,p,s),Re=new Vu(T,Me,De),Ge=new Qu(P,Oe,De,F),Ve=new tc(P,Ee,Oe),He=new wc(P,Ee,Oe),Oe.programs=Ne.programs,T.capabilities=De,T.extensions=Ee,T.properties=I,T.renderLists=Fe,T.shadowMap=Re,T.state=F,T.info=Oe}m!==1009&&(w=new kc(m,t.width,t.height,o,r,i));let qe=new Ju(T,P);this.xr=qe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){qe.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ze.getClearColor(),r=ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),ze.dispose(),Fe.dispose(),Ie.dispose(),L.dispose(),I.dispose(),ke.dispose(),Me.dispose(),je.dispose(),We.dispose(),Ge.dispose(),Ne.dispose(),qe.dispose(),qe.removeEventListener(`sessionstart`,dt),qe.removeEventListener(`sessionend`,ft),pt.stop()};function Je(e){e.preventDefault(),En(`WebGLRenderer: Context Lost.`),E=!0}function Ye(){En(`WebGLRenderer: Context Restored.`),E=!1;let e=Oe.autoReset,t=Re.enabled,n=Re.autoUpdate,r=Re.needsUpdate,i=Re.type;Ke(),Oe.autoReset=e,Re.enabled=t,Re.autoUpdate=n,Re.needsUpdate=r,Re.type=i}function Xe(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ze(e){let t=e.target;t.removeEventListener(`dispose`,Ze),Qe(t)}function Qe(e){tt(e),I.remove(e)}function tt(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ne.releaseProgram(e)}),e.isShaderMaterial&&Ne.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=je.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;We.setup(i,r,s,n,c);let h,g=Ve;if(c!==null&&(h=Ae.get(c),g=He,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ae.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function nt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Le.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ie.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Le.init(this.clippingPlanes,ve),_e===!0&&Le.setGlobalState(this.clippingPlanes,t),D!==null&&Re.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];nt(o,n,t,e),r.add(o)}else nt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let it=null;function ot(e){it&&it(e)}function dt(){pt.stop()}function ft(){pt.start()}let pt=new qs;pt.setAnimationLoop(ot),typeof self<`u`&&pt.setContext(self),this.setAnimationLoop=function(e){it=e,qe.setAnimationLoop(e),e===null?pt.stop():pt.start()},qe.addEventListener(`sessionstart`,dt),qe.addEventListener(`sessionend`,ft),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=qe.enabled===!0&&qe.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(t),t=qe.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ie.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,bn,t.reversedDepth),ve=this.localClippingEnabled,_e=Le.init(this.clippingPlanes,ve),b=Fe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,qe.enabled===!0&&qe.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&mt(e,t,-1/0,T.sortObjects)}mt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Ce=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Ce&&ze.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Le.beginShadows();let i=x.state.shadowsArray;if(Re.render(i,e,t),_e===!0&&Le.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];gt(n,r,e,a)}Ce&&ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ht(b,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),Ce&&ze.render(e),ht(b,e,t)}N!==null&&M===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),We.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&Le.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Me.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Me.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function ht(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Le.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&_t(i,t,n),a.length>0&&_t(a,t,n),o.length>0&&_t(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?st:et,minFilter:$e,samples:Math.max(4,De.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(16777215,.5),T.clear(),Ce&&ze.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Le.setGlobalState(T.clippingPlanes,r),_t(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function _t(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vt(o,t,n,s,l,c)}}function vt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ne.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ne.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ze),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Ne.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ne.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Le.uniform),Et(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Xn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===ee;Le.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Le.numPlanes||v.numIntersection!==Le.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?wt(r,t,i,s,h):Ct(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),De.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Be.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=td()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Ot(j,k),a&&r.fog===!0&&Pe.refreshFogUniforms(j,a),Pe.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Rl.upload(P,Tt(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rl.upload(P,Tt(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ge.update(n,w),Ge.bind(n,w)}}return w}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function At(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=De.textureFormatReadable(e.format),t.__typeReadable=De.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,Ue.convert(c),Ue.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,Ue.convert(l),Ue.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ue.convert(t.format),_=Ue.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,F.reset(),We.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xn._getUnpackColorSpace()}},rd=new Set([`tunnels`,`catacombs`,`tomb`]);function id(e){return rd.has(e.layout)?.75:1}var ad=[{id:`furnace`,name:`THE FURNACE`,subtitle:`FOUNDRY RING`,layout:`ring`,shape:`circle`,halfW:34,halfD:34,fog:2824722,fogDensity:.011,sky:1511447,ground:3877408,plate:2760216,grid:16747086,accent:16747086,accent2:16765066,hemi:10185290,sun:16766128,weather:`ash`,variant:0},{id:`deep-line`,name:`THE DEEP LINE`,subtitle:`SERVICE TUNNELS`,layout:`tunnels`,shape:`rect`,halfW:34,halfD:30,fog:528400,fogDensity:.072,sky:132614,ground:1778723,plate:2502958,grid:8578760,accent:6750160,accent2:13959154,hemi:2973527,sun:13238256,torch:!0,variant:0},{id:`neon-sprawl`,name:`NEON SPRAWL`,subtitle:`NEON STREETS`,layout:`city`,shape:`rect`,halfW:42,halfD:40,fog:1248548,fogDensity:.013,sky:526870,ground:1316127,plate:1842473,grid:7068927,accent:5499135,accent2:16734408,hemi:3820408,sun:13293823,variant:0},{id:`st-orpheus`,name:`ST. ORPHEUS`,subtitle:`ABANDONED HOSPITAL`,layout:`hospital`,shape:`rect`,halfW:40,halfD:34,fog:791826,fogDensity:.045,sky:330505,ground:2502955,plate:3359034,grid:13104598,accent:10023088,accent2:15794153,hemi:4548699,sun:14811120,variant:0},{id:`greyhollow`,name:`GREYHOLLOW`,subtitle:`OPEN-AIR VILLAGE`,layout:`village`,shape:`circle`,halfW:39,halfD:39,fog:1710624,fogDensity:.022,sky:724244,ground:2962212,plate:3883568,grid:14140810,accent:16762987,accent2:16773314,hemi:7304288,sun:16770236,variant:0},{id:`ossuary`,name:`OSSUARY LABYRINTH`,subtitle:`BONE VAULTS`,layout:`catacombs`,shape:`rect`,halfW:27,halfD:40,fog:1249036,fogDensity:.058,sky:328707,ground:2169621,plate:2827291,grid:14202746,accent:16759140,accent2:16771e3,hemi:5588015,sun:16767392,torch:!0,variant:0},{id:`verdant-fall`,name:`VERDANT FALL`,subtitle:`RAINFOREST CANOPY`,layout:`forest`,shape:`circle`,halfW:37,halfD:37,fog:727570,fogDensity:.052,sky:266250,ground:2503196,plate:3227687,grid:10354568,accent:8257436,accent2:14155728,hemi:4025165,sun:14221284,torch:!0,weather:`rain`,variant:0},{id:`magma-caldera`,name:`MAGMA CALDERA`,subtitle:`VOLCANIC RIFT`,layout:`volcano`,shape:`circle`,halfW:38,halfD:38,fog:2756617,fogDensity:.024,sky:1443589,ground:2759961,plate:3811360,grid:16738858,accent:16738858,accent2:16765286,hemi:8273448,sun:16763289,weather:`ash`,variant:0},{id:`other-side`,name:`THE OTHER SIDE`,subtitle:`PARALLEL ROOF`,layout:`mirror`,shape:`circle`,halfW:35,halfD:35,fog:725028,fogDensity:.014,sky:329751,ground:1580078,plate:2172475,grid:12175615,accent:9418495,accent2:16752360,hemi:4938905,sun:14805503,variant:0},{id:`nefer-tomb`,name:`TOMB OF NEFER`,subtitle:`EGYPTIAN TOMB`,layout:`tomb`,shape:`rect`,halfW:32,halfD:38,fog:2365196,fogDensity:.05,sky:525314,ground:4929056,plate:6047016,grid:16763228,accent:16763228,accent2:16773296,hemi:8872494,sun:16768926,torch:!0,variant:0},{id:`vault-ix`,name:`VAULT IX`,subtitle:`CRYO STORAGE`,layout:`ring`,shape:`circle`,halfW:34,halfD:34,fog:1057584,fogDensity:.012,sky:661796,ground:1914178,plate:1452598,grid:8382207,accent:8382207,accent2:14088959,hemi:5215152,sun:14744575,weather:`snow`,variant:1},{id:`brood`,name:`THE BROOD`,subtitle:`HIVE NURSERY`,layout:`ring`,shape:`circle`,halfW:34,halfD:34,fog:1715220,fogDensity:.013,sky:859147,ground:2505752,plate:1780755,grid:11599730,accent:10354524,accent2:15007664,hemi:7118402,sun:15269824,weather:`spores`,variant:2},{id:`null-deck`,name:`NULL DECK`,subtitle:`VOID OBSERVATORY`,layout:`ring`,shape:`circle`,halfW:34,halfD:34,fog:1643059,fogDensity:.01,sky:788758,ground:2563138,plate:1774638,grid:12094207,accent:12094207,accent2:15391999,hemi:7162782,sun:15391999,variant:3},{id:`hollow-pines`,name:`HOLLOW PINES`,subtitle:`ABANDONED WOODS`,layout:`forest`,shape:`circle`,halfW:36,halfD:36,fog:1121557,fogDensity:.036,sky:396296,ground:2108187,plate:2700578,grid:9222263,accent:11069574,accent2:14811079,hemi:4877144,sun:12838359,variant:1},{id:`rustyard`,name:`RUSTYARD REFINERY`,subtitle:`DEAD PIPELINES`,layout:`refinery`,shape:`rect`,halfW:40,halfD:35,fog:2365971,fogDensity:.019,sky:1117450,ground:2827292,plate:3484963,grid:16753234,accent:16751694,accent2:16768938,hemi:8413254,sun:16768441,weather:`ash`,variant:0},{id:`sunken-citadel`,name:`SUNKEN CITADEL`,subtitle:`THE DROWNED COURT`,layout:`citadel`,shape:`circle`,halfW:40,halfD:40,fog:2169360,fogDensity:.021,sky:788998,ground:3156509,plate:3814179,grid:15188842,accent:16765804,accent2:16773828,hemi:9072704,sun:16771514,variant:1},{id:`drowned-crypt`,name:`DROWNED CRYPT`,subtitle:`SUNKEN CHAMBERS`,layout:`catacombs`,shape:`rect`,halfW:29,halfD:39,fog:465437,fogDensity:.062,sky:133129,ground:1384996,plate:1715760,grid:6211520,accent:5890258,accent2:11993076,hemi:2839890,sun:13959161,torch:!0,variant:2},{id:`ember-vaults`,name:`EMBER VAULTS`,subtitle:`FUNERAL DEEP`,layout:`catacombs`,shape:`rect`,halfW:26,halfD:41,fog:2101258,fogDensity:.055,sky:459522,ground:2430737,plate:3153686,grid:16747335,accent:16747077,accent2:16766115,hemi:7224874,sun:16766894,torch:!0,variant:3},{id:`witchlight-fen`,name:`WITCHLIGHT FEN`,subtitle:`THE LANTERN BOG`,layout:`forest`,shape:`circle`,halfW:35,halfD:35,fog:1318929,fogDensity:.047,sky:462086,ground:2239258,plate:2897697,grid:12903290,accent:14086764,accent2:13215487,hemi:5663545,sun:15335375,weather:`spores`,variant:2},{id:`silent-reliquary`,name:`SILENT RELIQUARY`,subtitle:`SEALED SAINTS`,layout:`catacombs`,shape:`rect`,halfW:28,halfD:38,fog:1380639,fogDensity:.06,sky:262918,ground:2038310,plate:2695730,grid:13018623,accent:14068223,accent2:15918335,hemi:5325415,sun:15852799,torch:!0,variant:1}],od=Object.fromEntries(ad.map(e=>[e.id,e])),sd=[`furnace`,`deep-line`,`neon-sprawl`,`st-orpheus`,`greyhollow`,`ossuary`,`verdant-fall`,`magma-caldera`,`other-side`,`nefer-tomb`,`vault-ix`,`brood`,`null-deck`,`hollow-pines`,`rustyard`,`sunken-citadel`,`drowned-crypt`,`ember-vaults`,`witchlight-fen`,`silent-reliquary`];function cd(e){let t=sd[(Math.max(1,Math.floor(e))-1)%sd.length];return(t?od[t]:void 0)??ad[0]}var ld=[{id:`overclock`,name:`OVERCLOCK CORE`,desc:`Overclock every weapon in your loadout.`,detail:`+30% weapon damage for the rest of the run.`,glyph:`✦`,color:`#ffd15c`},{id:`aegis`,name:`GILDED AEGIS`,desc:`A shield that remembers being a sun.`,detail:`+50 maximum shield and an immediate full shield refill.`,glyph:`◈`,color:`#7ff5ff`},{id:`rapid`,name:`RAPID HEART`,desc:`The trigger is a formality.`,detail:`+20% fire rate for every weapon in the run.`,glyph:`ϟ`,color:`#a8ff6b`},{id:`midas`,name:`MIDAS VEIN`,desc:`Everything you touch learns to pay.`,detail:`+50% cores from pickups and drops for the rest of the run.`,glyph:`¤`,color:`#ffb347`},{id:`sanguine`,name:`SANGUINE CORE`,desc:`A second heartbeat with a longer memory.`,detail:`+3 health every time you kill a hostile.`,glyph:`♥`,color:`#ff6b9d`}],ud=Object.fromEntries(ld.map(e=>[e.id,e]));function dd(e){return{kind:`boon`,rarity:`Legendary`,name:e.name,subtitle:e.desc,detail:e.detail,glyph:e.glyph,color:e.color,boonId:e.id}}function fd(e){return{kind:`salvage`,rarity:`Legendary`,name:`GILDED CACHE`,subtitle:`Nothing new is listening.`,detail:`This relic has no boon left to offer. Claim ${e} bonus cores instead.`,glyph:`◈`,color:`#ffd15c`,cores:e}}function pd(e){let t=ld.filter(t=>!e.includes(t.id));return t.length>0?dd(t[Math.floor(Math.random()*t.length)]??t[0]):fd(240)}var md=class e extends G{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new U(8355711):new U(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new Zi,d=new V,f=new V,p=new V,m=new fr,h=new V(0,0,-1),g=new sr,_=new V,v=new V,y=new sr,b=new fr,x=new lr(a,o,{samples:l,type:st}),S=new Io({name:c.name===void 0?`unspecified`:c.name,uniforms:No.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};md.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function hd(e=64){let t=document.createElement(`canvas`);t.width=e,t.height=e;let n=t.getContext(`2d`);if(n){let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.35,`rgba(255,255,255,0.65)`),t.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=t,n.fillRect(0,0,e,e)}return new co(t)}function gd(e=24,t=!0){let n=document.createElement(`canvas`);n.width=512,n.height=512;let r=n.getContext(`2d`);if(r){r.fillStyle=`#000000`,r.fillRect(0,0,512,512),r.strokeStyle=`#ffffff`,r.lineWidth=2,r.globalAlpha=.25,r.strokeRect(1,1,510,510),r.globalAlpha=.9,r.lineWidth=1,t&&(r.beginPath(),r.moveTo(256,0),r.lineTo(256,512),r.moveTo(0,256),r.lineTo(512,256),r.stroke()),r.globalAlpha=.35;for(let t=0;t<e;t+=1){let n=t/e*512;r.beginPath(),r.moveTo(n,0),r.lineTo(n,512),r.moveTo(0,n),r.lineTo(512,n),r.stroke()}}let i=new co(n);return i.wrapS=Ge,i.wrapT=Ge,i.repeat.set(24,24),i.anisotropy=4,i}function _d(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`);if(t){t.fillStyle=`#0d0a08`,t.fillRect(0,0,512,512),t.strokeStyle=`#6a6152`,t.lineWidth=2,t.globalAlpha=.35;for(let e=0;e<8;e+=1){let n=e*64,r=e%2==0?0:32;t.beginPath(),t.moveTo(0,n),t.lineTo(512,n),t.stroke();for(let e=0;e<8;e+=1){let i=e*64+r;t.beginPath(),t.moveTo(i,n),t.lineTo(i,n+64),t.stroke()}}t.globalAlpha=.18;for(let e=0;e<130;e+=1){let e=i(0,512),n=i(0,512);t.fillStyle=`#d5b58b`,t.fillRect(e,n,i(1,3),i(1,3))}}let n=new co(e);return n.wrapS=Ge,n.wrapT=Ge,n.repeat.set(18,18),n.anisotropy=4,n}function vd(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);if(t){let e=t.createLinearGradient(0,0,256,256);e.addColorStop(0,`#ff3d05`),e.addColorStop(.4,`#ff8a1e`),e.addColorStop(.7,`#ffd25a`),e.addColorStop(1,`#ff4a08`),t.fillStyle=e,t.fillRect(0,0,256,256),t.globalAlpha=.38;for(let e=0;e<90;e+=1)t.fillStyle=Math.random()<.5?`#2a0d04`:`#fff0a0`,t.beginPath(),t.arc(i(0,256),i(0,256),i(1,7),0,Math.PI*2),t.fill();t.globalAlpha=.5,t.strokeStyle=`#2a0d04`,t.lineWidth=3;for(let e=0;e<7;e+=1)t.beginPath(),t.moveTo(i(0,256),0),t.bezierCurveTo(i(0,256),89.6,i(0,256),166.4,i(0,256),256),t.stroke()}let n=new co(e);return n.wrapS=Ge,n.wrapT=Ge,n.repeat.set(3,14),n}function yd(){let e=document.createElement(`canvas`);e.width=64,e.height=256;let t=e.getContext(`2d`);t&&(t.clearRect(0,0,64,256),t.fillStyle=`rgba(255,255,255,0.1)`,t.fillRect(0,0,64,256),t.fillStyle=`rgba(255,255,255,0.85)`,t.fillRect(6,0,2,256),t.fillRect(30,0,2,256),t.fillRect(54,0,2,256),t.fillStyle=`rgba(255,255,255,0.35)`,t.fillRect(0,0,64,3),t.fillRect(0,125,64,3));let n=new co(e);return n.wrapS=Ge,n.wrapT=Ge,n.repeat.set(28,1),n}var bd=class{group=new Br;obstacles=[];theme=ad[0];torch=!1;scene;animators=[];dust=null;dustVel=null;dustMaxY=11;disposables=[];torchLight=null;torchFill=null;torchTarget=null;torchDirection=new V;torchPosition=new V;sharedGlow=null;rain=null;rainVel=null;rainKind=void 0;rainHeight=18;rainLength=.5;rainHalfW=34;floorZones=[];hazards=[];safeZones=[];lavaMats=[];mirror=null;reachable=null;navCell=1;navMinX=0;navMinZ=0;navW=0;navH=0;constructor(e){this.scene=e,this.scene.add(this.group)}get radius(){return this.theme.shape===`circle`?this.theme.halfW:Math.max(this.theme.halfW,this.theme.halfD)}build(e){this.clear();let t=cd(e);this.theme=t,this.torch=!!t.torch,this.sharedGlow=this.track(hd(64)),this.scene.background=new U(t.sky);let n=this.scene.fog;n instanceof Jr?(n.color.setHex(t.fog),n.density=t.fogDensity):this.scene.fog=new Jr(t.fog,t.fogDensity),this.buildGround(t),this.buildBounds(t),this.buildLayout(t),this.buildBiomeSignature(t),this.buildSkyline(t),this.buildLights(t),this.buildDust(t),this.buildWeather(t),t.torch&&this.buildTorch(),this.buildReachability()}track(e){return this.disposables.push(e),e}inside(e,t,n=0){return this.theme.shape===`circle`?Math.hypot(e,t)<=this.theme.halfW-n:Math.abs(e)<=this.theme.halfW-n&&Math.abs(t)<=this.theme.halfD-n}groundSize(){return Math.max(190,this.theme.halfW*4,this.theme.halfD*4)}floorHeightAt(e,n,r=0){let i=0;for(let a of this.floorZones)if(!(Math.abs(e-a.x)>a.halfW||Math.abs(n-a.z)>a.halfD)){if(a.stair){let r=a.stair.axis===`x`?e:n,o=a.stair.high-a.stair.low,s=o===0?0:t((r-a.stair.low)/o,0,1);i=Math.max(i,a.top*s)}else r>=a.base&&(i=Math.max(i,a.top))}return i}floorBlockedAt(e,t,n){for(let r of this.floorZones)if(!r.stair&&!(Math.abs(e-r.x)>r.halfW||Math.abs(t-r.z)>r.halfD)&&n>=r.base-.05&&n<=r.top+.05)return!0;return!1}floorSegmentBlocked(e,t){let n=t.clone().sub(e),r=n.length();return r<1e-4?this.floorBlockedAt(t.x,t.z,t.y):this.floorRayDistance(e,n.normalize(),r)<r}floorRayDistance(e,t,n=1/0){let r=1/0,i=new ba(e.clone(),t.clone().normalize()),a=new V;for(let t of this.floorZones){if(t.stair)continue;let n=new ui(new V(t.x-t.halfW,t.base,t.z-t.halfD),new V(t.x+t.halfW,t.top+.05,t.z+t.halfD));if(i.intersectBox(n,a)){let t=a.distanceTo(e);t>.05&&t<r&&(r=t)}}return r<=n?r:1/0}floorRoute(e,t){let n=this.floorHeightAt(e.x,e.z,e.y),r=this.floorHeightAt(t.x,t.z,t.y),i=this.floorZones.filter(e=>e.stair);if(i.length===0||Math.abs(r-n)<.6)return null;let a=r>n,o=null,s=1/0;for(let t of i){let n=new V(t.x,0,0),r=Math.abs(e.x-t.x)<=t.halfW&&Math.abs(e.z-t.z)<=t.halfD;t.stair?.axis===`x`?(n.x=a?r?t.stair.high-1.4:t.stair.low-1.4:r?t.stair.low+1.4:t.stair.high+1.4,n.z=t.z):(n.z=a?r?t.stair.high-1.4:t.stair.low-1.4:r?t.stair.low+1.4:t.stair.high+1.4,n.x=t.x);let i=Math.hypot(n.x-e.x,n.z-e.z);i<s&&(s=i,o=n)}return o}hazardDamageAt(e){if(e.y>.8)return 0;for(let t of this.safeZones)if(Math.abs(e.x-t.x)<=t.halfW&&Math.abs(e.z-t.z)<=t.halfD)return 0;for(let t of this.hazards)if(Math.abs(e.x-t.x)<=t.halfW&&Math.abs(e.z-t.z)<=t.halfD)return t.dps;return 0}get currentHazards(){return this.hazards}buildGround(e){let t=e.layout===`catacombs`||e.layout===`citadel`||e.layout===`tomb`||e.layout===`hospital`||e.layout===`tunnels`,n=e.layout===`forest`||e.layout===`village`,r=t?_d():e.layout===`volcano`?gd(8,!1):gd(n?10:24,!n);this.track(r);let i=new q({color:e.ground,roughness:n?.98:.88,metalness:n?.02:.3,emissive:new U(e.grid),emissiveMap:r,emissiveIntensity:n?.12:t?.22:.75});this.track(i);let a=new G(this.track(new wo(this.groundSize(),this.groundSize(),1,1)),i);a.rotation.x=-Math.PI/2,a.position.y=-.05,this.group.add(a);let o=new q({color:e.plate,roughness:t?.9:.5,metalness:n?.03:.65,envMapIntensity:.4});this.track(o);let s=new W({color:e.accent,transparent:!0,opacity:.75});this.track(s);let c=new W({color:e.accent2,transparent:!0,opacity:.22});if(this.track(c),e.shape===`circle`){let t=new G(this.track(new po(e.halfW+1.5,72)),o);t.rotation.x=-Math.PI/2,t.position.y=0,this.group.add(t);let n=new G(this.track(new To(e.halfW-.8,e.halfW-.2,128)),s);if(n.rotation.x=-Math.PI/2,n.position.y=.02,this.group.add(n),e.layout===`ring`){let e=new G(this.track(new To(7.4,7.52,96)),c);e.rotation.x=-Math.PI/2,e.position.y=.021,this.group.add(e),this.animators.push({object:e,spin:.02,bob:0,baseY:.021})}}else{let t=new G(this.track(new wo(e.halfW*2,e.halfD*2)),o);t.rotation.x=-Math.PI/2,t.position.y=0,this.group.add(t);let n=new G(this.track(new K(e.halfW*2,.04,.22)),s);n.position.set(0,.02,-e.halfD),this.group.add(n);let r=n.clone();r.position.z=e.halfD,this.group.add(r);let i=new G(this.track(new K(.22,.04,e.halfD*2)),s);i.position.set(-e.halfW,.02,0),this.group.add(i);let a=i.clone();a.position.x=e.halfW,this.group.add(a)}e.layout===`city`&&this.buildStreetLines(e),e.layout===`catacombs`&&this.buildCryptFloor(e),e.layout===`forest`&&this.buildForestFloor(e),e.layout===`refinery`&&this.buildRefineryFloor(e),e.layout===`citadel`&&this.buildCitadelFloor(e)}buildStreetLines(e){let t=new W({color:e.accent,transparent:!0,opacity:.16,blending:2,depthWrite:!1});this.track(t);let n=new G(this.track(new K(e.halfW*2-3,.02,.16)),t);n.position.set(0,.03,0),this.group.add(n);let r=new G(this.track(new K(.16,.02,e.halfD*2-3)),t);r.position.set(0,.03,0),this.group.add(r);for(let n of[-.62,-.32,.32,.62]){let r=new G(this.track(new K(.08,.02,e.halfD*2-5)),t);r.position.set(e.halfW*n,.025,0),this.group.add(r)}for(let n of[-.66,.66]){let r=new G(this.track(new K(e.halfW*2-5,.02,.08)),t);r.position.set(0,.025,e.halfD*n),this.group.add(r)}}buildCryptFloor(e){let t=new q({color:2959650,roughness:.95,metalness:.02});this.track(t);let n=this.track(new K(2.5,.16,4.2));for(let r of[-1,1])for(let a=0;a<5;a+=1){let o=new G(n,t);o.position.set(r*(e.halfW*.64),.08,-25+a*12.5),o.rotation.y=i(-.07,.07),this.group.add(o)}let r=new W({color:e.accent,transparent:!0,opacity:.12,depthWrite:!1});this.track(r);for(let t=0;t<16;t+=1){let t=new G(this.track(new po(i(.4,1.6),16)),r);t.rotation.x=-Math.PI/2,t.position.set(i(-e.halfW+3,e.halfW-3),.035,i(-e.halfD+3,e.halfD-3)),this.group.add(t)}}buildForestFloor(e){let t=new W({color:e.grid,transparent:!0,opacity:.1,depthWrite:!1});this.track(t);let n=this.track(new po(1,14));for(let r=0;r<28;r+=1){let r=new G(n,t);r.rotation.x=-Math.PI/2,r.scale.setScalar(i(.7,3.8)),r.position.set(i(-e.halfW+3,e.halfW-3),.032,i(-e.halfD+3,e.halfD-3)),this.group.add(r)}}buildRefineryFloor(e){let t=new W({color:e.accent,transparent:!0,opacity:.2,depthWrite:!1});this.track(t);for(let n=0;n<8;n+=1){let r=new G(this.track(new K(e.halfW*1.5,.02,.12)),t);r.position.set(0,.03,-e.halfD*.7+n*(e.halfD*.2)),this.group.add(r)}let n=new q({color:3422266,roughness:.55,metalness:.75});this.track(n);let r=this.track(new K(7,.1,7));for(let[e,t]of[[-18,9],[17,-8]]){let i=new G(r,n);i.position.set(e,.05,t),this.group.add(i)}}buildCitadelFloor(t){let n=new q({color:4208165,roughness:.8,metalness:.15});this.track(n);let r=new G(this.track(new mo(8,8.6,.3,48,1,!1,0,e)),n);r.position.y=.15,this.group.add(r);let i=new W({color:t.accent2,transparent:!0,opacity:.35});this.track(i);let a=new G(this.track(new To(6.8,7.1,64)),i);a.rotation.x=-Math.PI/2,a.position.y=.32,this.group.add(a)}buildBounds(e){if(e.shape===`circle`){e.layout===`forest`?this.buildForestBoundary(e):e.layout===`citadel`?this.buildCitadelBoundary(e):e.layout===`village`?this.buildVillageBoundary(e):e.layout===`volcano`?this.buildCitadelBoundary(e):this.buildRingBoundary(e);return}let t=e.layout===`catacombs`||e.layout===`tomb`||e.layout===`tunnels`||e.layout===`hospital`,n=new q({color:e.layout===`city`?1514277:t?2696221:2830384,roughness:t?.96:.62,metalness:t?.03:.55,emissive:new U(e.accent),emissiveIntensity:t?.02:.06});this.track(n);let r=new W({color:e.accent,transparent:!0,opacity:t?.24:.55});this.track(r);let i=e.layout===`tunnels`?5.6:e.layout===`catacombs`?8:10,a=this.track(new K(1.4,i,e.halfD*2+2)),o=this.track(new K(e.halfW*2+2,i,1.4));for(let t of[-1,1]){let s=new G(a,n);s.position.set(t*(e.halfW+.7),i/2,0),this.group.add(s);let c=new G(o,n);c.position.set(0,i/2,t*(e.halfD+.7)),this.group.add(c);let l=new G(this.track(new K(.08,.12,e.halfD*2)),r);l.position.set(t*(e.halfW-.05),i*.6,0),this.group.add(l);let u=new G(this.track(new K(e.halfW*2,.12,.08)),r);u.position.set(0,i*.6,t*(e.halfD-.05)),this.group.add(u)}if(e.layout===`tunnels`){let t=new q({color:1054229,roughness:1,metalness:.04,side:2});this.track(t);let n=new G(this.track(new wo(e.halfW*2+2,e.halfD*2+2)),t);n.rotation.x=Math.PI/2,n.position.y=5.5,this.group.add(n)}else if(e.layout===`catacombs`){let t=new q({color:1578258,roughness:1,metalness:.02,side:2});this.track(t);let n=new G(this.track(new wo(e.halfW*2+2,e.halfD*2+2)),t);n.rotation.x=Math.PI/2,n.position.y=8.2,this.group.add(n);let r=new q({color:2892827,roughness:.9});this.track(r);let i=this.track(new K(e.halfW*2-2,.45,.7));for(let t=-e.halfD+5;t<e.halfD;t+=9){let e=new G(i,r);e.position.set(0,7.9,t),this.group.add(e);let n=new G(i,r);n.position.set(0,7.65,t+2.6),n.scale.y=.55,this.group.add(n)}let a=new W({color:e.accent,transparent:!0,opacity:.22});this.track(a);let o=this.track(new Do(6.5,.09,5,24,Math.PI));for(let e of[-27,-11,5,21]){let t=new G(o,a);t.position.set(0,4.7,e),this.group.add(t)}}else if(e.layout===`city`){let t=new q({color:1119259,roughness:.7,metalness:.4});this.track(t);let n=new G(this.track(new K(e.halfW*2,.35,1.8)),t);n.position.set(0,i,e.halfD-.9),this.group.add(n);let r=n.clone();r.position.z=-e.halfD+.9,this.group.add(r)}}buildRingBoundary(t){let n=new W({map:this.track(yd()),color:t.accent,transparent:!0,opacity:.34,side:2,blending:2,depthWrite:!1});this.track(n);let r=new G(this.track(new mo(t.halfW+1.5,t.halfW+1.5,6,72,1,!0)),n);r.position.y=3,this.group.add(r);for(let e of[.2,2.2,4.4]){let n=this.track(new Do(t.halfW+1.5,.045,6,96)),r=new W({color:t.accent,transparent:!0,opacity:e===.2?.9:.4});this.track(r);let i=new G(n,r);i.rotation.x=Math.PI/2,i.position.y=e,this.group.add(i)}let i=this.track(new K(.5,7,.5)),a=new q({color:2963783,metalness:.7,roughness:.42,emissive:new U(t.accent),emissiveIntensity:.2});this.track(a);let o=this.track(new Eo(.17,8,8)),s=new W({color:t.accent2});this.track(s);for(let n=0;n<12;n+=1){let r=n/12*e,c=Math.cos(r)*(t.halfW+1.5),l=Math.sin(r)*(t.halfW+1.5),u=new G(i,a);u.position.set(c,3.5,l),this.group.add(u);let d=new G(o,s);d.position.set(c,7.1,l),this.group.add(d)}}buildForestBoundary(t){let n=new q({color:2104084,roughness:1,metalness:.02}),r=new q({color:1516053,roughness:1,metalness:0,emissive:new U(t.accent),emissiveIntensity:.015});this.track(n),this.track(r);let a=this.track(new mo(.3,.48,7,6)),o=this.track(new ho(2.4,6.5,7));for(let s=0;s<58;s+=1){let c=s/58*e+i(-.025,.025),l=t.halfW+i(.3,4.5),u=i(.75,1.6),d=new G(a,n);d.position.set(Math.cos(c)*l,3.2*u,Math.sin(c)*l),d.scale.set(u,u,u),this.group.add(d);let f=new G(o,r);f.position.set(d.position.x,7.1*u,d.position.z),f.scale.set(u,u,u),f.rotation.y=i(0,e),this.group.add(f)}let s=new W({color:t.accent2,transparent:!0,opacity:.035,side:2,depthWrite:!1});this.track(s);let c=new G(this.track(new mo(t.halfW+8,t.halfW+8,12,48,1,!0)),s);c.position.y=5,this.group.add(c)}buildCitadelBoundary(t){let n=new q({color:3814182,roughness:.95,metalness:.03,emissive:new U(t.accent),emissiveIntensity:.035});this.track(n);let r=this.track(new K(3.2,6,2.2)),a=this.track(new K(3.6,.45,2.5));for(let o=0;o<28;o+=1){if(o%7==3)continue;let s=o/28*e,c=Math.cos(s)*(t.halfW+1.3),l=Math.sin(s)*(t.halfW+1.3),u=i(2.5,6.2),d=new G(r,n);d.position.set(c,u/2,l),d.scale.y=u/6,d.rotation.y=-s,this.group.add(d);let f=new G(a,n);f.position.set(c,u,l),f.rotation.y=-s,this.group.add(f)}}buildLayout(e){switch(e.layout){case`ring`:this.buildArenaCover(e);break;case`city`:this.buildCity(e);break;case`catacombs`:this.buildCatacombs(e);break;case`forest`:this.buildForest(e);break;case`refinery`:this.buildRefinery(e);break;case`citadel`:this.buildCitadel(e);break;case`tunnels`:this.buildTunnels(e);break;case`hospital`:this.buildHospital(e);break;case`village`:this.buildVillage(e);break;case`volcano`:this.buildVolcano(e);break;case`mirror`:this.buildArenaCover(e),this.buildMirrorCeiling(e);break;case`tomb`:this.buildTomb(e)}}buildBiomeSignature(e){switch(e.id){case`vault-ix`:{let e=new q({color:10217983,emissive:new U(8382207),emissiveIntensity:1.1,roughness:.2,metalness:.4});this.track(e);let t=this.track(new mo(1.15,1.4,3.6,8));for(let[n,r]of[[-19,-14],[19,14],[-18,18],[22,-17],[0,-25]]){if(this.pointBlocked(n,r,2))continue;let i=new G(t,e);i.position.set(n,1.8,r),this.group.add(i),this.obstacles.push({x:n,z:r,halfW:1.25,halfD:1.25,height:3.6,mesh:i});let a=new ws(10217983,14,12,2);a.position.set(n,3.5,r),this.group.add(a)}break}case`brood`:{let e=new q({color:7313970,emissive:new U(10354524),emissiveIntensity:.32,roughness:.68});this.track(e);let t=this.track(new Eo(1,12,8));for(let[n,r,i]of[[-20,-15,1.5],[21,-12,1.1],[-17,19,1.3],[18,20,1.7],[0,-27,2]]){if(this.pointBlocked(n,r,2.4))continue;let a=new G(t,e);a.position.set(n,i*.7,r),a.scale.set(i,i*1.25,i),this.group.add(a),this.obstacles.push({x:n,z:r,halfW:i*.9,halfD:i*.9,height:i*1.25,mesh:a})}break}case`null-deck`:{let t=new W({color:e.accent2,transparent:!0,opacity:.42});this.track(t);let n=this.track(new Do(4.2,.09,6,48));for(let[e,r,i]of[[-20,-16,.5],[21,15,1.2],[-18,20,2.1],[17,-22,2.8]]){let a=new G(n,t);a.position.set(e,5.5+Math.sin(i)*1.2,r),a.rotation.set(i,i*.7,i*.4),this.group.add(a),this.animators.push({object:a,spin:.05+i*.01,bob:.16,baseY:a.position.y})}break}case`hollow-pines`:{let e=new q({color:1383190,roughness:.98});this.track(e);let t=this.track(new mo(.22,.55,9,6)),n=this.track(new ho(2.2,3.2,5));for(let[r,a]of[[-18,-17],[19,-19],[-22,16],[21,21],[-8,27],[9,-28]]){if(this.pointBlocked(r,a,1.4))continue;let o=new G(t,e);o.position.set(r,4.5,a),this.group.add(o);let s=new G(n,e);s.position.set(r,8.2,a),s.rotation.z=i(-.25,.25),this.group.add(s),this.obstacles.push({x:r,z:a,halfW:.55,halfD:.55,height:9,mesh:o})}break}case`witchlight-fen`:{let e=new q({color:2894620,roughness:.95});this.track(e);let t=this.track(new mo(.09,.16,3.2,5)),n=new W({color:14086764});this.track(n);let r=this.track(new Eo(.34,10,8));for(let[i,a]of[[-17,-12],[18,9],[-20,19],[16,22],[0,28],[-4,-25]]){if(this.pointBlocked(i,a,1.2))continue;let o=new G(t,e);o.position.set(i,1.6,a),this.group.add(o);let s=new G(r,n);s.position.set(i,3.4,a),this.group.add(s);let c=new ws(14086764,10,13,2);c.position.set(i,3.4,a),this.group.add(c)}break}case`drowned-crypt`:{let e=new W({color:2985612,transparent:!0,opacity:.2,depthWrite:!1});this.track(e);let t=this.track(new po(5.5,20));for(let[n,r,i]of[[-18,-12,1],[19,8,.8],[-20,22,1.3],[17,-22,.9]]){let a=new G(t,e);a.rotation.x=-Math.PI/2,a.position.set(n,.045,r),a.scale.setScalar(i),this.group.add(a)}break}case`ember-vaults`:{let e=new W({color:16747077});this.track(e);let t=this.track(new ho(.65,1.5,6));for(let[n,r]of[[-17,-14],[18,13],[-20,17],[16,-20]]){if(this.pointBlocked(n,r,1.3))continue;let i=new G(t,e);i.position.set(n,.8,r),this.group.add(i),this.obstacles.push({x:n,z:r,halfW:.7,halfD:.7,height:1.5,mesh:i});let a=new ws(16747077,12,10,2);a.position.set(n,1.8,r),this.group.add(a)}break}case`silent-reliquary`:{let e=new W({color:15918335});this.track(e);let t=this.track(new mo(.1,.12,.9,6));for(let[n,r]of[[-16,-18],[17,-16],[-19,15],[18,18],[0,-27]]){for(let i=0;i<4;i+=1){let a=new G(t,e);a.position.set(n+Math.cos(i*1.6)*.5,.45,r+Math.sin(i*1.6)*.5),this.group.add(a)}let i=new ws(15918335,8,9,2);i.position.set(n,1.2,r),this.group.add(i)}break}}}makeObstacle(e,t,n,r){let i=new q({color:2897733,roughness:.5,metalness:.62,emissive:new U(r.accent),emissiveIntensity:.035});this.track(i);let a=new W({color:r.accent,transparent:!0,opacity:.8});this.track(a);let o=new W({color:r.accent2,transparent:!0,opacity:.24});this.track(o);let s=1.2,c=1.2,l=2.4,u,d;e===`barrier`?(s=3.2,c=.6,l=2.3,u=this.track(new K(6.4,l,1.2)),d=new G(u,i)):e===`block`?(s=2,c=2,l=3.6,u=this.track(new K(4,l,4)),d=new G(u,i)):e===`pillar`?(s=1.15,c=1.15,l=5.6,u=this.track(new mo(1.15,1.35,l,8)),d=new G(u,i)):(u=this.track(new K(2.4,l,2.4)),d=new G(u,i)),d.position.set(t,l/2-.02,n),this.group.add(d);let f=new $a(this.track(new xo(u)),a);if(f.position.copy(d.position),this.group.add(f),e===`barrier`){let e=new G(this.track(new K(6.42,.1,1.22)),a);e.position.set(t,1.55,n),this.group.add(e)}else if(e===`pillar`){let e=new G(this.track(new mo(1.18,1.18,.12,8)),o);e.position.set(t,.06,n),this.group.add(e);let r=new G(this.track(new Eo(.18,8,8)),a);r.position.set(t,l,n),this.group.add(r)}else{let e=new G(this.track(new K(s*2+.04,.12,c*2+.04)),a);e.position.set(t,l*.62,n),this.group.add(e)}this.obstacles.push({x:t,z:n,halfW:s,halfD:c,height:l,mesh:d})}makeWall(e,t,n,r,i,a,o){let s=o??new q({color:3156513,roughness:.96,metalness:.02,emissive:new U(a.accent),emissiveIntensity:.02});o||this.track(s);let c=new G(this.track(new K(n*2,i,r*2)),s);c.position.set(e,i/2,t),this.group.add(c);let l=new W({color:a.accent,transparent:!0,opacity:.22});this.track(l);let u=new G(this.track(new K(n*2+.05,.08,r*2+.05)),l);this.group.add(u),u.position.set(e,i*.78,t),this.obstacles.push({x:e,z:t,halfW:n,halfD:r,height:i,mesh:c})}makePillar(e,t,n,r=7){let i=new q({color:3879975,roughness:.94,metalness:.02});this.track(i);let a=new G(this.track(new mo(.75,.92,r,7)),i);a.position.set(e,r/2,t),this.group.add(a);let o=new W({color:n.accent,transparent:!0,opacity:.26});this.track(o);let s=new G(this.track(new Do(.82,.04,4,16)),o);s.rotation.x=Math.PI/2,s.position.set(e,r*.72,t),this.group.add(s),this.obstacles.push({x:e,z:t,halfW:.9,halfD:.9,height:r,mesh:a})}makeBuilding(e,t,n,r,i,a,o){let s=new q({color:a.layout===`city`?1382948:2696221,roughness:.7,metalness:.35,emissive:new U(a.accent),emissiveIntensity:.015});this.track(s);let c=new G(this.track(new K(n*2,i,r*2)),s);c.position.set(e,i/2,t),this.group.add(c);let l=new q({color:921879,roughness:.65,metalness:.5});this.track(l);let u=new G(this.track(new K(n*2+.5,.5,r*2+.5)),l);u.position.set(e,i+.2,t),this.group.add(u);let d=new W({color:o?a.accent:a.accent2,transparent:!0,opacity:o?.62:.18,blending:2,depthWrite:!1});this.track(d);let f=this.track(new K(n*1.5,.16,.06)),p=this.track(new K(.06,.16,r*1.45)),m=Math.max(3,Math.floor(i/4));for(let a=1;a<m;a+=1){let o=i/m*a;if(a%2==0){let i=new G(f,d);i.position.set(e,o,t+r+.02),this.group.add(i);let a=new G(f,d);a.position.set(e,o,t-r-.02),this.group.add(a);let s=new G(p,d);s.position.set(e-n-.02,o,t),this.group.add(s);let c=new G(p,d);c.position.set(e+n+.02,o,t),this.group.add(c)}}let h=new W({color:a.accent2,transparent:!0,opacity:.8});this.track(h);let g=new G(this.track(new K(n*.7,.3,.08)),h);g.position.set(e,i*.84,t+r+.06),this.group.add(g);let _=new G(this.track(new mo(.05,.05,4,5)),new W({color:a.accent}));this.track(_.material),_.position.set(e+n*.35,i+2.2,t),this.group.add(_),this.obstacles.push({x:e,z:t,halfW:n,halfD:r,height:i,mesh:c})}makeTree(t,n,r,a=!1){let o=i(.8,1.7),s=i(4.2,8.5)*o,c=new q({color:a?2827548:3287583,roughness:1,metalness:0});this.track(c);let l=new G(this.track(new mo(.18*o,.38*o,s,6)),c);l.position.set(t,s/2,n),l.rotation.z=i(-.09,.09),this.group.add(l);let u=new q({color:a?2106140:1517336,roughness:1,metalness:0,emissive:new U(r.grid),emissiveIntensity:.012});if(this.track(u),a)for(let r=0;r<4;r+=1){let r=new G(this.track(new mo(.04,.1,i(1.4,3.4),5)),c);r.position.set(t+i(-.8,.8),s*i(.45,.8),n+i(-.8,.8)),r.rotation.set(i(-1,1),i(0,e),i(-1,1)),this.group.add(r)}else{let r=new G(this.track(new ho(i(1.4,2.6)*o,i(3.2,6.5)*o,7)),u);if(r.position.set(t,s+1.2,n),r.rotation.y=i(0,e),this.group.add(r),Math.random()<.45){let e=new G(this.track(new ho(i(1,1.8)*o,i(2.2,4)*o,6)),u);e.position.set(t+i(-1.2,1.2),s+2.8,n+i(-1.2,1.2)),this.group.add(e)}}this.obstacles.push({x:t,z:n,halfW:.46*o,halfD:.46*o,height:s,mesh:l})}makeHut(e,t,n){let r=i(4.2,6.2),a=i(4.4,6.8),o=i(2.6,3.5),s=new q({color:2958362,roughness:1,metalness:.01});this.track(s);let c=new q({color:920842,roughness:1,metalness:0});this.track(c);let l=new G(this.track(new K(r,o,a)),s);l.position.set(e,o/2,t),this.group.add(l);let u=new G(this.track(new ho(Math.max(r,a)*.72,2.2,4)),c);u.position.set(e,o+1.05,t),u.rotation.y=Math.PI/4,this.group.add(u);let d=new G(this.track(new K(r*.22,o*.62,.08)),c);d.position.set(e,o*.31,t+a/2+.05),this.group.add(d);let f=new W({color:16757599,transparent:!0,opacity:.32});this.track(f);let p=new G(this.track(new K(r*.16,o*.2,.07)),f);p.position.set(e-r*.27,o*.58,t+a/2+.06),this.group.add(p);let m=new G(this.track(new K(r*.7,.18,1.5)),s);m.position.set(e,.09,t+a/2+.6),this.group.add(m),this.obstacles.push({x:e,z:t,halfW:r/2,halfD:a/2,height:o+2.1,mesh:l})}makeTank(e,t,n,r,i){let a=new q({color:3488828,roughness:.62,metalness:.62,emissive:new U(i.accent),emissiveIntensity:.025});this.track(a);let o=new G(this.track(new mo(n,n*1.06,r,18)),a);o.position.set(e,r/2,t),this.group.add(o);let s=new W({color:i.accent,transparent:!0,opacity:.5});this.track(s);for(let i of[r*.25,r*.55,r*.82]){let r=new G(this.track(new Do(n+.06,.045,4,24)),s);r.rotation.x=Math.PI/2,r.position.set(e,i,t),this.group.add(r)}let c=new G(this.track(new mo(n*.3,n*.5,1.2,12)),a);c.position.set(e,r+.5,t),this.group.add(c),this.obstacles.push({x:e,z:t,halfW:n,halfD:n,height:r,mesh:o})}buildArenaCover(t){let n=[[{kind:`barrier`,x:-14,z:8},{kind:`barrier`,x:14,z:-8},{kind:`block`,x:-7,z:-15},{kind:`block`,x:8,z:15},{kind:`pillar`,x:0,z:15},{kind:`pillar`,x:0,z:-15},{kind:`crate`,x:-17,z:-12},{kind:`crate`,x:18,z:11}],[{kind:`pillar`,x:-10,z:-10},{kind:`pillar`,x:10,z:10},{kind:`pillar`,x:-10,z:10},{kind:`pillar`,x:10,z:-10},{kind:`crate`,x:0,z:18},{kind:`crate`,x:0,z:-18},{kind:`barrier`,x:-19,z:0},{kind:`barrier`,x:19,z:0}],[{kind:`block`,x:-16,z:-6},{kind:`block`,x:16,z:6},{kind:`block`,x:-8,z:-18},{kind:`block`,x:8,z:18},{kind:`pillar`,x:-15,z:17},{kind:`pillar`,x:15,z:-17}],[{kind:`barrier`,x:-12,z:13},{kind:`barrier`,x:12,z:-13},{kind:`pillar`,x:-18,z:-4},{kind:`pillar`,x:18,z:4},{kind:`crate`,x:-4,z:20},{kind:`crate`,x:4,z:-20},{kind:`block`,x:-19,z:-17}],[{kind:`barrier`,x:-15,z:-8},{kind:`barrier`,x:-15,z:8},{kind:`barrier`,x:15,z:-8},{kind:`barrier`,x:15,z:8},{kind:`pillar`,x:0,z:17},{kind:`pillar`,x:0,z:-17}]],r=n[t.variant%n.length]??n[0],a=[];for(let e of r)Math.hypot(e.x,e.z)<9||this.inside(e.x,e.z,2.2)&&(this.pointBlocked(e.x,e.z,1.8)||(this.makeObstacle(e.kind,e.x,e.z,t),a.push({x:e.x,z:e.z,r:e.kind===`barrier`?3.2:e.kind===`block`?2.6:1.4})));for(let n=0;n<40&&a.length<13;n+=1){let n=i(0,e),r=i(9,25),o=Math.cos(n)*r,s=Math.sin(n)*r;if(!this.inside(o,s,2.2)||this.pointBlocked(o,s,1.8)||a.some(e=>Math.hypot(e.x-o,e.z-s)<e.r+3.2))continue;let c=Math.random(),l=c<.4?`crate`:c<.7?`barrier`:`pillar`;this.makeObstacle(l,o,s,t),a.push({x:o,z:s,r:l===`barrier`?3.2:1.4})}}buildCity(t){let n=t.variant%2==0?1:-1,r=[[{x:-.68,z:-.62,w:.12,d:.15,h:30},{x:.64,z:-.66,w:.15,d:.12,h:36},{x:-.7,z:.66,w:.13,d:.14,h:24},{x:.68,z:.63,w:.16,d:.13,h:34},{x:-.89,z:.02,w:.1,d:.17,h:22},{x:.88,z:.03,w:.11,d:.15,h:26}],[{x:-.14,z:-.72,w:.16,d:.12,h:20},{x:.72,z:-.7,w:.12,d:.16,h:26},{x:-.72,z:-.28,w:.12,d:.12,h:18},{x:-.78,z:.5,w:.14,d:.16,h:24},{x:.78,z:.48,w:.12,d:.14,h:30},{x:.1,z:.76,w:.18,d:.12,h:14},{x:-.42,z:.08,w:.09,d:.1,h:9},{x:.42,z:.04,w:.09,d:.1,h:11}],[{x:-.62,z:-.58,w:.18,d:.16,h:42},{x:.58,z:-.6,w:.16,d:.18,h:48},{x:-.6,z:.58,w:.18,d:.16,h:36},{x:.62,z:.6,w:.16,d:.17,h:40},{x:-.92,z:0,w:.08,d:.14,h:20},{x:.92,z:.02,w:.09,d:.15,h:22},{x:0,z:-.9,w:.12,d:.08,h:12}],[{x:-.6,z:-.66,w:.16,d:.14,h:18},{x:.6,z:-.68,w:.12,d:.16,h:22},{x:-.72,z:.28,w:.1,d:.18,h:14},{x:.74,z:.34,w:.14,d:.12,h:16},{x:-.28,z:.72,w:.14,d:.14,h:12},{x:.28,z:.74,w:.12,d:.1,h:10},{x:-.88,z:-.08,w:.1,d:.14,h:26},{x:.9,z:-.12,w:.1,d:.12,h:24}]];(r[t.variant%r.length]??r[0]).forEach((e,r)=>{let i=Math.max(3.8,t.halfW*e.w),a=Math.max(4,t.halfD*e.d),o=e.h+t.variant%3*4+r*1.6;this.makeBuilding(e.x*t.halfW*n,e.z*t.halfD,i,a,o,t,r%2==0)});let a=new q({color:1909290,roughness:.55,metalness:.55,emissive:new U(t.accent2),emissiveIntensity:.08});this.track(a);let o=this.track(new K(2.7,.85,1.35));for(let n=0;n<8;n+=1){let n=i(-t.halfW*.45,t.halfW*.45),r=i(-t.halfD*.55,t.halfD*.55);if(Math.hypot(n,r)<10||this.pointBlocked(n,r,1.7))continue;let s=new G(o,a);s.position.set(n,.45,r),s.rotation.y=i(0,e),this.group.add(s),this.obstacles.push({x:n,z:r,halfW:1.5,halfD:1.5,height:1,mesh:s})}let s=t;for(let[e,t]of[[-11,8],[11,-8],[-13,-14],[14,15]])this.makeObstacle(Math.random()<.5?`barrier`:`crate`,e,t,s);this.buildStreetLights(t)}buildStreetLights(e){let t=new q({color:2370097,roughness:.5,metalness:.7});this.track(t);let n=new W({color:e.accent2});this.track(n);let r=this.track(new mo(.08,.12,6,6)),i=this.track(new Eo(.18,7,7));for(let[a,o]of[[-e.halfW*.55,e.halfD*.34],[e.halfW*.55,-e.halfD*.34],[-e.halfW*.34,-e.halfD*.55],[e.halfW*.34,e.halfD*.55]]){let e=new G(r,t);e.position.set(a,3,o),this.group.add(e);let s=new G(i,n);s.position.set(a,6.1,o),this.group.add(s)}}buildCatacombs(e){let t=new q({color:3156513,roughness:.96,metalness:.02,emissive:new U(e.accent),emissiveIntensity:.015});this.track(t);let n=e.halfW/27,r=e.halfD/40,a=[[-11,11],[-16,-5,5,16],[-9,9],[-18,18]],o=a[e.variant%a.length]??a[0],s=8+e.variant%3*1.5;for(let t of o)for(let r=-e.halfD+7;r<=e.halfD-7;r+=s)Math.abs(r)<5||this.makePillar(t*n+i(-.3,.3),r+i(-.5,.5),e,7.2);let c=[[{x:-19,z:-19,w:5.5,d:1.1},{x:19,z:19,w:5.5,d:1.1},{x:-19,z:19,w:5.5,d:1.1},{x:19,z:-19,w:5.5,d:1.1},{x:-24,z:-5,w:1.1,d:4},{x:24,z:5,w:1.1,d:4}],[{x:-18,z:-10,w:1.1,d:6},{x:18,z:10,w:1.1,d:6},{x:-11,z:-24,w:5,d:1.1},{x:11,z:24,w:5,d:1.1},{x:-12,z:14,w:6,d:1.1},{x:12,z:-14,w:6,d:1.1},{x:0,z:-32,w:5,d:1},{x:0,z:32,w:5,d:1}],[{x:-14,z:-8,w:1.1,d:7},{x:14,z:8,w:1.1,d:7},{x:-21,z:16,w:1.1,d:5},{x:21,z:-16,w:1.1,d:5},{x:-8,z:-28,w:4,d:1.1},{x:8,z:28,w:4,d:1.1},{x:0,z:18,w:7,d:1.1}],[{x:-16,z:-22,w:5,d:1.1},{x:16,z:22,w:5,d:1.1},{x:-16,z:22,w:5,d:1.1},{x:16,z:-22,w:5,d:1.1},{x:-24,z:0,w:1.1,d:5},{x:24,z:0,w:1.1,d:5},{x:-7,z:-8,w:1.1,d:4},{x:7,z:8,w:1.1,d:4}]],l=c[e.variant%c.length]??c[0];for(let i of l)this.makeWall(i.x*n,i.z*r,i.w*n,i.d*r,4.2,e,t);let u=e.variant%2==0?[-26,-12,4,20]:[-20,-4,12,28];for(let n of[-1,1])for(let i of u)this.makeWall(n*e.halfW*.56,i*r,1,2.6*r,4.2,e,t);let d=4.2,f=(e.halfW-d)/2;for(let n of[-e.halfD*.56,e.halfD*.56])this.makeWall(-(e.halfW+d)/2,n,f,1,4.2,e,t),this.makeWall((e.halfW+d)/2,n,f,1,4.2,e,t);for(let n of[-1,1])for(let r=0;r<3;r+=1){let i=n*(e.halfW*.68),a=-23+r*19+e.variant%2*3,o=new G(this.track(new K(2.8,.8,4.3)),t);o.position.set(i,.4,a),this.group.add(o),this.obstacles.push({x:i,z:a,halfW:1.4,halfD:2.15,height:.9,mesh:o})}this.buildCryptBraziers(e)}buildCryptBraziers(e){let t=new q({color:3748136,roughness:.88,metalness:.2});this.track(t);let n=new W({color:16753758});this.track(n);let r=this.track(new mo(.5,.32,.5,8)),i=this.track(new ho(.28,.9,6));for(let[a,o]of[[-e.halfW*.78,-18],[e.halfW*.78,16],[-e.halfW*.78,20],[e.halfW*.78,-22]]){let e=new G(r,t);e.position.set(a,1.4,o),this.group.add(e);let s=new G(i,n);s.position.set(a,2.1,o),this.group.add(s);let c=new ws(16748872,7,13,2);c.position.set(a,2.8,o),this.group.add(c)}}buildForest(t){let n=[],r=[[{angle:.4,distance:.62},{angle:1.8,distance:.7},{angle:3.1,distance:.56},{angle:4.6,distance:.66},{angle:5.7,distance:.78}],[{angle:.2,distance:.38},{angle:1.55,distance:.36},{angle:2.9,distance:.4},{angle:4.35,distance:.37},{angle:5.65,distance:.39}],[{angle:.1,distance:.82},{angle:1.65,distance:.84},{angle:3.2,distance:.8},{angle:4.7,distance:.86}],[{angle:.55,distance:.68},{angle:3.7,distance:.72}]],a=r[t.variant%r.length]??r[0];for(let e of a){let r=t.halfW*e.distance,a=e.angle+i(-.08,.08),o=Math.cos(a)*r,s=Math.sin(a)*r;this.makeHut(o,s,t),n.push({x:o,z:s,r:5})}let o=t.variant===1?28:t.variant===2?46:t.variant===3?32:38,s=t.variant===3?.7:t.variant===2?.5:.42,c=0;for(let r=0;r<140&&c<o;r+=1){let r=i(0,e),a=i(7,t.halfW-3),o=Math.cos(r)*a,l=Math.sin(r)*a;if(Math.hypot(o,l)<8||n.some(e=>Math.hypot(e.x-o,e.z-l)<e.r+3.2))continue;let u=Math.random()<s;this.makeTree(o,l,t,u),n.push({x:o,z:l,r:1.6}),c+=1}for(let n=0;n<7;n+=1){let n=i(0,e),r=i(10,t.halfW-8),a=Math.cos(n)*r,o=Math.sin(n)*r;if(Math.hypot(a,o)<10)continue;let s=new G(this.track(new mo(.35,.42,i(3,6),7)),new q({color:2892568,roughness:1}));this.track(s.material),s.rotation.set(Math.PI/2,i(0,e),0),s.position.set(a,.35,o),this.group.add(s),this.obstacles.push({x:a,z:o,halfW:.5,halfD:.5,height:.7,mesh:s})}}buildRefinery(e){let t=e.variant%2==0?1:-1;for(let n of[{x:-.62,z:-.46,r:5.2,h:14},{x:.67,z:-.5,r:4.3,h:18},{x:-.7,z:.56,r:4.6,h:12},{x:.64,z:.52,r:5.6,h:16}])this.makeTank(n.x*e.halfW*t,n.z*e.halfD,n.r,n.h,e);let n=new q({color:4015688,roughness:.5,metalness:.72});this.track(n);let r=this.track(new mo(.32,.32,e.halfW*1.5,8));for(let[t,i,a]of[[0,-e.halfD*.72,Math.PI/2],[0,e.halfD*.7,Math.PI/2]]){let e=new G(r,n);e.rotation.z=a,e.position.set(t,2.4,i),this.group.add(e)}for(let[t,n]of[[-12,8],[13,-8],[-15,-12],[15,10]])this.makeObstacle(`barrier`,t,n,e);let i=new q({color:2435884,roughness:.7,metalness:.45,emissive:new U(e.accent),emissiveIntensity:.04});this.track(i);for(let t of[-e.halfW*.82,e.halfW*.82]){let n=new G(this.track(new mo(1.4,2,24,10)),i);n.position.set(t,12,-e.halfD*.86),this.group.add(n),this.obstacles.push({x:t,z:-e.halfD*.86,halfW:1.7,halfD:1.7,height:24,mesh:n})}}buildCitadel(t){let n=new q({color:4800301,roughness:.92,metalness:.03,emissive:new U(t.accent),emissiveIntensity:.03});this.track(n);let r=this.track(new mo(.9,1.15,8,7)),a=this.track(new K(2.6,.55,2.6));for(let t=0;t<10;t+=1){let o=t/10*e+.2,s=i(15,27),c=Math.cos(o)*s,l=Math.sin(o)*s;if(Math.hypot(c,l)<10)continue;let u=i(5,8.5),d=new G(r,n);d.position.set(c,u/2,l),d.scale.y=u/8,d.rotation.z=i(-.08,.08),this.group.add(d);let f=new G(a,n);f.position.set(c,u,l),this.group.add(f),this.obstacles.push({x:c,z:l,halfW:1.1,halfD:1.1,height:u,mesh:d})}for(let[e,t,r,i]of[[-24,-12,5,1.1],[23,13,5,1.1],[-17,22,1.1,5],[18,-24,1.1,4]]){let a=new G(this.track(new K(r*2,4.2,i*2)),n);a.position.set(e,2.1,t),this.group.add(a),this.obstacles.push({x:e,z:t,halfW:r,halfD:i,height:4.2,mesh:a})}}buildTunnels(e){let t=new q({color:2305323,roughness:.9,metalness:.16,emissive:new U(e.accent),emissiveIntensity:.025});this.track(t);let n=[];for(let t of[-13,13])n.push([-(e.halfW+5)/2,t,(e.halfW-5)/2,.65]),n.push([(e.halfW+5)/2,t,(e.halfW-5)/2,.65]);for(let t of[-15,15])n.push([t,-(e.halfD+5)/2,.65,(e.halfD-5)/2]),n.push([t,(e.halfD+5)/2,.65,(e.halfD-5)/2]);for(let t of[-27,27])n.push([t,-e.halfD*.56,.55,e.halfD*.22]),n.push([t,e.halfD*.56,.55,e.halfD*.22]);for(let t of[-23,23])n.push([-e.halfW*.62,t,e.halfW*.2,.55]),n.push([e.halfW*.62,t,e.halfW*.2,.55]);for(let[r,i,a,o]of n)this.makeWall(r,i,a,o,4.6,e,t);let r=new q({color:3886409,roughness:.48,metalness:.7});this.track(r);let i=this.track(new mo(.22,.22,e.halfW*1.8,8));for(let e of[-8,7]){let t=new G(i,r);t.rotation.z=Math.PI/2,t.position.set(0,4.75,e),this.group.add(t)}let a=new W({color:e.accent});this.track(a);for(let[t,n]of[[-10,-20],[11,-21],[-22,9],[23,11],[0,20],[0,-25]]){let r=new G(this.track(new K(2.4,.12,.5)),a);r.position.set(t,5.1,n),this.group.add(r);let i=new ws(e.accent,10,17,2);i.position.set(t,4.8,n),this.group.add(i)}let o=new W({color:e.accent,transparent:!0,opacity:.12,depthWrite:!1});this.track(o);let s=this.track(new po(2.6,16));for(let[e,t,n]of[[-8,7,1.2],[13,-6,.9],[-23,-17,1.5],[22,17,1.1]]){let r=new G(s,o);r.rotation.x=-Math.PI/2,r.position.set(e,.035,t),r.scale.setScalar(n),this.group.add(r)}}buildHospital(e){let t=new q({color:3687743,roughness:.82,metalness:.08,emissive:new U(e.accent),emissiveIntensity:.025});this.track(t);let n=new q({color:1778720,roughness:.9,metalness:.12});this.track(n);for(let r of[-1,1]){this.makeWall(r*12.5,-14,.55,8,3.9,e,t),this.makeWall(r*12.5,14,.55,8,3.9,e,t);for(let e of[-24,0,24]){let t=new G(this.track(new K(2.2,.55,4.1)),n);t.position.set(r*18,.27,e),this.group.add(t),this.obstacles.push({x:r*18,z:e,halfW:1.15,halfD:2.1,height:.6,mesh:t});let i=new G(this.track(new K(.12,2.1,2.8)),new q({color:6519660,roughness:.96,side:2}));this.track(i.material),i.position.set(r*15.7,2.9,e),this.group.add(i)}}let r=new G(this.track(new K(8,1.1,2.4)),n);r.position.set(0,.55,-8),this.group.add(r),this.obstacles.push({x:0,z:-8,halfW:4,halfD:1.2,height:1.1,mesh:r});for(let n of[-1,1]){let r=new G(this.track(new K(21,.35,36)),t);r.position.set(n*23,4.025,0),this.group.add(r),this.floorZones.push({x:n*23,z:0,halfW:10.5,halfD:18,top:4.2,base:3.5});let i=new G(this.track(new K(.16,1,36)),new W({color:e.accent,transparent:!0,opacity:.42}));this.track(i.material),i.position.set(n*12.6,4.85,0),this.group.add(i)}let i=4.2;for(let n of[-1,1]){let r=n*23,a=new G(this.track(new K(7.4,.28,10.8)),t);a.position.set(r,i/2,23),a.rotation.x=Math.atan2(i,10),this.group.add(a),this.floorZones.push({x:r,z:23,halfW:3.7,halfD:5,top:i,base:0,stair:{axis:`z`,low:28,high:18}});let o=new W({color:e.accent2,transparent:!0,opacity:.22});this.track(o);for(let e=1;e<9;e+=1){let t=new G(this.track(new K(7.5,.07,.16)),o),n=e/9;t.position.set(r,i*n+.15,28-10*n),this.group.add(t)}}let a=new G(this.track(new wo(e.halfW*2,e.halfD*2)),new q({color:1384475,roughness:.94,side:2}));this.track(a.material),a.rotation.x=Math.PI/2,a.position.y=9,this.group.add(a);for(let[t,n]of[[-24,-12],[24,-12],[-24,12],[24,12],[0,-18],[0,0]]){let r=new ws(e.accent,18,22,2);r.position.set(t,7.8,n),this.group.add(r);let i=new G(this.track(new K(3.4,.1,.7)),new W({color:e.accent}));this.track(i.material),i.position.set(t,8.7,n),this.group.add(i)}}buildVillage(t){let n=new G(this.track(new po(10,32)),new q({color:4867120,roughness:1}));this.track(n.material),n.rotation.x=-Math.PI/2,n.position.y=.025,this.group.add(n);for(let n=0;n<8;n+=1){let r=n/8*e+.18,a=i(20,29);this.makeHut(Math.cos(r)*a,Math.sin(r)*a,t)}let r=new G(this.track(new ho(.75,1.6,7)),new W({color:16757575}));this.track(r.material),r.position.set(0,.9,5.5),this.group.add(r);let a=new ws(16753479,26,16,2);a.position.set(0,1.7,5.5),this.group.add(a),this.obstacles.push({x:0,z:5.5,halfW:.9,halfD:.9,height:1.2,mesh:r});let o=new q({color:3878174,roughness:.94});this.track(o);for(let e of[-1,1])for(let t=0;t<5;t+=1){let n=new G(this.track(new K(3.2,1.15,.14)),o);n.position.set(e*(15+t*3),.57,-10-t%2*1.6),this.group.add(n),this.obstacles.push({x:n.position.x,z:n.position.z,halfW:1.6,halfD:.2,height:1.2,mesh:n})}for(let n=0;n<16;n+=1){let n=i(0,e),r=i(13,t.halfW-5),a=Math.cos(n)*r,o=Math.sin(n)*r;Math.hypot(a,o)<8||this.makeTree(a,o,t,Math.random()<.25)}}buildVolcano(t){this.hazards.push({x:13,z:0,halfW:3.6,halfD:27,dps:18},{x:-10,z:15,halfW:21,halfD:3.6,dps:18},{x:-20,z:-16,halfW:3,halfD:10,dps:16});let n=new W({color:16734746,map:this.track(vd()),transparent:!0,opacity:.92,blending:2,depthWrite:!1});this.track(n),this.lavaMats.push(n);for(let e of this.hazards){let t=new G(this.track(new wo(e.halfW*2,e.halfD*2)),n);t.rotation.x=-Math.PI/2,t.position.set(e.x,.055,e.z),this.group.add(t);let r=new ws(16734746,24,20,2);r.position.set(e.x,1.6,e.z),this.group.add(r)}for(let e of[{x:13,z:0,halfW:5,halfD:2.4},{x:-10,z:15,halfW:2.4,halfD:5},{x:-20,z:-16,halfW:4.2,halfD:2.2}]){let t={x:e.x,z:e.z,halfW:e.halfW,halfD:e.halfD};this.safeZones.push(t),this.floorZones.push({x:e.x,z:e.z,halfW:e.halfW,halfD:e.halfD,top:.32,base:0});let n=new q({color:2761761,roughness:.9,metalness:.16});this.track(n);let r=new G(this.track(new K(e.halfW*2,.28,e.halfD*2)),n);r.position.set(e.x,.18,e.z),this.group.add(r)}let r=new q({color:2366232,roughness:.95,metalness:.06,emissive:new U(16734746),emissiveIntensity:.06});this.track(r);for(let n=0;n<16;n+=1){let n=i(0,e),a=i(10,t.halfW-4),o=Math.cos(n)*a,s=Math.sin(n)*a;if(Math.hypot(o,s)<8||this.hazardDamageAt(new V(o,0,s))>0)continue;let c=i(2.5,8),l=new G(this.track(new mo(i(.7,1.8),i(1.1,2.5),c,6)),r);l.position.set(o,c/2,s),l.rotation.y=i(0,e),this.group.add(l),this.obstacles.push({x:o,z:s,halfW:1.2,halfD:1.2,height:c,mesh:l})}}buildMirrorCeiling(e){let t=new md(this.track(new wo(e.halfW*2,e.halfD*2)),{clipBias:.003,textureWidth:1024,textureHeight:1024,color:9413848});t.rotation.x=Math.PI/2,t.position.y=14,this.group.add(t),this.mirror=t;let n=new q({color:2239040,roughness:.4,metalness:.8});this.track(n);for(let t of[-1,1]){let r=new G(this.track(new K(e.halfW*2,.4,.5)),n);r.position.set(0,13.7,t*(e.halfD-.25)),this.group.add(r)}for(let t=0;t<4;t+=1){let n=new ws(e.accent,12,28,2);n.position.set(-18+t*12,11,-16+t%2*30),this.group.add(n)}}buildTomb(e){let t=new q({color:7032108,roughness:1,metalness:.02,emissive:new U(e.accent),emissiveIntensity:.015});this.track(t);let n=new q({color:5060898,roughness:.94,metalness:.04});this.track(n);for(let t of[-18,-9,9,18])for(let n of[-28,-14,14,28])this.makePillar(t,n,e,8.5);for(let t of[-1,1])this.makeWall(t*24,-4,.6,8,5.2,e,n),this.makeWall(t*24,18,.6,8,5.2,e,n);let r=this.track(new ho(1.2,7,4));for(let[e,n]of[[-13,5],[13,-5],[-13,-22],[13,22]]){let i=new G(r,t);i.position.set(e,3.5,n),i.rotation.y=Math.PI/4,this.group.add(i),this.obstacles.push({x:e,z:n,halfW:1.2,halfD:1.2,height:7,mesh:i})}let i=this.track(new K(2.4,.8,4.6));for(let[e,t]of[[-19,-20],[19,8],[-19,18],[19,-18]]){let r=new G(i,n);r.position.set(e,.4,t),this.group.add(r),this.obstacles.push({x:e,z:t,halfW:1.2,halfD:2.3,height:.8,mesh:r})}let a=new W({color:e.accent});this.track(a);for(let t of[-24,-8,8,24]){let n=new G(this.track(new K(e.halfW*1.4,.12,.18)),a);n.position.set(0,5.4,t),this.group.add(n)}let o=new G(this.track(new wo(e.halfW*2,e.halfD*2)),new q({color:1905676,roughness:.96,side:2}));this.track(o.material),o.rotation.x=Math.PI/2,o.position.y=9,this.group.add(o);for(let[e,t]of[[-24,-25],[24,25],[-24,25],[24,-25]]){let n=new ws(16757852,26,24,2);n.position.set(e,6.2,t),this.group.add(n)}let s=new W({color:e.accent,transparent:!0,opacity:.72,side:2});this.track(s);for(let e of[-1,1])for(let t of[-8,0,14,22]){let n=new G(this.track(new wo(3.2,2.2)),s);n.position.set(e*23.32,3.1,t),n.rotation.y=e*Math.PI/2,this.group.add(n)}let c=new W({color:e.accent2,transparent:!0,opacity:.5});this.track(c);let l=this.track(new K(2.6,.24,2.6));for(let e of[-18,-9,9,18])for(let t of[-28,-14,14,28]){let n=new G(l,c);n.position.set(e,8.45,t),this.group.add(n)}let u=new W({color:16753212});this.track(u);for(let[e,t]of[[-22.8,-20],[22.8,20],[-22.8,20],[22.8,-20]]){let n=new G(this.track(new mo(.7,.42,.7,8)),u);n.position.set(e,1.4,t),this.group.add(n);let r=new ws(16753212,18,15,2);r.position.set(e,2.1,t),this.group.add(r)}}buildVillageBoundary(t){let n=new q({color:2826519,roughness:.95});this.track(n);let r=this.track(new mo(.16,.22,2.6,6)),i=this.track(new K(3.3,.16,.14));for(let a=0;a<48;a+=1){let o=a/48*e,s=Math.cos(o)*(t.halfW+1.2),c=Math.sin(o)*(t.halfW+1.2),l=new G(r,n);if(l.position.set(s,1.3,c),this.group.add(l),a%2==0){let e=new G(i,n);e.position.set(Math.cos(o+.065)*(t.halfW+1.2),1.65,Math.sin(o+.065)*(t.halfW+1.2)),e.rotation.y=-o,this.group.add(e)}}}buildSkyline(t){if(t.layout===`tunnels`||t.layout===`hospital`||t.layout===`tomb`||t.layout===`mirror`)return;if(t.layout===`village`){this.buildForestHorizon(t);return}if(t.layout===`volcano`){this.buildVolcanoHorizon(t);return}if(t.layout===`catacombs`||t.layout===`forest`){t.layout===`forest`&&this.buildForestHorizon(t);return}let n=t.layout===`city`,r=t.layout===`refinery`,a=t.layout===`citadel`,o=new q({color:n?1120295:r?1910569:1779251,roughness:.76,metalness:.45,emissive:new U(t.accent),emissiveIntensity:.07});this.track(o);let s=new W({color:t.accent,transparent:!0,opacity:n?.34:.2});this.track(s);let c=n?34:r?16:22;for(let t=0;t<c;t+=1){let l=t/c*e+i(-.1,.1),u=i(54,n?112:98),d=n?i(5,15):i(4,12),f=n?i(5,16):i(4,14),p=n?i(18,58):r?i(8,28):i(10,46),m=new G(this.track(new K(d,p,f)),o);m.position.set(Math.cos(l)*u,p/2-1,Math.sin(l)*u),m.rotation.y=i(0,Math.PI),this.group.add(m);let h=new G(this.track(new K(d*1.01,.16,f*1.01)),s);if(h.position.set(m.position.x,p*i(.4,.8),m.position.z),h.rotation.y=m.rotation.y,this.group.add(h),a&&t%4==0){let e=new G(this.track(new ho(d*.35,p*.5,4)),o);e.position.set(m.position.x,p+p*.22,m.position.z),e.rotation.y=m.rotation.y,this.group.add(e)}}if(!a){let n=new W({color:t.accent,transparent:!0,opacity:.22,wireframe:!0});this.track(n);for(let t=0;t<2;t+=1){let r=new G(this.track(new Do(26+t*10,.22,6,96)),n);r.position.set(0,22+t*9,0),r.rotation.set(i(-.4,.4),i(0,e),i(-.3,.3)),this.group.add(r),this.animators.push({object:r,spin:t===0?.015:-.01,bob:0,baseY:r.position.y})}}let l=this.track(new Ui),u=new Float32Array(1560);for(let t=0;t<520;t+=1){let n=i(0,e),r=Math.acos(i(-.2,1)),a=i(90,180);u[t*3]=Math.sin(r)*Math.cos(n)*a,u[t*3+1]=Math.cos(r)*a*.7+10,u[t*3+2]=Math.sin(r)*Math.sin(n)*a}l.setAttribute(`position`,new Oi(u,3));let d=new eo({color:t.accent2,size:n?.35:.5,transparent:!0,opacity:n?.34:.5,depthWrite:!1,fog:!1});this.track(d),this.group.add(new ao(l,d))}buildForestHorizon(t){let n=new q({color:1120015,roughness:1,metalness:0});this.track(n);let r=this.track(new ho(6,28,5));for(let t=0;t<44;t+=1){let a=t/44*e+i(-.08,.08),o=i(50,92),s=new G(r,n),c=i(.7,1.7);s.scale.set(c,c,c),s.position.set(Math.cos(a)*o,12*c,Math.sin(a)*o),this.group.add(s)}}buildVolcanoHorizon(t){let n=new q({color:1839632,roughness:.98,metalness:.04,emissive:new U(16730648),emissiveIntensity:.08});this.track(n);let r=this.track(new ho(13,46,5));for(let t=0;t<18;t+=1){let a=t/18*e+i(-.12,.12),o=i(55,100),s=new G(r,n),c=i(.55,1.5);s.scale.set(c,c,c),s.position.set(Math.cos(a)*o,23*c-2,Math.sin(a)*o),s.rotation.y=i(0,e),this.group.add(s)}let a=new ws(16730648,90,140,2);a.position.set(0,18,-55),this.group.add(a)}buildLights(e){let t=e.layout===`catacombs`||e.layout===`tunnels`||e.layout===`hospital`||e.layout===`tomb`,n=e.layout===`catacombs`||e.layout===`tunnels`||!!e.torch&&e.layout!==`tomb`,r=e.layout===`forest`||e.layout===`village`,i=new Os(16777215,n?.06:t?.14:r?.15:.38);this.group.add(i);let a=new cs(e.hemi,1119517,n?.16:t?.4:r?.6:2.1);this.group.add(a);let o=new Ds(e.sun,n?.18:t?.55:r?.85:2.5);o.position.set(12,24,8),this.group.add(o);let s=new Ds(e.accent,n?.25:t?.55:r?.5:1.4);s.position.set(-18,9,-14),this.group.add(s);let c=new ws(e.accent,n?7:t?22:r?12:48,n?20:t?30:56,2);c.position.set(20,5,18),this.group.add(c);let l=new ws(e.accent2,n?4:t?15:r?9:34,n?16:t?26:48,2);l.position.set(-22,7,-16),this.group.add(l);let u=new ws(e.accent,n?2:t?10:r?6:24,n?14:t?24:34,2);u.position.set(0,4,0),this.group.add(u)}buildDust(e){let t=e.layout===`catacombs`,n=e.layout===`forest`,r=t?130:n?100:260,a=new Float32Array(r*3),o=new Float32Array(r*3);for(let s=0;s<r;s+=1){let r=e.shape===`circle`?this.samplePoint(0,e.halfW-2):new V(i(-e.halfW+2,e.halfW-2),0,i(-e.halfD+2,e.halfD-2));a[s*3]=r.x,a[s*3+1]=i(.3,t?7.4:n?5.5:11),a[s*3+2]=r.z,o[s*3]=i(-.12,.12),o[s*3+1]=n?i(-.02,.09):i(.06,.3),o[s*3+2]=i(-.12,.12)}let s=this.track(new Ui);s.setAttribute(`position`,new Oi(a,3));let c=this.sharedGlow??this.track(hd(32)),l=new eo({color:n?15269786:e.accent2,size:n?.14:t?.08:.1,map:c,transparent:!0,opacity:n?.75:t?.32:.5,depthWrite:!1,blending:2});this.track(l);let u=new ao(s,l);u.frustumCulled=!1,this.group.add(u),this.dust=u,this.dustVel=o,this.dustMaxY=t?7.4:n?5.5:11}buildWeather(e){if(!e.weather)return;let t=e.weather===`rain`,n=e.weather===`snow`,r=e.weather===`spores`,a=t?900:n?620:r?360:520,o=t?.62:n?.14:r?.08:.16,s=new Float32Array(a*6),c=new Float32Array(a);for(let l=0;l<a;l+=1){let a=i(-e.halfW+1,e.halfW-1),u=i(-e.halfD+1,e.halfD-1),d=i(.5,17);s[l*6]=a,s[l*6+1]=d,s[l*6+2]=u,s[l*6+3]=a+(t?i(-.06,.06):0),s[l*6+4]=d-o,s[l*6+5]=u,c[l]=t?i(25,34):n?i(1.8,3.4):r?i(-.25,.4):i(1.5,3.2)}let l=this.track(new Ui);l.setAttribute(`position`,new Oi(s,3));let u=new Va({color:t?11196671:n?16120831:r?e.accent2:16756864,transparent:!0,opacity:t?.46:n?.7:r?.5:.38,depthWrite:!1,blending:2});this.track(u);let d=new $a(l,u);d.frustumCulled=!1,this.group.add(d),this.rain=d,this.rainVel=c,this.rainKind=e.weather,this.rainHeight=17,this.rainLength=o,this.rainHalfW=e.halfW}buildTorch(){let e=new Ss(16756842,180,40,.64,.7,1.1);e.castShadow=!1;let t=new zr;this.group.add(e,t),e.target=t,this.torchLight=e,this.torchTarget=t;let n=new ws(16749916,15,9,2);this.group.add(n),this.torchFill=n}updateTorch(e){if(!this.torchLight||!this.torchTarget)return;e.updateMatrixWorld(),e.getWorldPosition(this.torchPosition),e.getWorldDirection(this.torchDirection),this.torchLight.position.copy(this.torchPosition).addScaledVector(this.torchDirection,.35),this.torchLight.position.y-=.12,this.torchTarget.position.copy(this.torchPosition).addScaledVector(this.torchDirection,17);let t=performance.now()/1e3,n=.84+Math.sin(t*17.3)*.055+Math.sin(t*31.7)*.035+Math.sin(t*7.1)*.025;this.torchLight.intensity=180*n,this.torchFill&&(this.torchFill.position.copy(this.torchPosition),this.torchFill.intensity=15*(.82+Math.sin(t*19.1)*.15))}update(t){if(this.rain&&this.rainVel){let e=this.rain.geometry.getAttribute(`position`),n=e.array,r=this.rainKind!==`spores`;for(let e=0;e<this.rainVel.length;e+=1){let i=this.rainVel[e]??2,a=(r?-i:i)*t;if(n[e*6+1]=(n[e*6+1]??0)+a,n[e*6+4]=(n[e*6+4]??0)+a,this.rainKind===`rain`){let r=(n[e*6]??0)+i*t*.055,a=Math.max(1,this.rainHalfW-1);r>a&&(r=-a),n[e*6]=r,n[e*6+3]=r+.055}let o=this.rainHeight;if(r&&(n[e*6+1]??0)<.15){let t=o;n[e*6+1]=t,n[e*6+4]=t-this.rainLength}else!r&&((n[e*6+1]??0)>o||(n[e*6+1]??0)<.2)&&(n[e*6+1]=.4,n[e*6+4]=.4-this.rainLength)}e.needsUpdate=!0}for(let e of this.lavaMats)e.map&&(e.map.offset.y-=t*.05);for(let e of this.animators)e.object.rotation.y+=e.spin*t,e.bob!==0&&(e.object.position.y=e.baseY+Math.sin(performance.now()*4e-4)*e.bob);if(this.dust&&this.dustVel){let n=this.dust.geometry.getAttribute(`position`),r=n.array,a=this.theme;for(let n=0;n<r.length/3;n+=1)if(r[n*3]+=(this.dustVel[n*3]??0)*t,r[n*3+1]+=(this.dustVel[n*3+1]??0)*t,r[n*3+2]+=(this.dustVel[n*3+2]??0)*t,(r[n*3+1]??0)>this.dustMaxY&&(r[n*3+1]=.2),!this.inside(r[n*3]??0,r[n*3+2]??0,.5)){if(a.shape===`circle`){let t=i(0,e),o=i(1,a.halfW-1);r[n*3]=Math.cos(t)*o,r[n*3+2]=Math.sin(t)*o}else r[n*3]=i(-a.halfW+1,a.halfW-1),r[n*3+2]=i(-a.halfD+1,a.halfD-1)}n.needsUpdate=!0}}collide(e,n,r=1.8){let i=()=>{if(this.theme.shape===`circle`){let t=this.theme.halfW-n,r=Math.hypot(e.x,e.z);if(r>t){let n=t/(r||1);e.x*=n,e.z*=n}}else{let r=this.theme.halfW-n,i=this.theme.halfD-n;e.x=t(e.x,-r,r),e.z=t(e.z,-i,i)}};i();for(let t=0;t<3;t+=1){let t=!1;for(let r of this.obstacles){if(e.y>r.height+.2)continue;let i=e.x-r.x,a=e.z-r.z,o=r.halfW+n-Math.abs(i),s=r.halfD+n-Math.abs(a);o<=0||s<=0||(o<s?e.x+=Math.sign(i||1)*o:e.z+=Math.sign(a||1)*s,t=!0)}if(!t)break;i()}i()}pointBlocked(e,t,n=0){if(!this.inside(e,t,n))return!0;for(let r of this.obstacles)if(Math.abs(e-r.x)<r.halfW+n&&Math.abs(t-r.z)<r.halfD+n)return!0;return!1}buildReachability(){this.navCell=1,this.navMinX=-this.theme.halfW-1,this.navMinZ=-this.theme.halfD-1,this.navW=Math.max(3,Math.ceil((this.theme.halfW*2+2)/1)+1),this.navH=Math.max(3,Math.ceil((this.theme.halfD*2+2)/1)+1);let e=this.navW*this.navH,t=new Uint8Array(e);for(let e=0;e<this.navH;e+=1){let n=this.navMinZ+e*1;for(let r=0;r<this.navW;r+=1){let i=this.navMinX+r*1,a=e*this.navW+r;(!this.inside(i,n,.35)||this.pointBlocked(i,n,.45))&&(t[a]=1)}}let n=Math.round((0-this.navMinX)/1),r=Math.round((0-this.navMinZ)/1)*this.navW+n,i=new Uint8Array(e);if(r<0||r>=e||t[r]){this.reachable=i;return}let a=new Int32Array(e),o=0,s=0;for(a[s++]=r,i[r]=1;o<s;){let e=a[o++],n=e%this.navW,r=Math.floor(e/this.navW);for(let[e,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=n+e,l=r+o;if(c<0||l<0||c>=this.navW||l>=this.navH)continue;let u=l*this.navW+c;t[u]||i[u]||(i[u]=1,a[s++]=u)}}this.reachable=i}isReachable(e,t){if(!this.reachable)return!0;let n=Math.round((e-this.navMinX)/this.navCell),r=Math.round((t-this.navMinZ)/this.navCell);return n<0||r<0||n>=this.navW||r>=this.navH?!1:this.reachable[r*this.navW+n]===1}rayDistance(e,t,n){let r=1/0,i=new ba(e.clone(),t.clone().normalize()),a=new V;for(let t of this.obstacles){let n=new ui(new V(t.x-t.halfW,0,t.z-t.halfD),new V(t.x+t.halfW,t.height,t.z+t.halfD));if(i.intersectBox(n,a)){let t=a.distanceTo(e);t>.05&&t<r&&(r=t)}}return r=Math.min(r,this.floorRayDistance(e,t,n)),r<=n?r:1/0}wallDistance(e,t,n){if(this.theme.shape===`circle`){let r=this.theme.halfW+1.2,i=t.x*t.x+t.z*t.z;if(i<1e-6)return 1/0;let a=2*(e.x*t.x+e.z*t.z),o=e.x*e.x+e.z*e.z-r*r,s=a*a-4*i*o;if(s<0)return 1/0;let c=Math.sqrt(s),l=(-a-c)/(2*i),u=(-a+c)/(2*i),d=l>.05?l:u;return d>.05&&d<=n?d:1/0}let r=this.theme.halfW+1.2,i=this.theme.halfD+1.2,a=1/0;if(Math.abs(t.x)>1e-6)for(let n of[-r,r]){let r=(n-e.x)/t.x;if(r<=.05)continue;let o=e.z+t.z*r;Math.abs(o)<=i+.05&&(a=Math.min(a,r))}if(Math.abs(t.z)>1e-6)for(let n of[-i,i]){let i=(n-e.z)/t.z;if(i<=.05)continue;let o=e.x+t.x*i;Math.abs(o)<=r+.05&&(a=Math.min(a,i))}return a<=n?a:1/0}lineOfSight(e,t){let n=t.clone().sub(e),r=n.length();return r<.01||(n.normalize(),this.rayDistance(e,n,r)>r-.3)}samplePoint(t,n,r){let a=i(0,e),o=i(t,n);return new V((r?.x??0)+Math.cos(a)*o,0,(r?.z??0)+Math.sin(a)*o)}findOpenPoint(){for(let t=7;t<Math.max(this.theme.halfW,this.theme.halfD);t+=3)for(let n=0;n<16;n+=1){let r=n/16*e,i=Math.cos(r)*t,a=Math.sin(r)*t;if(!this.pointBlocked(i,a,1.3)&&this.isReachable(i,a))return new V(i,0,a)}return new V(0,0,0)}randomSpawn(e,t=15,n=27){for(let r=0;r<100;r+=1){let r=this.samplePoint(t,n,e);if(!this.pointBlocked(r.x,r.z,1.2)&&this.isReachable(r.x,r.z)&&!(Math.hypot(r.x-e.x,r.z-e.z)<t*.7))return r}return this.findOpenPoint()}randomOpenPoint(e=4,t=26){for(let n=0;n<80;n+=1){let n=this.samplePoint(e,t);if(!(Math.hypot(n.x,n.z)<e)&&!this.pointBlocked(n.x,n.z,1.6)&&this.isReachable(n.x,n.z))return n}return this.findOpenPoint()}clear(){if(this.mirror)try{this.mirror.getRenderTarget().dispose()}catch{}this.group.traverse(e=>{if(e instanceof G||e instanceof Ya||e instanceof ao){let t=e;t.geometry&&this.disposables.push(t.geometry);let n=t.material;if(Array.isArray(n))for(let e of n)this.disposables.push(e);else n&&this.disposables.push(n)}}),this.group.clear();for(let e of new Set(this.disposables))try{e.dispose()}catch{}this.disposables=[],this.obstacles=[],this.animators=[],this.dust=null,this.dustVel=null,this.rain=null,this.rainVel=null,this.rainKind=void 0,this.rainHalfW=34,this.floorZones=[],this.hazards=[],this.safeZones=[],this.lavaMats=[],this.mirror=null,this.torch=!1,this.torchLight=null,this.torchFill=null,this.torchTarget=null,this.sharedGlow=null,this.reachable=null,this.scene.background=new U(329226)}get palette(){return{accent:o(this.theme.accent),accent2:o(this.theme.accent2)}}};function xd(e=64){let t=document.createElement(`canvas`);t.width=e,t.height=e;let n=t.getContext(`2d`);if(n){let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.3,`rgba(255,255,255,0.8)`),t.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=t,n.fillRect(0,0,e,e)}return new co(t)}var Sd=900,Cd=140,wd=32,Td=320,Ed=3,Dd=10,Od=class{scene;positions;colors;velocities;life;maxLife;baseColors;points;particleCursor=0;tracerPositions;tracerColors;tracerLife;tracerMax;tracerColor;tracers;tracerCursor=0;rings=[];beams=[];fans=[];pools=[];light;lightLife=0;lightMax=1;lightIntensity=0;glow;ringGeo;beamGeo;fanGeo;poolGeo;poolRingGeo;constructor(e){this.scene=e,this.glow=xd(),this.positions=new Float32Array(Sd*3),this.colors=new Float32Array(Sd*3),this.baseColors=new Float32Array(Sd*3),this.velocities=new Float32Array(Sd*3),this.life=new Float32Array(Sd),this.maxLife=new Float32Array(Sd);for(let e=0;e<Sd;e+=1)this.positions[e*3+1]=-999;let t=new Ui;t.setAttribute(`position`,new Oi(this.positions,3)),t.setAttribute(`color`,new Oi(this.colors,3));let n=new eo({size:.2,map:this.glow,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,sizeAttenuation:!0});this.points=new ao(t,n),this.points.frustumCulled=!1,e.add(this.points),this.tracerPositions=new Float32Array(840),this.tracerColors=new Float32Array(840),this.tracerLife=new Float32Array(Cd),this.tracerMax=new Float32Array(Cd),this.tracerColor=new Float32Array(420);for(let e=0;e<Cd;e+=1)this.tracerPositions[e*6+1]=-999,this.tracerPositions[e*6+4]=-999;let r=new Ui;r.setAttribute(`position`,new Oi(this.tracerPositions,3)),r.setAttribute(`color`,new Oi(this.tracerColors,3));let i=new Va({vertexColors:!0,transparent:!0,depthWrite:!1,blending:2});this.tracers=new $a(r,i),this.tracers.frustumCulled=!1,e.add(this.tracers),this.ringGeo=new To(.86,1,48);for(let t=0;t<wd;t+=1){let t=new W({color:16777215,transparent:!0,opacity:0,side:2,blending:2,depthWrite:!1}),n=new G(this.ringGeo,t);n.rotation.x=-Math.PI/2,n.visible=!1,n.frustumCulled=!1,e.add(n),this.rings.push({mesh:n,material:t,life:0,maxLife:1,from:.2,to:1,active:!1})}this.beamGeo=new mo(.03,.03,1,6,1,!0);for(let t=0;t<Td;t+=1){let t=new W({color:16777215,transparent:!0,opacity:0,blending:2,depthWrite:!1}),n=new G(this.beamGeo,t);n.visible=!1,n.frustumCulled=!1,e.add(n),this.beams.push({mesh:n,material:t,life:0,maxLife:.2,active:!1,flow:!1,flowPhase:0,thickness:1,baseOpacity:1})}this.fanGeo=new mo(.02,1,1,26,1,!0);for(let t=0;t<Ed;t+=1){let t=new W({color:16777215,transparent:!0,opacity:0,side:2,blending:2,depthWrite:!1}),n=new G(this.fanGeo,t);n.visible=!1,n.frustumCulled=!1,e.add(n),this.fans.push({mesh:n,material:t,life:0,maxLife:.3,active:!1})}this.poolGeo=new po(1,28),this.poolRingGeo=new To(.86,1,32);for(let t=0;t<Dd;t+=1){let t=new W({color:16738847,transparent:!0,opacity:0,side:2,blending:2,depthWrite:!1}),n=new G(this.poolGeo,t);n.rotation.x=-Math.PI/2,n.visible=!1,n.frustumCulled=!1,e.add(n);let r=new W({color:16765850,transparent:!0,opacity:0,side:2,blending:2,depthWrite:!1}),i=new G(this.poolRingGeo,r);i.rotation.x=-Math.PI/2,i.visible=!1,i.frustumCulled=!1,e.add(i),this.pools.push({mesh:n,material:t,ring:i,ringMaterial:r,life:0,maxLife:4.5,active:!1})}this.light=new ws(16777215,0,26,2),this.light.position.set(0,3,0),e.add(this.light)}burst(e,t,n,r,a,o={}){let s=(t>>16&255)/255,c=(t>>8&255)/255,l=(t&255)/255;for(let t=0;t<n;t+=1){let t=this.particleCursor%Sd;this.particleCursor+=1;let n=new V(i(-1,1),i(-1,1),i(-1,1)).normalize();o.directional&&n.lerp(o.directional,.5).normalize();let u=r*i(.25,1);this.positions[t*3]=e.x,this.positions[t*3+1]=e.y,this.positions[t*3+2]=e.z,this.velocities[t*3]=n.x*u,this.velocities[t*3+1]=n.y*u+(o.spread??0),this.velocities[t*3+2]=n.z*u,this.life[t]=a*i(.6,1.15),this.maxLife[t]=this.life[t]??a,this.baseColors[t*3]=s,this.baseColors[t*3+1]=c,this.baseColors[t*3+2]=l,this.colors[t*3]=s,this.colors[t*3+1]=c,this.colors[t*3+2]=l,o.gravity}this.points.geometry.getAttribute(`position`).needsUpdate=!0,this.points.geometry.getAttribute(`color`).needsUpdate=!0}tracer(e,t,n,r=.08){let i=this.tracerCursor%Cd;this.tracerCursor+=1,this.tracerPositions[i*6]=e.x,this.tracerPositions[i*6+1]=e.y,this.tracerPositions[i*6+2]=e.z,this.tracerPositions[i*6+3]=t.x,this.tracerPositions[i*6+4]=t.y,this.tracerPositions[i*6+5]=t.z;let a=(n>>16&255)/255,o=(n>>8&255)/255,s=(n&255)/255;this.tracerColor[i*3]=a,this.tracerColor[i*3+1]=o,this.tracerColor[i*3+2]=s,this.tracerLife[i]=r,this.tracerMax[i]=r;for(let e=0;e<2;e+=1)this.tracerColors[i*6+e*3]=a,this.tracerColors[i*6+e*3+1]=o,this.tracerColors[i*6+e*3+2]=s;this.tracers.geometry.getAttribute(`position`).needsUpdate=!0,this.tracers.geometry.getAttribute(`color`).needsUpdate=!0}beam(t,n,r,i=.1,a=1,o=.85,s=!1){let c=this.beams.find(e=>!e.active)??this.beams[0];if(!c)return;let l=n.clone().sub(t),u=l.length();u<.01||(c.active=!0,c.life=i,c.maxLife=i,c.material.color.setHex(r),c.material.opacity=o,c.flow=s,c.flowPhase=Math.random()*e,c.thickness=a,c.baseOpacity=o,c.mesh.visible=!0,c.mesh.position.copy(t).add(n).multiplyScalar(.5),c.mesh.scale.set(a,u,a),c.mesh.quaternion.setFromUnitVectors(new V(0,1,0),l.normalize()))}bolt(e,t,n,r,a,o,s){let c=t.clone().sub(e),l=c.length();if(l<.6)return;let u=Math.max(4,Math.min(16,Math.round(l/4))),d=new V(-c.z,0,c.x).normalize(),f=new V(0,1,0),p=e.clone();for(let c=1;c<=u;c+=1){let l=c/u,m=e.clone().lerp(t,l),h=s*2.6*Math.sin(l*Math.PI);m.addScaledVector(d,i(-h,h)),m.addScaledVector(f,i(-h*.55,h*.55)),this.beam(p,m,n,r*i(.9,1.06),a*i(.6,1),o,!1),p=m}}flash(e,t,n,r){this.light.position.copy(e),this.light.color.setHex(t),this.lightIntensity=Math.max(this.lightIntensity,n),this.lightMax=r,this.lightLife=r}groundScar(e,t,n,r=2.4){let i=this.pools.find(e=>!e.active)??this.pools[0];i&&(i.active=!0,i.life=r,i.maxLife=r,i.material.color.setHex(t),i.material.opacity=.52,i.ringMaterial.color.setHex(16777215),i.ringMaterial.opacity=.6,i.mesh.visible=!0,i.ring.visible=!0,i.mesh.position.set(e.x,e.y+.04,e.z),i.ring.position.set(e.x,e.y+.06,e.z),i.mesh.scale.setScalar(n),i.ring.scale.setScalar(n*.92))}lightningStrike(t,n,r){let a=t.y,o=t.clone();o.y=a;let s=new V(o.x,a+74,o.z),c=Math.max(.7,r/12);this.bolt(s,o,n,.95,132*c,.16,2.6),this.bolt(s,o,n,.82,62*c,.3,1.8),this.bolt(s,o,16777215,.7,22*c,.78,1);for(let t=0;t<2;t+=1){let s=i(0,e),c=r*i(.45,.8),l=new V(o.x+Math.cos(s)*c,a,o.z+Math.sin(s)*c),u=new V(l.x,a+i(40,58),l.z);this.bolt(u,l,t===0?n:16777215,i(.4,.6),i(34,60),.24,1.6),this.shockwave(l,n,r*.4,.5,.14),this.burst(l,n,18,7,.6,{spread:1.6})}for(let t=0;t<7;t+=1){let c=i(.12,.7),l=s.clone().lerp(o,c),u=i(0,e),d=r*i(.55,1.15)+4,f=new V(o.x+Math.cos(u)*d,a+(1-c)*i(6,20),o.z+Math.sin(u)*d);this.bolt(l,f,t%2==0?16777215:n,i(.35,.6),i(8,26),.34,1.2)}this.explosion(o.clone().setY(a+.4),n,r*.9,2.8),this.shockwave(o,16777215,r*1.6,.95,.26),this.shockwave(o,n,r*1.15,.72,.2),this.shockwave(o,16777215,r*.5,.42,.14),this.burst(o,16777215,46,15,1,{spread:2.6}),this.burst(o,n,72,9,1.5,{spread:1.4}),this.beam(s,o,n,1.35,30*c,.16);for(let t=0;t<11;t+=1){let s=t/11*e+i(-.16,.16),c=r*i(.55,1.1),l=new V(o.x,a+.06,o.z),u=new V(o.x+Math.cos(s)*c*.55,a+.06,o.z+Math.sin(s)*c*.55),d=new V(o.x+Math.cos(s+i(-.12,.12))*c,a+.06,o.z+Math.sin(s+i(-.12,.12))*c);this.beam(l,u,n,1.5,i(5,11),.5),this.beam(u,d,16777215,1.25,i(2,6),.55)}this.groundScar(o,n,r*1.05,2.8),this.flash(o.clone().setY(a+2),15399423,420,.65)}lightFan(e,t,n,r,i,a=.32){let o=this.fans.find(e=>!e.active)??this.fans[0];if(!o)return;let s=t.clone().normalize();o.active=!0,o.life=a,o.maxLife=a,o.material.color.setHex(n),o.material.opacity=.34,o.mesh.visible=!0,o.mesh.position.copy(e).addScaledVector(s,r*.5),o.mesh.scale.set(r*Math.tan(i),r,r*Math.tan(i)*.4),o.mesh.quaternion.setFromUnitVectors(new V(0,1,0),s)}arc(e,t,n,r=.2){let a=t.clone().sub(e),o=a.length();if(o<1)return;a.normalize();let s=new V(-a.z,0,a.x).normalize(),c=new V(0,1,0),l=Math.min(9,Math.max(4,Math.round(o/4))),u=e.clone();for(let a=1;a<=l;a+=1){let o=a/l,d=e.clone().lerp(t,o),f=Math.sin(o*Math.PI)*.55;d.addScaledVector(s,i(-f,f)),d.addScaledVector(c,i(-f*.7,f*.7)),this.tracer(u,d,n,r),u=d}}impact(e,t,n=1){this.burst(e,t,Math.round(7+n*5),4+n*2.5,.3,{spread:2.3}),this.burst(e,16777215,3,5.5,.18,{spread:1.3}),this.light.position.copy(e),this.light.color.setHex(t),this.lightIntensity=Math.max(this.lightIntensity,18*n),this.lightMax=.2,this.lightLife=this.lightMax}muzzleBloom(e,t,n=1){this.burst(e,t,Math.round(2+n),3.4,.16,{spread:1.1})}lavaBeam(e,t){this.beam(e,t,16727306,.34,4.4,.86,!0),this.beam(e,t,16751150,.28,2.3,.92,!0),this.beam(e,t,16773296,.2,.9,.95,!0);let n=t.clone().sub(e),r=n.length();if(r<.1)return;n.normalize();let a=Math.min(10,Math.max(4,Math.round(r/2)));for(let r=0;r<a;r+=1){let a=e.clone().lerp(t,i(.08,.92));a.x+=i(-.18,.18),a.y+=i(-.18,.18),this.burst(a,r%3==0?16773296:16747054,1,2.2,.34,{directional:n.clone().multiplyScalar(i(.5,1.3))})}}lavaPool(e,t,n,r=4.5){let i=this.pools.find(e=>!e.active)??this.pools[0];if(!i)return;i.active=!0,i.life=r,i.maxLife=r,i.material.color.setHex(n),i.material.opacity=.62,i.ringMaterial.color.setHex(16765850),i.ringMaterial.opacity=.55,i.mesh.visible=!0,i.ring.visible=!0;let a=e.x,o=e.z;i.mesh.position.set(a,.035,o),i.ring.position.set(a,.05,o),i.mesh.scale.setScalar(t),i.ring.scale.setScalar(t*.98)}shockwave(e,t,n,r=.5,i=.12){let a=this.rings.find(e=>!e.active)??this.rings[0];a&&(a.active=!0,a.life=r,a.maxLife=r,a.from=Math.max(.4,n*.12),a.to=n,a.material.color.setHex(t),a.material.opacity=.9,a.material.side=2,a.mesh.visible=!0,a.mesh.position.set(e.x,Math.max(.06,e.y-.8),e.z),a.mesh.scale.setScalar(a.from),a.mesh.rotation.x=-Math.PI/2)}explosion(e,t,n,r=1){this.shockwave(e,t,n*1.15,.55),this.shockwave(e,16777215,n*.7,.32),this.burst(e,t,Math.round(30*r),9*r,.7,{spread:2.2}),this.burst(e,16773328,Math.round(14*r),13*r,.38,{spread:1.5}),this.light.position.copy(e),this.light.color.setHex(t),this.lightIntensity=40*r,this.lightMax=.35,this.lightLife=this.lightMax}update(e){let t=this.points.geometry.getAttribute(`position`),n=this.points.geometry.getAttribute(`color`),r=!1;for(let t=0;t<Sd;t+=1){let n=this.life[t]??0;if(n<=0)continue;r=!0;let i=n-e;this.life[t]=i;let a=t*3;if(i<=0){this.positions[a+1]=-999,this.colors[a]=0,this.colors[a+1]=0,this.colors[a+2]=0;continue}this.positions[a]=(this.positions[a]??0)+(this.velocities[a]??0)*e,this.positions[a+1]=(this.positions[a+1]??0)+(this.velocities[a+1]??0)*e,this.positions[a+2]=(this.positions[a+2]??0)+(this.velocities[a+2]??0)*e,this.velocities[a]*=.965,this.velocities[a+1]=(this.velocities[a+1]??0)*.965+e*2.4,this.velocities[a+2]*=.965;let o=Math.max(0,i/(this.maxLife[t]||1));this.colors[a]=(this.baseColors[a]??0)*o,this.colors[a+1]=(this.baseColors[a+1]??0)*o,this.colors[a+2]=(this.baseColors[a+2]??0)*o}r&&(t.needsUpdate=!0,n.needsUpdate=!0);let i=!1,a=this.tracers.geometry.getAttribute(`position`),o=this.tracers.geometry.getAttribute(`color`);for(let t=0;t<Cd;t+=1){let n=this.tracerLife[t]??0;if(n<=0)continue;i=!0;let r=n-e;this.tracerLife[t]=r;let a=Math.max(0,r/(this.tracerMax[t]||1)),o=(this.tracerColor[t*3]??0)*a,s=(this.tracerColor[t*3+1]??0)*a,c=(this.tracerColor[t*3+2]??0)*a;for(let e=0;e<2;e+=1)this.tracerColors[t*6+e*3]=o,this.tracerColors[t*6+e*3+1]=s,this.tracerColors[t*6+e*3+2]=c;r<=0&&(this.tracerPositions[t*6+1]=-999,this.tracerPositions[t*6+4]=-999)}i&&(a.needsUpdate=!0,o.needsUpdate=!0);for(let t of this.rings){if(!t.active)continue;if(t.life-=e,t.life<=0){t.active=!1,t.mesh.visible=!1;continue}let n=1-t.life/t.maxLife,r=t.from+(t.to-t.from)*n;t.mesh.scale.setScalar(r),t.material.opacity=.85*(1-n)*(1-n),t.mesh.visible=!0}for(let t of this.beams)if(t.active){if(t.life-=e,t.life<=0)t.active=!1,t.mesh.visible=!1;else if(t.flow){let e=1-t.life/t.maxLife,n=1+Math.sin(e*26+t.flowPhase)*.14;t.mesh.scale.x=t.thickness*n,t.mesh.scale.z=t.thickness*(1+Math.sin(e*19+t.flowPhase)*.1),t.material.opacity=t.baseOpacity*(.72+Math.sin(e*34+t.flowPhase)*.22)}else t.material.opacity=t.baseOpacity*(t.life/t.maxLife)}for(let t of this.fans){if(!t.active)continue;if(t.life-=e,t.life<=0){t.active=!1,t.mesh.visible=!1;continue}let n=t.life/t.maxLife;t.material.opacity=.34*n*n,t.mesh.scale.x*=1+e*.35,t.mesh.scale.z=t.mesh.scale.x*.4}for(let t of this.pools){if(!t.active)continue;if(t.life-=e,t.life<=0){t.active=!1,t.mesh.visible=!1,t.ring.visible=!1;continue}let n=t.life/t.maxLife,r=.82+Math.sin((1-n)*26)*.18;t.material.opacity=.62*Math.min(1,n*2.4)*r,t.ringMaterial.opacity=.5*Math.min(1,n*3.4)*r,t.ring.rotation.z+=e*.6}this.lightLife>0?(this.lightLife-=e,this.light.intensity=Math.max(0,this.lightIntensity*(this.lightLife/this.lightMax))):this.light.intensity=0}ambientSpark(e,t){this.burst(e,t,1,.8,.8,{spread:.6})}ringBurst(t,n){let r=i(0,e);this.burst(t,n,18,4,.6,{spread:1.2,directional:new V(Math.cos(r),.5,Math.sin(r))})}clearPools(){for(let e of this.pools)e.active=!1,e.life=0,e.mesh.visible=!1,e.ring.visible=!1}dispose(){this.scene.remove(this.points),this.scene.remove(this.tracers);for(let e of this.rings)this.scene.remove(e.mesh),e.material.dispose();for(let e of this.beams)this.scene.remove(e.mesh),e.material.dispose();for(let e of this.fans)this.scene.remove(e.mesh),e.material.dispose();for(let e of this.pools)this.scene.remove(e.mesh),this.scene.remove(e.ring),e.material.dispose(),e.ringMaterial.dispose();this.scene.remove(this.light),this.points.geometry.dispose(),this.tracers.geometry.dispose(),this.glow.dispose(),this.ringGeo.dispose(),this.beamGeo.dispose(),this.fanGeo.dispose(),this.poolGeo.dispose(),this.poolRingGeo.dispose()}},kd=1,Ad=new Map,jd=new Map;function Md(e,t){let n=Ad.get(e);if(n)return n;let r=t();return Ad.set(e,r),r}function Nd(){return Md(`box`,()=>new K(1,1,1))}function Pd(){return Md(`sphere`,()=>new Eo(.5,14,10))}function Fd(){return Md(`cylinder`,()=>new mo(.5,.5,1,10))}function Id(){return Md(`cone`,()=>new ho(.5,1,10))}function Ld(e){let t=`body-${e.id}`,n=jd.get(t);if(n)return n;let r=new q({color:new U(e.color).multiplyScalar(.4),roughness:.55,metalness:.35,emissive:new U(e.glow),emissiveIntensity:.16});return jd.set(t,r),r}function Rd(){let e=jd.get(`plate`);if(e)return e;let t=new q({color:1119258,roughness:.5,metalness:.7});return jd.set(`plate`,t),t}function zd(e){let t=`glow-${e}`,n=jd.get(t);if(n)return n;let r=new W({color:e});return jd.set(t,r),r}function Bd(){let e=jd.get(`flash`);if(e)return e;let t=new W({color:16777215,transparent:!0,opacity:.22,blending:2,depthWrite:!1,side:1});return jd.set(`flash`,t),t}function Vd(){let e=jd.get(`shadow-tex`);if(e)return e;let t=document.createElement(`canvas`);t.width=64,t.height=64;let n=t.getContext(`2d`);if(n){let e=n.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,`rgba(0,0,0,0.85)`),e.addColorStop(.7,`rgba(0,0,0,0.3)`),e.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=e,n.fillRect(0,0,64,64)}let r=new co(t);return jd.set(`shadow-tex`,r),r}function X(e,t,n,r,i,a=[0,0,0]){let o=new G(t===`box`?Nd():t===`sphere`?Pd():t===`cone`?Id():Fd(),n);return o.position.set(...r),o.scale.set(...i),o.rotation.set(...a),e.add(o),o}function Hd(t,n,r){let i=Ld(n),a=Rd(),o=zd(n.glow),s=zd(n.color),c={},l=null,u=null,d=null;switch(c.core=X(r,`sphere`,o,[0,1.25,.32],[.16,.16,.16]),c.head=X(r,`sphere`,s,[0,1.62,.24],[.09,.09,.09]),t){case`grunt`:{X(r,`box`,i,[0,1.18,0],[.62,.72,.42]),X(r,`sphere`,i,[0,1.66,.02],[.32,.3,.34]);let e=X(r,`box`,a,[-.41,1.22,0],[.16,.66,.18],[.2,0,.12]),t=X(r,`box`,a,[.41,1.22,0],[.16,.66,.18],[.2,0,-.12]);X(e,`box`,o,[0,-.36,.04],[.1,.3,.1]),X(t,`box`,o,[0,-.36,.04],[.1,.3,.1]),c.left=X(r,`box`,a,[-.18,.4,0],[.18,.8,.22]),c.right=X(r,`box`,a,[.18,.4,0],[.18,.8,.22]);break}case`sprinter`:X(r,`box`,i,[0,1.3,0],[.34,.6,.26]),X(r,`sphere`,i,[0,1.62,.12],[.22,.2,.26]),c.left=X(r,`box`,a,[-.14,.62,0],[.11,1.1,.13],[.08,0,.05]),c.right=X(r,`box`,a,[.14,.62,0],[.11,1.1,.13],[-.08,0,-.05]),X(r,`cone`,a,[-.24,1.42,0],[.1,.6,.1],[0,0,.5]),X(r,`cone`,a,[.24,1.42,0],[.1,.6,.1],[0,0,-.5]);break;case`swarmling`:X(r,`sphere`,i,[0,.72,0],[.42,.34,.5]),X(r,`cone`,a,[0,.78,.34],[.12,.32,.12],[1.2,0,0]);for(let t=0;t<4;t+=1){let n=t/4*e+.4;X(r,`box`,a,[Math.cos(n)*.3,.42,Math.sin(n)*.3],[.06,.55,.06],[Math.sin(n)*.5,0,Math.cos(n)*.5])}break;case`spitter`:X(r,`sphere`,i,[0,1.1,-.1],[.68,.66,.72]),X(r,`sphere`,o,[0,1.24,.3],[.3,.34,.3]),X(r,`cylinder`,a,[0,1.3,.5],[.14,.5,.14],[Math.PI/2,0,0]),c.left=X(r,`box`,a,[-.26,.44,0],[.14,.86,.16]),c.right=X(r,`box`,a,[.26,.44,0],[.14,.86,.16]),X(r,`sphere`,i,[0,1.55,-.26],[.24,.24,.24]);break;case`splitter`:X(r,`sphere`,i,[-.18,1.1,0],[.5,.76,.5]),X(r,`sphere`,i,[.2,1.14,.06],[.46,.66,.46]),X(r,`sphere`,o,[0,1.3,.38],[.18,.18,.18]),c.left=X(r,`box`,a,[-.2,.36,0],[.14,.7,.16]),c.right=X(r,`box`,a,[.2,.36,0],[.14,.7,.16]);break;case`brute`:X(r,`box`,i,[0,1.35,0],[1.1,1,.72]),X(r,`box`,a,[0,1.5,.36],[.9,.5,.12]),X(r,`sphere`,i,[0,1.9,.16],[.34,.3,.32]),X(r,`box`,a,[-.75,1.25,0],[.34,.95,.38],[0,0,.16]),X(r,`box`,a,[.75,1.25,0],[.34,.95,.38],[0,0,-.16]),X(r,`box`,o,[-.75,.72,.1],[.3,.3,.3]),X(r,`box`,o,[.75,.72,.1],[.3,.3,.3]),c.left=X(r,`box`,a,[-.32,.44,0],[.3,.88,.34]),c.right=X(r,`box`,a,[.32,.44,0],[.3,.88,.34]);break;case`drone`:{X(r,`sphere`,i,[0,0,0],[.55,.42,.55]),X(r,`sphere`,o,[0,.02,.28],[.2,.2,.2]);let e=X(r,`box`,a,[0,.02,0],[1.25,.08,.2]);e.rotation.y=.4,X(e,`sphere`,o,[-.62,0,0],[.1,.1,.1]),X(e,`sphere`,o,[.62,0,0],[.1,.1,.1]),X(r,`cone`,a,[0,-.28,0],[.22,.36,.22],[Math.PI,0,0]);break}case`bomber`:X(r,`sphere`,i,[0,1,0],[.72,.78,.72]);for(let t=0;t<6;t+=1){let n=t/6*e;X(r,`cone`,a,[Math.cos(n)*.42,1.05,Math.sin(n)*.42],[.16,.4,.16],[0,0,0])}X(r,`sphere`,o,[0,1.55,0],[.24,.24,.24]),c.left=X(r,`box`,a,[-.24,.34,0],[.13,.6,.16]),c.right=X(r,`box`,a,[.24,.34,0],[.13,.6,.16]);break;case`charger`:X(r,`box`,i,[0,1.05,0],[.68,.62,1.15]),X(r,`cone`,a,[0,1.25,.72],[.36,.7,.36],[Math.PI/2,0,0]),X(r,`sphere`,i,[0,1.2,-.5],[.4,.4,.4]);for(let e of[-1,1])for(let t of[-1,1])X(r,`box`,a,[e*.4,.4,t*.42],[.16,.72,.16],[t*.18,0,0]);break;case`sniper`:X(r,`box`,i,[0,1.25,0],[.42,.78,.34]),X(r,`sphere`,i,[0,1.78,.06],[.26,.24,.28]),X(r,`cylinder`,a,[.24,1.32,.42],[.09,1.25,.09],[Math.PI/2,0,0]),X(r,`sphere`,o,[.24,1.32,1.03],[.11,.11,.11]),c.left=X(r,`box`,a,[-.14,.55,0],[.13,.95,.16]),c.right=X(r,`box`,a,[.14,.55,0],[.13,.95,.16]);break;case`shielder`:{X(r,`box`,i,[0,1.15,0],[.8,.85,.46]),X(r,`sphere`,i,[0,1.68,.1],[.28,.26,.28]);let e=X(r,`box`,a,[0,1.19,.55],[1,1.45,.13]);X(e,`box`,o,[0,.18,.08],[.7,.06,.05]),X(e,`box`,o,[0,-.28,.08],[.5,.04,.05]),l=e,c.left=X(r,`box`,a,[-.3,.4,0],[.2,.8,.24]),c.right=X(r,`box`,a,[.3,.4,0],[.2,.8,.24]);break}case`wraith`:X(r,`cone`,i,[0,1,0],[1.1,1.9,1.1],[Math.PI,0,0]),X(r,`sphere`,a,[0,1.72,0],[.4,.4,.34]),X(r,`sphere`,o,[0,1.6,.26],[.17,.17,.12]),X(r,`sphere`,o,[0,1.74,.3],[.09,.09,.06]),X(r,`box`,a,[-.42,1.2,0],[.1,.5,.1],[.3,0,.3]),X(r,`box`,a,[.42,1.2,0],[.1,.5,.1],[.3,0,-.3]);break;case`summoner`:{let t=X(r,`sphere`,i,[0,1.5,0],[.6,.6,.6]);X(r,`sphere`,o,[0,1.5,.3],[.22,.22,.22]);let n=X(t,`box`,a,[0,0,0],[1.7,1.7,.05],[.4,.4,0]);n.rotation.z=.5,X(r,`cone`,a,[0,.72,0],[.5,.9,.5],[Math.PI,0,0]);for(let t=0;t<4;t+=1){let n=t/4*e;X(r,`box`,o,[Math.cos(n)*.78,1.5,Math.sin(n)*.78],[.07,.3,.07])}c.head=t;break}case`turret`:X(r,`cylinder`,a,[0,.35,0],[.9,.7,.9]),X(r,`sphere`,i,[0,1.1,0],[.55,.42,.55]),X(r,`cylinder`,a,[0,1.12,.42],[.13,.75,.13],[Math.PI/2,0,0]),X(r,`cylinder`,a,[.2,1.05,.35],[.1,.6,.1],[Math.PI/2,0,0]),X(r,`sphere`,o,[0,1.32,.3],[.16,.16,.16]);break;case`herald`:{X(r,`cone`,i,[0,1.1,0],[.9,2.1,.9],[Math.PI,0,0]),X(r,`sphere`,a,[0,1.95,0],[.32,.32,.3]);let e=X(r,`box`,o,[0,2.25,0],[.7,.05,.7]);e.rotation.x=Math.PI/2,X(r,`box`,o,[.32,1.2,0],[.07,.9,.07],[0,0,.22]),X(r,`box`,o,[-.32,1.2,0],[.07,.9,.07],[0,0,-.22]);break}case`mimic`:{let e=new Br;X(e,`box`,a,[0,1,0],[1.4,1.4,1.4]),X(e,`box`,o,[0,1,.72],[.8,.1,.02]),X(e,`box`,o,[-.42,.72,.72],[.18,.06,.02]),X(e,`box`,o,[.42,.72,.72],[.18,.06,.02]),r.add(e);let t=new Br;X(t,`sphere`,i,[0,1.05,0],[.9,.9,.9]),X(t,`cone`,a,[0,1.35,.62],[.28,.5,.28],[Math.PI/2,0,0]),X(t,`sphere`,o,[0,1.35,.48],[.12,.12,.12]),c.left=X(t,`box`,a,[-.34,.32,0],[.16,.64,.16]),c.right=X(t,`box`,a,[.34,.32,0],[.16,.64,.16]),t.visible=!1,r.add(t),u=e,d=t;break}default:X(r,`box`,i,[0,1.1,0],[.6,.9,.4]),c.left=X(r,`box`,a,[-.2,.4,0],[.16,.8,.2]),c.right=X(r,`box`,a,[.2,.4,0],[.16,.8,.2])}return{parts:c,shieldPlate:l,disguise:u,creature:d}}function Ud(t,n,r){let a=Rd(),o=zd(r.glow),s=zd(r.color),c=()=>new G(Md(`boss-halo`,()=>new Do(.72,.045,6,28)),o);switch(n.pattern){case`royal-slam`:for(let e of[-.58,0,.58])X(t,`cone`,a,[e,2.2,-.08],[.18,.58,.18]);X(t,`box`,o,[0,1.55,.5],[.76,.16,.04]);break;case`fire-nova`:X(t,`cone`,a,[-.48,2,.18],[.2,.7,.2],[.2,0,-.25]),X(t,`cone`,a,[.48,2,.18],[.2,.7,.2],[.2,0,.25]),X(t,`sphere`,s,[0,1.15,.48],[.34,.34,.34]);break;case`frost-siege`:for(let e=0;e<5;e+=1)X(t,`cone`,o,[i(-.65,.65),i(1.2,2.1),-.35],[.14,i(.45,.8),.14],[i(-.3,.3),0,i(-.3,.3)]);X(t,`sphere`,s,[0,1.7,.4],[.2,.2,.2]);break;case`storm-blink`:for(let e of[-.55,.55])X(t,`box`,o,[e,2.15,0],[.05,.9,.05],[0,0,e>0?-.35:.35]);X(t,`sphere`,s,[0,1.45,.46],[.2,.2,.2]);break;case`brood-flood`:for(let[e,n,r]of[[-.55,1,-.42],[.5,.8,-.45],[0,1.5,-.5],[.25,1.2,.42]])X(t,`sphere`,a,[e,n,r],[.3,.36,.3]);X(t,`sphere`,s,[0,1.8,.4],[.16,.16,.16]);break;case`void-collapse`:{let e=c();e.rotation.x=Math.PI/2,e.position.y=.4,e.scale.setScalar(1.25),t.add(e),X(t,`sphere`,s,[0,1.55,.5],[.28,.28,.28]);break}case`solar-lance`:{let e=c();e.rotation.x=Math.PI/2,e.position.y=2.55,t.add(e),X(t,`sphere`,s,[0,1.25,.5],[.38,.38,.38]);break}case`psi-mirror`:X(t,`sphere`,s,[0,1.95,.48],[.2,.2,.2]),X(t,`sphere`,o,[-.7,1.45,.32],[.14,.14,.14]),X(t,`sphere`,o,[.7,1.45,.32],[.14,.14,.14]);break;case`twin-arsenal`:X(t,`box`,a,[-.82,1.15,.28],[.12,1.25,.3],[0,0,.35]),X(t,`box`,a,[.82,1.15,.28],[.12,1.25,.3],[0,0,-.35]),X(t,`box`,o,[-.82,1.7,.28],[.16,.12,.34]),X(t,`box`,o,[.82,1.7,.28],[.16,.12,.34]);break;case`ashen-salvo`:for(let e of[-.42,0,.42])X(t,`cone`,a,[e,1.45,.58],[.16,.34,.16],[Math.PI/2,0,0]);X(t,`sphere`,s,[0,2,0],[.22,.22,.22]);break;case`singularity`:for(let e of[Math.PI/2,.35]){let n=c();n.rotation.x=e,n.position.y=1.3,n.scale.setScalar(1.15),t.add(n)}X(t,`sphere`,s,[0,1.3,0],[.3,.3,.3]);break;case`final-shape`:for(let n=0;n<5;n+=1){let r=n/5*e;X(t,`cone`,a,[Math.cos(r)*.6,2.15,Math.sin(r)*.6],[.13,.5,.13])}for(let e of[-.4,0,.4])X(t,`sphere`,s,[e,1.6,.48],[.12,.12,.12])}}function Wd(t,n,r){let{level:a,elite:o,boss:s}=n,c=t.archetype,l=1+.16*(a-1)+.018*Math.max(0,a-1)**1.45,u=o===2?3.4:o===1?2.1:1,d=o===2?1.55:o===1?1.25:1,f=o===2?1.32:o===1?1.16:1,p=n.mini?.62:1,m=new Br,h=new Br;m.add(h);let g=Hd(c.id,t.element,h);s&&Ud(h,s,t.element);let _=p*f*(s?s.scale:1),v=c.height*_,y=c.radius*_,b=s?1250*s.hpMult:t.hp*u*(n.mini?.4:1),x=Math.round(b*l*(n.hpMult??1)),S=Math.round((s?s.damage:t.damage)*(1+.105*(a-1))*d*(n.damageMult??1)),C=(s?s.speed:t.speed)*(1+.01*(a-1))*(n.speedMult??1),w=t.element.color,T=zd(t.element.glow),E=c.height,D=new G(Pd(),Bd());D.scale.setScalar(Math.max(.8,E*.85)),D.position.y=E*.55,D.visible=!1,m.add(D);let O=new Br,k=new W({color:329482,transparent:!0,opacity:.7}),A=new G(Nd(),k);A.scale.set(.95,.09,.01),O.add(A);let j=new W({color:w}),M=new G(Nd(),j);M.scale.set(.9,.055,.012),O.add(M),O.position.y=E+.45,O.visible=!1,m.add(O);let N=new G(Md(`shadow-plane`,()=>new wo(1,1)),new W({map:Vd(),transparent:!0,depthWrite:!1,opacity:.55}));if(N.rotation.x=-Math.PI/2,N.scale.setScalar(Math.max(1,c.radius*3.2)),N.position.y=.03,m.add(N),o>0||s){let e=new W({color:s?t.element.glow:16757575,transparent:!0,opacity:s?.85:.6,blending:2,depthWrite:!1});e.userData.ephemeral=!0;let n=new G(Md(`aura-ring`,()=>new Do(.8,.025,6,48)),e);n.rotation.x=Math.PI/2,n.position.y=.06,n.scale.setScalar(c.radius*2.4),m.add(n)}m.position.copy(n.position),m.scale.setScalar(_),r.add(m);let ee=o===2?`APEX `:o===1?`ALPHA `:``,te={id:kd++,species:t,boss:s,name:s?s.name:`${ee}${t.name}`,group:m,body:h,bar:O,barFill:M,shadow:N,flashShell:D,shieldPlate:g.shieldPlate,disguise:g.disguise,creature:g.creature,parts:g.parts,pos:n.position.clone(),vel:new V,radius:y,height:v,scale:_,hp:x,maxHp:x,overshield:t.element.trait===`ward`?Math.round(x*.3):0,maxOvershield:t.element.trait===`ward`?Math.round(x*.3):0,speed:C,damage:S,elite:o,scoreValue:Math.round((s?4200:t.threat*26)*(o===2?3:o===1?1.8:1)*(n.mini?.4:1)),isBoss:!!s,bossDef:s,mini:!!n.mini,dummy:!!n.dummy,dead:!1,selfDestructed:!1,spawnedAt:performance.now()/1e3,attackTimer:i(.4,1.4),specialTimer:i(2,4),phaseTimer:i(3,6),staggerUntil:0,slowUntil:0,freezeUntil:0,burnUntil:0,burnDps:0,poisonUntil:0,poisonDps:0,phasedUntil:0,hasteUntil:0,flashUntil:0,lastHitAt:0,revealed:c.id!==`mimic`,chargeState:`idle`,chargeTimer:0,chargeDir:new V,bob:i(0,e),facing:0,telegraphUntil:0,pendingBlink:null,hasShield:c.id===`shielder`,spawnScale:0};if(c.id===`mimic`){O.visible=!1,h.scale.setScalar(1.15);let e=new G(Nd(),T);e.scale.set(.5,.04,.02),e.position.set(0,1,.74),h.add(e)}if(s){let e=new W({color:t.element.glow});e.userData.ephemeral=!0;let n=new G(Md(`boss-crown`,()=>new Do(.5,.06,6,24)),e);n.rotation.x=Math.PI/2,n.position.y=2.35,h.add(n);let r=new ws(t.element.color,12,16,2);r.position.set(0,1.6,0),m.add(r)}return te}function Gd(e,t,n,r){return Math.atan2(n-e,r-t)}function Kd(e,t,n=1.8){return Math.abs(e.playerPos.y-t.pos.y)<=n}function qd(e,t){return e.playerPos.y<.6&&t.pos.y<1.4}function Jd(n,a,o){if(n.dead)return;let s=o.now,c=n.species.archetype;if(n.dummy){n.hp=Math.min(n.maxHp,n.hp+n.maxHp*.08*a),n.body.rotation.y+=a*.4,n.group.position.set(n.pos.x,0,n.pos.z),n.barFill.scale.x=.9*t(n.hp/n.maxHp,0,1),n.barFill.position.x=-.45*(1-t(n.hp/n.maxHp,0,1)),n.bar.visible=n.hp<n.maxHp*.999,n.bar.visible&&n.bar.quaternion.copy(o.cameraQuaternion),n.flashShell.visible=s<n.flashUntil;return}n.spawnScale=Math.min(1,n.spawnScale+a*4.2);let l=n.spawnScale<1?.65+n.spawnScale*.35:1;n.group.scale.setScalar(n.scale*l);let u=c.id===`drone`||c.id===`wraith`||c.id===`summoner`,d=u||qd(o,n)?null:o.floorRoute(n.pos,o.playerPos),f=d??o.playerPos,p=new V(f.x-n.pos.x,0,f.z-n.pos.z),m=p.length(),h=d?999:m,g=m>.001?p.clone().divideScalar(m):new V(0,0,1),_=(Gd(n.pos.x,n.pos.z,f.x,f.z)-n.facing+Math.PI*3)%e-Math.PI;n.facing+=_*Math.min(1,a*7),n.attackTimer-=a,n.specialTimer-=a,n.phaseTimer-=a,n.slowUntil=Math.max(n.slowUntil,0);let v=n.speed*o.enemySpeedMult;s<n.freezeUntil?v=0:s<n.slowUntil&&(v*=.55),s<n.hasteUntil&&(v*=1.25),n.species.element.trait===`frenzy`&&n.hp<n.maxHp*.55&&(v*=1.35),o.playerSlowAura&&m<7&&(v*=.75);let y=c.id===`drone`?2.4:c.id===`wraith`?1.1:c.id===`summoner`?.8:0;if(n.bob+=a*(u?2.2:7),n.isBoss)ff(n,a,o,g,m,v);else switch(c.behavior){case`melee`:Xd(n,a,o,g,m,v);break;case`charge`:Zd(n,a,o,g,m,v);break;case`suicide`:if(m<2.9&&Kd(o,n)){n.phaseTimer-=a;let e=1+Math.sin(s*30)*.06;n.group.scale.setScalar(n.scale*e),n.phaseTimer<=0&&(o.explodeAt(new V(n.pos.x,1,n.pos.z),4.6,n.damage,n.species.element.color,!0),o.sound(`slam`),n.dead=!0,n.selfDestructed=!0)}else Yd(n,g,v*1.15,a,o,0,u?y:0);break;case`ranged`:Qd(n,a,o,g,h,v,c.id);break;case`sniper`:ef(n,a,o,g,h,v);break;case`support`:tf(n,a,o,g,h,v);break;case`summoner`:nf(n,a,o,g,h,v,u);break;case`stationary`:m<=34&&o.lineOfSight(n.pos,o.playerPos)&&n.attackTimer<=0&&($d(n,o,1,32),n.attackTimer=1.8,o.sound(`spit`));break;case`ambush`:n.revealed?Xd(n,a,o,g,m,v):m<7.5&&(n.revealed=!0,n.disguise&&(n.disguise.visible=!1),n.creature&&(n.creature.visible=!0),n.bar.visible=!0,o.burst(new V(n.pos.x,1,n.pos.z),n.species.element.color,16,5,.5),o.sound(`roar`));break;default:Xd(n,a,o,g,m,v)}switch(n.species.element.trait){case`blink`:if(n.phaseTimer<=0&&m>8&&!n.isBoss){let e=Math.min(7,m-5);n.pos.addScaledVector(g,e),o.collide(n.pos,n.radius,n.height),o.burst(new V(n.pos.x,1,n.pos.z),n.species.element.color,18,4,.5),o.shockwave(new V(n.pos.x,0,n.pos.z),n.species.element.color,2.4,.4),n.phaseTimer=i(4,6)}break;case`chain`:n.phaseTimer<=0&&m<11&&Kd(o,n)&&(n.phaseTimer=i(5.5,7.5),o.tracer(new V(n.pos.x,1.4,n.pos.z),new V(o.playerPos.x,1.2,o.playerPos.z),n.species.element.color,.25),o.shockwave(new V(n.pos.x,.1,n.pos.z),n.species.element.color,3.4,.4),o.damagePlayer(n.damage*.55,n.species.element,n.name,n.pos),o.sound(`slam`));break;case`ward`:n.overshield<n.maxOvershield&&(n.overshield=Math.min(n.maxOvershield,n.overshield+n.maxOvershield*.035*a))}if(c.id===`wraith`&&!n.isBoss){if(s<n.phasedUntil)n.body.visible=!1,n.bar.visible=!1,n.attackTimer=Math.max(n.attackTimer,.4);else{if(!n.body.visible){n.body.visible=!0;let e=Math.min(8,Math.max(0,m-2));n.pos.addScaledVector(g,e),o.collide(n.pos,n.radius,n.height),o.burst(new V(n.pos.x,1.2,n.pos.z),n.species.element.color,22,6,.55),o.sound(`phase`)}n.phaseTimer<=0&&m>4&&(n.phasedUntil=s+1.5,n.phaseTimer=i(5,7),n.body.visible=!1)}}s<n.burnUntil&&n.burnDps>0&&(n.hp-=n.burnDps*a,Math.random()<a*8&&o.burst(new V(n.pos.x,i(.5,n.height),n.pos.z),16742958,1,1.4,.4)),s<n.poisonUntil&&n.poisonDps>0&&(n.hp-=n.poisonDps*a,Math.random()<a*5&&o.burst(new V(n.pos.x,i(.5,n.height),n.pos.z),12123964,1,1.2,.5)),n.hp<=0&&!n.dead&&(n.hp=0,n.dead=!0,n.selfDestructed=!1);let b=n.vel.lengthSq()>.02,x=b?Math.sin(s*10+n.bob):0;n.parts.left&&(n.parts.left.rotation.x=x*.6),n.parts.right&&(n.parts.right.rotation.x=-x*.6);let S=u?Math.sin(s*2.4+n.bob)*.16:Math.abs(Math.sin(s*9+n.bob))*.05;n.body.position.y=S,n.body.rotation.y=n.facing,n.body.rotation.z=b?Math.sin(s*9+n.bob)*.03:0,u&&(n.pos.y=r(n.pos.y,y,3,a)),n.group.position.x=n.pos.x,n.group.position.y=n.pos.y,n.group.position.z=n.pos.z,n.shadow.position.y=-n.pos.y/n.scale+.03/n.scale;let C=Math.max(1,n.maxHp+n.maxOvershield),w=t((n.hp+n.overshield)/C,0,1);n.barFill.scale.x=.9*w,n.barFill.position.x=-.45*(1-w);let T=!n.isBoss&&n.revealed&&(w<.999||n.overshield>0)&&s>n.telegraphUntil;n.bar.visible=T,T&&n.bar.quaternion.copy(o.cameraQuaternion),n.flashShell.visible=s<n.flashUntil,n.shieldPlate&&n.hp<n.maxHp*.5&&(n.shieldPlate.visible=!1,n.hasShield=!1)}function Yd(e,t,n,i,a,o=0,s=0){if(n<=0){if(e.vel.set(0,0,0),s<=0){let t=qd(a,e)?0:a.floorHeightAt(e.pos.x,e.pos.z,e.pos.y);e.pos.y=t>e.pos.y?t:r(e.pos.y,t,12,i)}return}let c=t.clone().multiplyScalar(n*i);if(o!==0&&(c.x+=-t.z*o*n*i,c.z+=t.x*o*n*i),e.pos.x+=c.x,e.pos.z+=c.z,s>0)e.pos.y=r(e.pos.y,s,3,i);else{let t=qd(a,e)?0:a.floorHeightAt(e.pos.x,e.pos.z,e.pos.y);e.pos.y=t>e.pos.y?t:r(e.pos.y,t,12,i)}a.collide(e.pos,e.radius,e.height),e.vel.copy(c).divideScalar(Math.max(i,1e-4))}function Xd(e,t,n,r,i,a){i>e.radius+1.5||!Kd(n,e)?Yd(e,r,a,t,n,e.species.archetype.id===`sprinter`?Math.sin(n.now*1.3+e.id)*.55:0,0):(e.vel.set(0,0,0),e.attackTimer<=0&&(e.attackTimer=e.species.archetype.id===`sprinter`?.85:1.25,n.damagePlayer(e.damage,e.species.element,e.name,e.pos,e.species.archetype.id===`brute`?7:2.5),n.burst(new V(n.playerPos.x,1.1,n.playerPos.z),e.species.element.color,8,3,.35)))}function Zd(e,t,n,r,a,o){e.chargeState===`windup`?(e.chargeTimer-=t,e.vel.set(0,0,0),e.chargeTimer<=0&&(e.chargeState=`dash`,e.chargeTimer=.42,e.chargeDir.copy(r),n.sound(`charge`))):e.chargeState===`dash`?(e.chargeTimer-=t,e.pos.addScaledVector(e.chargeDir,22*t),n.collide(e.pos,e.radius,e.height),n.burst(new V(e.pos.x,.4,e.pos.z),e.species.element.color,2,2,.3),a<2.6&&e.attackTimer<=0&&Kd(n,e)&&(e.attackTimer=1.4,n.damagePlayer(e.damage*1.25,e.species.element,e.name,e.pos,8)),e.chargeTimer<=0&&(e.chargeState=`idle`,e.attackTimer=1.2)):(a>3.2?Yd(e,r,o,t,n,0,0):e.vel.set(0,0,0),a<17&&a>5&&n.lineOfSight(e.pos,n.playerPos)&&e.phaseTimer<=0&&(e.chargeState=`windup`,e.chargeTimer=.85,e.phaseTimer=i(4.5,6.5),e.telegraphUntil=n.now+1.6,n.tracer(new V(e.pos.x,1,e.pos.z),new V(n.playerPos.x,1,n.playerPos.z),e.species.element.color,.85),n.sound(`charge`)))}function Qd(e,t,n,r,i,a,o){let s=o===`drone`?13:16;if(i>s+3)Yd(e,r,a,t,n,0,o===`drone`?2.4:0);else if(i<s-5)Yd(e,r.clone().multiplyScalar(-1),a*.8,t,n,0,o===`drone`?2.4:0);else{let r=Math.sin(n.now*.9+e.id)*.7;Yd(e,new V(0,0,0),a*.6,t,n,r,o===`drone`?2.4:0)}e.attackTimer<=0&&i<30&&n.lineOfSight(e.pos,n.playerPos)&&($d(e,n,o===`drone`?2:1,o===`drone`?30:17),e.attackTimer=o===`drone`?1.5:o===`spitter`?2.1:2.4,n.sound(`spit`))}function $d(e,t,n,r){let i=new V(e.pos.x,Math.max(.6,e.pos.y+e.height*.62),e.pos.z),a=t.playerPos.clone().setY(t.playerPos.y+1.05);for(let o=0;o<n;o+=1)t.spawnEnemyShot(i,a,e.damage,e.species.element,{speed:r})}function ef(e,t,n,r,i,a){if(e.chargeState===`windup`)e.vel.set(0,0,0),e.chargeTimer-=t,e.chargeTimer<=0&&(e.chargeState=`idle`,!e.dead&&n.playerAlive&&n.lineOfSight(e.pos,n.playerPos)&&(n.damagePlayer(e.damage*1.4,e.species.element,e.name,e.pos),n.tracer(new V(e.pos.x,e.height*.8,e.pos.z),new V(n.playerPos.x,1.2,n.playerPos.z),16765136,.18)));else if(i<18?Yd(e,r.clone().multiplyScalar(-1),a,t,n,0,0):i>30?Yd(e,r,a*.7,t,n,0,0):e.vel.set(0,0,0),e.phaseTimer<=0&&n.lineOfSight(e.pos,n.playerPos)){e.phaseTimer=3.8,e.telegraphUntil=n.now+1.1;let t=new V(e.pos.x,e.height*.8,e.pos.z),r=new V(n.playerPos.x,1.2,n.playerPos.z);n.tracer(t,r,16731501,1.05),n.tracer(t,r,16765136,.08),n.sound(`charge`),e.chargeState=`windup`,e.chargeTimer=1.08}}function tf(e,t,n,r,i,a){if(i>15?Yd(e,r,a,t,n,0,0):i<9?Yd(e,r.clone().multiplyScalar(-1),a,t,n,0,0):Yd(e,new V(0,0,0),a*.5,t,n,0,0),e.specialTimer<=0){e.specialTimer=2.6;let t=0;for(let r of n.enemies)r.dead||r===e||Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<9&&(n.healEnemy(r,r.maxHp*.06),r.hasteUntil=n.now+2.4,t+=1);t>0&&(n.shockwave(new V(e.pos.x,.1,e.pos.z),e.species.element.color,9,.7),n.sound(`heal`))}e.attackTimer<=0&&i<24&&($d(e,n,1,20),e.attackTimer=2.8)}function nf(e,t,n,r,a,o,s){a>22?Yd(e,r,o,t,n,0,s?.8:0):a<12?Yd(e,r.clone().multiplyScalar(-1),o*.8,t,n,0,s?.8:0):Yd(e,new V(0,0,0),o*.4,t,n,0,s?.8:0),e.specialTimer<=0&&(e.specialTimer=5.2,n.spawnMinion(e.species.element,new V(e.pos.x+i(-2,2),0,e.pos.z+i(-2,2)),0),n.spawnMinion(e.species.element,new V(e.pos.x+i(-2,2),0,e.pos.z+i(-2,2)),0),n.shockwave(new V(e.pos.x,.1,e.pos.z),e.species.element.color,4,.5),n.sound(`roar`))}function rf(e){return new V(e.pos.x,Math.max(.8,e.height*.55),e.pos.z)}function af(t,n,r,i,a=.35){let o=rf(t),s=t.species.element;for(let c=0;c<r;c+=1){let l=c/r*e+n.now*.3,u=new V(t.pos.x+Math.cos(l)*12,1.2,t.pos.z+Math.sin(l)*12);n.spawnEnemyShot(o,u,t.damage*a,s,{speed:i})}n.shockwave(new V(t.pos.x,.1,t.pos.z),s.color,7,.45)}function of(e,t,n,r,i,a=.4){let o=rf(e),s=e.species.element,c=t.playerPos.clone().setY(1.2),l=Math.atan2(c.x-o.x,c.z-o.z);for(let c=0;c<n;c+=1){let u=l+(n===1?0:(c/(n-1)-.5)*(r*Math.PI/180)),d=new V(o.x+Math.sin(u)*20,1.2,o.z+Math.cos(u)*20);t.spawnEnemyShot(o,d,e.damage*a,s,{speed:i})}}function sf(e,t,n,r=.65){let i=e.species.element;t.shockwave(new V(e.pos.x,.1,e.pos.z),i.glow,n,.65),t.burst(new V(e.pos.x,.5,e.pos.z),i.color,26,8,.6),Math.hypot(t.playerPos.x-e.pos.x,t.playerPos.z-e.pos.z)<n+1&&Kd(t,e,2.2)&&t.damagePlayer(e.damage*r,i,e.name,e.pos,10)}function cf(e,t,n){t.spawnAdds(e.pos,e.species.element,n),t.shockwave(new V(e.pos.x,.1,e.pos.z),e.species.element.color,5,.5)}function lf(e,t,n){t.burst(new V(e.pos.x,1.4,e.pos.z),e.species.element.color,22,7,.55),e.pos.copy(n),t.collide(e.pos,e.radius,e.height),t.burst(new V(e.pos.x,1.4,e.pos.z),e.species.element.glow,22,7,.55)}function uf(e,t,n,r){let i=Math.max(0,Math.min(9,r-2.5));e.pos.addScaledVector(n,i),t.collide(e.pos,e.radius,e.height),t.burst(new V(e.pos.x,.4,e.pos.z),e.species.element.color,20,6,.5),r<12&&Kd(t,e,2.2)&&t.damagePlayer(e.damage*.8,e.species.element,e.name,e.pos,10)}function df(e,t,n,r){let a=new V(0,0,-1).applyQuaternion(t.cameraQuaternion).setY(0);a.lengthSq()<.01&&a.set(0,0,-1),a.normalize();let o=new V(-a.z,0,a.x),s=n===`void`?i(-.6,.6):i(-1.05,1.05),c=a.clone().multiplyScalar(Math.cos(s)).addScaledVector(o,Math.sin(s)).normalize(),l=n===`void`?i(9,11):i(7,10),u=t.playerPos.clone().addScaledVector(c,l);u.y=0,e.pendingBlink={position:u,at:t.now+(r?.65:.85),burstAt:0,kind:n,enraged:r,blinked:!1},e.telegraphUntil=t.now+1.55,t.shockwave(u.clone().setY(.08),e.species.element.glow,4,.8),t.burst(u.clone().setY(.45),e.species.element.color,12,2,.8),t.tracer(new V(e.pos.x,1.4,e.pos.z),u.clone().setY(1.4),e.species.element.color,.8),t.sound(`phase`)}function ff(t,n,r,a,o,s){let c=t.species.element,l=t.bossDef?.pattern??`royal-slam`,u=t.hp<t.maxHp*.5,d=s*(u?1.3:1);if(t.pendingBlink){let i=t.pendingBlink;t.vel.set(0,0,0);let a=(Math.atan2(r.playerPos.x-t.pos.x,r.playerPos.z-t.pos.z)-t.facing+Math.PI*3)%e-Math.PI;if(t.facing+=a*Math.min(1,n*8),!i.blinked){r.now>=i.at&&(lf(t,r,i.position),i.blinked=!0,i.burstAt=r.now+(i.enraged?.45:.6),r.shockwave(new V(t.pos.x,.1,t.pos.z),c.color,5,.5));return}if(r.now<i.burstAt)return;t.pendingBlink=null,i.kind===`storm`?(af(t,r,i.enraged?18:14,20,.28),of(t,r,3,24,22,.32)):(of(t,r,i.enraged?7:5,26,18,.35),af(t,r,10,14,.22)),r.sound(`roar`);return}let f=t.radius+2.2,p=l===`frost-siege`||l===`brood-flood`||l===`solar-lance`||l===`psi-mirror`||l===`ashen-salvo`||l===`singularity`||l===`final-shape`,m=p?l===`solar-lance`?15:l===`ashen-salvo`?14:12:f;if(o>m+.6?Yd(t,a,d,n,r,Math.sin(r.now*.6)*.15,0):p&&o<m-3?Yd(t,a.clone().multiplyScalar(-1),d*.8,n,r,0,0):t.vel.set(0,0,0),o<f&&t.attackTimer<=0&&Kd(r,t,2.2)&&(t.attackTimer=u?.9:1.2,r.damagePlayer(t.damage,c,t.name,t.pos,9),r.shockwave(new V(t.pos.x,.1,t.pos.z),c.color,3.6,.35),r.sound(`slam`)),t.specialTimer<=0)switch(t.specialTimer=u?2.1:2.9,t.telegraphUntil=r.now+.55,r.sound(`roar`),l){case`royal-slam`:Math.random()<.55?(sf(t,r,u?13:10,.9),r.sound(`slam`)):cf(t,r,u?4:3);break;case`fire-nova`:af(t,r,u?18:14,14,.35),of(t,r,3,14,23,.5),Math.random()<.5&&uf(t,r,a,o);break;case`frost-siege`:of(t,r,u?9:7,58,17,.45),af(t,r,10,9,.3),o<11&&sf(t,r,9,.45);break;case`storm-blink`:df(t,r,`storm`,u);break;case`brood-flood`:cf(t,r,u?4:2),af(t,r,8,11,.25),of(t,r,4,24,14,.3);break;case`void-collapse`:df(t,r,`void`,u);break;case`solar-lance`:of(t,r,5,5,38,.8),af(t,r,u?20:14,19,.25);break;case`psi-mirror`:cf(t,r,2),af(t,r,12,16,.3),t.overshield=Math.min(t.maxOvershield,t.overshield+t.maxHp*.06),r.sound(`phase`);break;case`twin-arsenal`:Math.random()<.5?uf(t,r,a,o):(af(t,r,u?16:12,22,.4),of(t,r,3,18,25,.35));break;case`ashen-salvo`:of(t,r,u?7:5,22,18,.5),af(t,r,10,12,.25);break;case`singularity`:r.pullPlayer(t.pos,9),af(t,r,u?20:16,20,.35),sf(t,r,8,.5);break;case`final-shape`:{let e=Math.floor(r.now/1.7)%4;e===0?(sf(t,r,u?13:10,.7),cf(t,r,2)):e===1?of(t,r,8,30,24,.4):e===2?(af(t,r,20,16,.3),r.pullPlayer(t.pos,5)):(uf(t,r,a,o),lf(t,r,new V(r.playerPos.x+i(-5,5),0,r.playerPos.z+i(-5,5)))),u&&t.hp<t.maxHp*.35&&(r.healEnemy(t,t.maxHp*.03),r.sound(`heal`));break}}if(c.trait===`blink`&&l!==`storm-blink`&&l!==`void-collapse`&&t.phaseTimer<=0){t.phaseTimer=4.5;let e=Math.max(0,o-6);t.pos.addScaledVector(a,Math.min(8,e)),r.collide(t.pos,t.radius,t.height),r.burst(new V(t.pos.x,1.4,t.pos.z),c.color,26,7,.6),r.shockwave(new V(t.pos.x,.1,t.pos.z),c.color,4,.5)}c.trait===`ward`&&(t.overshield=Math.min(t.maxOvershield,t.overshield+t.maxOvershield*.01*n))}function pf(e,t){e.dead=!0,t.remove(e.group),e.group.traverse(e=>{if(!(e instanceof G))return;let t=e.material;if(Array.isArray(t))for(let e of t)e.userData.ephemeral&&e.dispose();else t.userData.ephemeral&&t.dispose()});let n=e.bar.children.map(e=>e instanceof G?e.material:null);for(let e of n)e&&!Array.isArray(e)&&e.dispose();e.shadow.material instanceof $i&&e.shadow.material.dispose()}var mf={iron:{label:`IRON SIGHTS`,zoom:.1,thermal:!1},holo:{label:`HOLO SIGHT`,zoom:.22,thermal:!1},thermal:{label:`HEAT SCANNER`,zoom:.4,thermal:!0},sniper:{label:`PRECISION SCOPE`,zoom:.62,thermal:!1}},hf=1.68,gf=7.3,_f=24,vf=8.2,yf=21,bf=.16,xf=2.3,Sf=2.4;function Cf(e,t){let n=new U(e);return n.multiplyScalar(t),n.getHex()}function wf(e){return e?e.fx?new Ro({color:e.base,metalness:e.metalness,roughness:e.roughness,clearcoat:1,clearcoatRoughness:e.rarity===`Mythic`?.04:.12,reflectivity:.8,emissive:e.base,emissiveIntensity:e.fx===`gold`?.34:e.rarity===`Mythic`?.18:.16}):new q({color:e.base,metalness:e.metalness,roughness:e.roughness}):new q({color:1777189,metalness:.85,roughness:.38})}function Tf(e){return e?new q({color:Cf(e.base,.34),metalness:Math.min(1,e.metalness+.1),roughness:Math.min(1,e.roughness+.14)}):new q({color:921621,metalness:.7,roughness:.55})}function Ef(e,t){return new q({color:Cf(t?.accent??1119e3,.32),emissive:new U(t?.accent??e),emissiveIntensity:t?.emissive??1.4,metalness:t?Math.min(1,t.metalness+.15):.5,roughness:t?Math.max(.08,t.roughness*.7):.3})}function Df(e){return new W({color:e})}function Of(e,t=.72){return new W({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1})}var kf=null;function Af(){if(kf)return kf;let e=document.createElement(`canvas`);e.width=32,e.height=32;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,`rgba(255,255,255,1)`),e.addColorStop(.35,`rgba(255,255,255,0.8)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.fillRect(0,0,32,32)}return kf=new co(e),kf}function jf(){return{pulses:[],spins:[],floats:[],orbits:[],particles:null}}function Mf(e,t,n,r,i=0){e.pulses.push({material:t,baseEmissive:t instanceof q?t.emissiveIntensity:0,baseOpacity:t.opacity,amplitude:n,speed:r,phase:i})}function Nf(e,t,n,r,i,a=[Math.PI/2,0,0],o=Math.PI*2){let s=new G(new Do(r,i,8,40,o),t);return s.position.set(...n),s.rotation.set(...a),e.add(s),s}function Pf(e,t,n,r){let i=new G(new Eo(r,16,12),t);return i.position.set(...n),e.add(i),i}function Ff(e,t,n,r){if(r<=0)return null;let a=new Float32Array(r*3),o=new Float32Array(r*3),s=new U(t.accent),c=new U(16777215),l=[];for(let e=0;e<r;e+=1){let t={phase:i(0,Math.PI*2),radius:i(.09,.28),depth:i(.08,.34),rise:i(.03,.13),speed:i(.32,.9),y:i(-.13,.16)};l.push(t);let r=e%5==0?c:s;o[e*3]=r.r,o[e*3+1]=r.g,o[e*3+2]=r.b,a[e*3]=n.x+Math.cos(t.phase)*t.radius,a[e*3+1]=n.y+t.y,a[e*3+2]=n.z+Math.sin(t.phase)*t.depth}let u=new Ui;u.setAttribute(`position`,new Oi(a,3)),u.setAttribute(`color`,new Oi(o,3));let d=new ao(u,new eo({size:t.rarity===`Mythic`?.014:.01,map:Af(),vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,blending:2,sizeAttenuation:!0}));return d.frustumCulled=!1,d.renderOrder=2,e.add(d),{points:d,positions:a,center:n,seeds:l}}function Z(e,t,n,r,i=[0,0,0]){let a=new G(new K(...r),t);return a.position.set(...n),a.rotation.set(...i),e.add(a),a}function If(e,t,n,r,i,a=[Math.PI/2,0,0]){let o=new G(new mo(r,r,i,12),t);return o.position.set(...n),o.rotation.set(...a),e.add(o),o}function Lf(e){switch(e){case`smg`:return{halfWidth:.085,halfHeight:.09,centerZ:-.12,length:.5};case`shotgun`:return{halfWidth:.095,halfHeight:.08,centerZ:-.1,length:.58};case`rifle`:return{halfWidth:.07,halfHeight:.075,centerZ:-.16,length:.8};case`beam`:return{halfWidth:.09,halfHeight:.1,centerZ:-.1,length:.5};case`cannon`:return{halfWidth:.14,halfHeight:.14,centerZ:-.34,length:.7};case`launcher`:return{halfWidth:.13,halfHeight:.13,centerZ:-.25,length:.9};case`bow`:return{halfWidth:.045,halfHeight:.17,centerZ:-.2,length:.56};case`blade`:return{halfWidth:.07,halfHeight:.08,centerZ:-.05,length:.42};default:return{halfWidth:.065,halfHeight:.065,centerZ:-.12,length:.36}}}function Rf(e,t,n,r,i,a){let o=t.fx,s=Of(t.accent,.4),c=Of(t.base,.24),l=Of(16777215,.28),u=Of(t.accent,.76);Mf(n,r,.18,1.7),Mf(n,s,.16,1.9,.6),Mf(n,c,.12,1.1,2.1);let d=a.halfWidth+.002,f=a.centerZ,p=Math.min(.34,Math.max(.2,a.length*.66));for(let t of[-1,1])Z(e,s,[t*d,0,f],[.005,.014,p]),Z(e,r,[t*d,-.012,f],[.006,.004,p*.72]),Z(e,c,[t*a.halfWidth*.72,-a.halfHeight*.62,f+.02],[.004,.007,p*.4]);Z(e,r,[0,a.halfHeight+.003,f],[.02,.005,p*.66]);for(let t=0;t<3;t+=1)Z(e,c,[0,a.halfHeight+.004,f-p*.3+t*p*.3],[Math.min(.09,a.halfWidth*1.4),.004,.006]);if(t.fx===`gold`){Z(e,r,[0,a.halfHeight+.006,f],[Math.min(.1,a.halfWidth*1.4),.006,p*.52]);for(let t of[-1,1])Z(e,r,[t*d,-.01,f],[.006,.022,p*.5])}let m=Nf(e,s,[0,.01,i.z+.11],Math.max(a.halfWidth,a.halfHeight)+.008,.008,[0,0,0]);n.spins.push({object:m,axis:`z`,base:m.rotation.z,speed:1.15});let h=Pf(e,u,[0,.105,.07],.012);n.floats.push({object:h,baseY:h.position.y,amplitude:.005,speed:2.2,phase:.4});let g=a.halfWidth<.06?1:Math.min(1.9,Math.max(1,Math.max(a.halfWidth,a.halfHeight)/.075)),_=e.children.length,v=(t,r,i,a,o=s)=>{let c=Nf(e,o,[0,.015,t],r,.0065,[0,0,0],i);return n.spins.push({object:c,axis:`z`,base:c.rotation.z,speed:a}),c},y=(t,r=.026,i=0)=>{let a=Z(e,t,[0,.02,-.24],[r,r,r]);return n.orbits.push({object:a,center:new V(0,.035,-.22),radius:.13+r,depth:.13+r,rise:.045,spin:.7+i*.13,phase:i}),a};switch(o){case`solar`:{v(-.42,.085,Math.PI*1.65,.75),v(-.32,.062,Math.PI*1.9,-1.05);for(let t=0;t<3;t+=1){let i=Z(e,r,[0,.095,-.12-t*.11],[.15-t*.015,.008,.03]);i.rotation.z=(t-1)*.24,n.spins.push({object:i,axis:`z`,base:i.rotation.z,speed:t%2==0?.28:-.34})}let t=Pf(e,l,[0,.09,-.26],.011);Mf(n,l,.18,2.4,1.2),n.floats.push({object:t,baseY:t.position.y,amplitude:.008,speed:2.6,phase:.2});break}case`void`:{let t=Nf(e,s,[0,.015,-.35],.11,.007,[.45,.2,0],Math.PI*1.55),r=Nf(e,c,[0,.015,-.24],.13,.005,[-.35,.8,0],Math.PI*1.7);n.spins.push({object:t,axis:`y`,base:t.rotation.y,speed:.6}),n.spins.push({object:r,axis:`z`,base:r.rotation.z,speed:-.45}),y(s,.024,.4),y(c,.018,2.2),y(l,.014,4.1),Z(e,c,[0,.085,-.33],[.12,.006,.2]);break}case`blood`:{for(let t=0;t<3;t+=1){let r=Z(e,s,[-.07+t*.07,.035,-.25],[.009,.012,.42]);r.rotation.z=(t-1)*.25,n.floats.push({object:r,baseY:r.position.y,amplitude:.004,speed:1.5+t*.2,phase:t})}let t=Pf(e,u,[0,-.055,-.26],.03);Mf(n,u,.28,2.8,.9),n.floats.push({object:t,baseY:t.position.y,amplitude:.008,speed:2.4,phase:.6}),v(-.25,.11,Math.PI*1.35,.35,c);break}case`aurora`:{let t=[s,c,l];for(let r=0;r<3;r+=1){let i=Nf(e,t[r],[0,.015,-.22-r*.07],.115+r*.014,.0055,[.2+r*.35,.1*r,.2],Math.PI*1.45);n.spins.push({object:i,axis:r===1?`y`:`z`,base:i.rotation[r===1?`y`:`z`],speed:r%2==0?.5:-.68})}Z(e,c,[0,.09,-.3],[.14,.006,.3]),y(s,.018,1.2);break}case`gilded`:{v(-.43,.075,Math.PI*2,.5),v(-.29,.1,Math.PI*1.7,-.38);for(let t=0;t<4;t+=1){let n=Z(e,r,[.065,.02,-.14-t*.09],[.012,.045,.018]);n.rotation.z=t%2==0?.5:-.5}let t=Pf(e,l,[0,.1,-.2],.02);Mf(n,l,.16,2,2.2),n.spins.push({object:t,axis:`y`,base:0,speed:1.2}),y(s,.014,3.1);break}case`plasma`:{let t=Pf(e,u,[0,.08,-.27],.042);Mf(n,u,.32,3.1,1.4),n.floats.push({object:t,baseY:t.position.y,amplitude:.009,speed:2.8,phase:.9}),v(-.27,.115,Math.PI*1.8,.8,c),v(-.27,.075,Math.PI*2,-1.1,l),y(s,.022,.5),y(s,.018,2.5),y(l,.014,4.4);break}case`jade`:{for(let t=0;t<4;t+=1){let r=Z(e,t%2==0?s:c,[.085,.055-t*.015,-.13-t*.1],[.012,.028,.075]);r.rotation.z=t%2==0?.45:-.45,n.floats.push({object:r,baseY:r.position.y,amplitude:.003,speed:1.2+t*.18,phase:t*1.7})}v(-.36,.095,Math.PI*1.6,.42);let t=Pf(e,l,[0,.09,-.19],.019);Mf(n,l,.14,1.8,2.7),n.floats.push({object:t,baseY:t.position.y,amplitude:.006,speed:2.1,phase:.2});break}case`stars`:{for(let t=0;t<5;t+=1){let r=Pf(e,t%3==0?l:s,[.06*Math.sin(t*1.7),.075,-.12-t*.085],t%3==0?.009:.006);n.floats.push({object:r,baseY:r.position.y,amplitude:.008,speed:1.4+t*.2,phase:t*1.3})}let t=Z(e,c,[.015,.077,-.25],[.008,.004,.26]);t.rotation.z=.5;let r=Z(e,c,[-.015,.077,-.28],[.008,.004,.24]);r.rotation.z=-.65,v(-.3,.12,Math.PI*1.5,.3,c),y(l,.012,1.8);break}case`gold`:{v(-.44,.082,Math.PI*2,.7,l),v(-.34,.11,Math.PI*1.75,-.55,s),v(-.22,.135,Math.PI*1.4,.4,c);for(let t=0;t<4;t+=1){let i=Z(e,r,[0,.11,-.15-t*.075],[.12-t*.015,.008,.025]);i.rotation.z=(t%2==0?1:-1)*.55,n.spins.push({object:i,axis:`z`,base:i.rotation.z,speed:t%2==0?.28:-.3})}let t=Pf(e,l,[0,.08,-.28],.019);Mf(n,l,.2,2.6,1.1),n.floats.push({object:t,baseY:t.position.y,amplitude:.007,speed:2.2,phase:.8}),y(l,.017,.3),y(s,.014,2.8);break}case`ice`:{for(let t=0;t<5;t+=1){let r=t/5*Math.PI*2,i=Z(e,t%2==0?l:s,[Math.cos(r)*.14,.045+Math.sin(r)*.08,-.28-t%2*.06],[.014,.07,.024]);i.rotation.z=r,n.orbits.push({object:i,center:new V(0,.04,-.28),radius:.14,depth:.09,rise:.045,spin:.38+t*.08,phase:r})}v(-.3,.115,Math.PI*1.7,-.5,c);let t=Pf(e,l,[0,.075,-.27],.018);Mf(n,l,.15,2,1.6),n.floats.push({object:t,baseY:t.position.y,amplitude:.006,speed:2.4,phase:.4});break}case`glitch`:{for(let t=0;t<4;t+=1){let r=Z(e,t%2==0?s:l,[.02*(t%3-1),.095-t*.028,-.2-t*.075],[.13-t*.015,.008,.022]);r.rotation.x=(t-1)*.08,n.floats.push({object:r,baseY:r.position.y,amplitude:.006,speed:1.8+t*.5,phase:t*2.3})}v(-.33,.095,Math.PI*1.25,.9),v(-.2,.12,Math.PI*1.15,-1.2,c),y(s,.024,.7),y(l,.016,2.9),y(c,.02,5.2);let t=Pf(e,l,[.05,.07,-.36],.007);Mf(n,l,.3,4.2,2.5),n.orbits.push({object:t,center:new V(0,.04,-.26),radius:.2,depth:.16,rise:.06,spin:1.5,phase:1.4});break}}let b=Ff(e,t,new V(0,.035,Math.min(-.16,i.z+.16)),pe(t));if(b&&(n.particles=b),g>1.001){let t=new Br;for(t.scale.setScalar(g);e.children.length>_;){let n=e.children[_];e.remove(n),t.add(n)}e.add(t)}}function zf(e,t){let n=new Br,r=wf(t),i=Tf(t),a=t?.accent??e.accent,o=Ef(e.accent,t),s=Df(a),c=new V(0,0,-.62),l=null;switch(e.model){case`pistol`:Z(n,r,[0,0,-.12],[.13,.13,.36]),Z(n,i,[0,-.15,.04],[.11,.24,.14],[.22,0,0]),Z(n,o,[0,.05,-.2],[.11,.03,.16]),If(n,i,[0,.005,-.36],.045,.18),Z(n,s,[0,.068,-.1],[.03,.018,.05]),c.set(0,.005,-.46);break;case`smg`:Z(n,r,[0,0,-.12],[.17,.18,.5]),Z(n,i,[0,-.17,.02],[.12,.26,.16],[.1,0,0]),Z(n,i,[0,-.2,-.14],[.1,.3,.12]),If(n,i,[0,.01,-.44],.045,.22),Z(n,o,[.09,.02,-.12],[.015,.04,.3]),Z(n,o,[-.09,.02,-.12],[.015,.04,.3]),Z(n,i,[0,.13,.08],[.05,.06,.16]),c.set(0,.01,-.58);break;case`shotgun`:Z(n,r,[0,0,-.1],[.19,.16,.58]),If(n,i,[-.045,.035,-.49],.045,.62),If(n,i,[.045,.035,-.49],.045,.62),Z(n,i,[0,-.11,-.22],[.15,.12,.26]),Z(n,o,[0,-.04,-.24],[.16,.03,.2]),Z(n,i,[0,-.1,.22],[.12,.18,.26],[-.2,0,0]),c.set(0,.035,-.8);break;case`rifle`:Z(n,r,[0,0,-.16],[.14,.15,.8]),If(n,i,[0,.02,-.66],.038,.35),Z(n,i,[0,-.16,.03],[.1,.24,.16],[.15,0,0]),Z(n,i,[0,-.14,-.1],[.09,.19,.1]),If(n,o,[0,.13,-.02],.045,.28),Z(n,i,[0,.14,.14],[.11,.05,.18]),Z(n,o,[0,.02,-.44],[.15,.02,.18]),c.set(0,.02,-.86);break;case`beam`:Z(n,r,[0,0,-.1],[.18,.2,.5]),If(n,i,[0,.01,-.44],.09,.24),If(n,o,[0,.01,-.5],.055,.24),Z(n,s,[0,.02,-.56],[.05,.05,.06]);for(let e=0;e<3;e+=1)Z(n,o,[.1,.02,-.12+e*.11],[.02,.16,.02]);Z(n,i,[0,-.17,.04],[.1,.22,.14],[.16,0,0]),c.set(0,.01,-.64);break;case`cannon`:If(n,r,[0,0,-.34],.14,.7),If(n,i,[0,0,-.72],.17,.14),If(n,o,[0,0,-.58],.16,.05),Z(n,i,[0,-.19,.02],[.13,.3,.2],[.2,0,0]),Z(n,o,[.11,.06,-.2],[.02,.08,.24]),Z(n,s,[0,.14,-.18],[.06,.04,.14]),c.set(0,0,-.82);break;case`launcher`:If(n,r,[0,0,-.25],.13,.9),If(n,i,[0,0,-.68],.17,.12),Z(n,i,[0,-.18,.05],[.12,.24,.16],[.15,0,0]),Z(n,i,[0,.16,-.08],[.08,.08,.32]),Z(n,o,[.12,.02,-.3],[.02,.16,.1]),Z(n,s,[0,.02,-.76],[.06,.06,.06]),c.set(0,0,-.8);break;case`bow`:{Z(n,r,[0,0,-.2],[.09,.34,.56]);let e=Z(n,o,[0,.36,-.16],[.06,.56,.1]);e.rotation.z=-.38;let t=Z(n,o,[0,-.34,-.16],[.06,.5,.1]);t.rotation.z=.38,Z(n,s,[0,.02,-.02],[.018,.92,.018]),Z(n,s,[0,.02,-.44],[.03,.03,.3]),Z(n,i,[0,-.14,.04],[.09,.24,.13],[.16,0,0]),If(n,o,[0,.02,-.3],.06,.2,[Math.PI/2,0,0]),c.set(0,.02,-.7),n.scale.setScalar(.58);break}case`lightning`:{If(n,i,[0,.02,-.22],.042,.68,[0,0,0]),If(n,r,[0,.02,-.22],.024,.64,[0,0,0]),Z(n,i,[0,-.27,-.22],[.11,.05,.11]),Pf(n,s,[0,.37,-.22],.075);let e=Nf(n,o,[0,.37,-.22],.135,.009,[0,0,0],Math.PI*1.45);e.rotation.z=.35;for(let e=0;e<3;e+=1){let t=Z(n,e===1?r:o,[.07-e*.04,.5+e*.035,-.22],[.11-e*.02,.012,.012]);t.rotation.z=(e-1)*.45}n.rotation.z=-.04,n.scale.setScalar(.9),c.set(0,.37,-.22);break}case`blade`:{Z(n,r,[0,0,-.05],[.14,.16,.42]),Z(n,i,[0,-.16,.06],[.1,.22,.13],[.18,0,0]);let e=new Br;e.position.set(0,.03,-.36),e.rotation.y=Math.PI/2;for(let t=0;t<4;t+=1){let n=Z(e,o,[Math.cos(t/4*Math.PI*2)*.2,0,Math.sin(t/4*Math.PI*2)*.2],[.28,.03,.08]);n.rotation.y=-(t/4)*Math.PI*2}If(e,s,[0,0,0],.05,.12,[0,0,Math.PI/2]),n.add(e),l=e,c.set(0,.03,-.48);break}}if(t&&e.model!==`lightning`&&!t.fx)switch(t.finish){case`STRIPED`:for(let e=0;e<3;e+=1)Z(n,s,[-.075+e*.075,.085,-.32],[.014,.014,.36]);break;case`CIRCUIT`:for(let e=0;e<3;e+=1)Z(n,s,[-.075+e*.075,.085,-.32],[.014,.014,.36]);Z(n,s,[0,.085,-.2],[.17,.012,.012]),Z(n,s,[0,.085,-.44],[.17,.012,.012]);break;case`VEINED`:for(let e=0;e<3;e+=1){let t=Z(n,s,[-.06+e*.06,.02,-.3],[.012,.012,.4]);t.rotation.z=(e-1)*.22}break;case`GLITCH`:for(let e=0;e<3;e+=1){let t=Z(n,s,[-.075+e*.075,.085,-.32],[.014,.014,.36]);t.rotation.x=(e-1)*.08}Z(n,s,[.055,-.06,-.22],[.02,.02,.22]),Z(n,o,[-.06,.02,-.18],[.02,.02,.18]);break;case`METAL`:Z(n,s,[.072,.02,-.3],[.014,.05,.5]),Z(n,s,[-.072,.02,-.3],[.014,.05,.5]);for(let e=0;e<3;e+=1)Z(n,o,[0,.09,-.16-e*.16],[.03,.012,.05]);break;case`PEARL`:Z(n,s,[0,.075,-.3],[.11,.012,.42]),Z(n,o,[.076,-.02,-.28],[.014,.03,.4]),Z(n,o,[-.076,-.02,-.28],[.014,.03,.4]);break;case`NEON`:Z(n,s,[.08,.04,-.3],[.012,.012,.52]),Z(n,s,[-.08,.04,-.3],[.012,.012,.52]),Z(n,o,[0,-.075,-.28],[.09,.012,.34]);break;case`FROST`:for(let e=0;e<4;e+=1){let t=Z(n,s,[-.06+e*.04,.06,-.2-e*.11],[.018,.018,.13]);t.rotation.z=e%2==0?.5:-.5}break;case`HOLO`:Z(n,s,[0,.08,-.3],[.16,.01,.46]),Z(n,o,[0,-.08,-.3],[.16,.01,.46]),Z(n,s,[0,0,-.52],[.04,.04,.04]);break;case`GILDED`:case`FULL GOLD`:If(n,o,[0,0,-.18],.092,.05),If(n,o,[0,0,-.42],.076,.045),Z(n,s,[0,.1,-.3],[.02,.012,.3]),t.finish===`FULL GOLD`&&(Z(n,o,[.076,-.03,-.3],[.014,.045,.46]),Z(n,o,[-.076,-.03,-.3],[.014,.045,.46]),If(n,s,[0,0,-.02],.06,.03));break;case`PURPLE ICE`:for(let e=0;e<5;e+=1){let t=Z(n,s,[-.07+e*.035,.055,-.16-e*.09],[.016,.016,.14]);t.rotation.z=e%2==0?.6:-.6}Z(n,o,[0,.085,-.32],[.14,.012,.4]),Z(n,s,[0,.02,-.55],[.05,.05,.05]);break;case`PLASMA`:Z(n,s,[0,.02,-.5],[.055,.055,.055]),Z(n,o,[.07,0,-.3],[.016,.05,.34]),Z(n,o,[-.07,0,-.3],[.016,.05,.34]);break;case`STARFIELD`:for(let e=0;e<6;e+=1)Z(n,s,[(e%3-1)*.06,.07,-.16-Math.floor(e/3)*.2],[.014,.014,.014]);break;case`WEATHERED`:for(let e=0;e<3;e+=1){let t=Z(n,i,[-.05+e*.05,.07,-.24-e*.12],[.03,.008,.1]);t.rotation.y=(e-1)*.3}}if(t?.fx&&e.model!==`lightning`){let r=jf();Rf(n,t,r,o,c,Lf(e.model)),n.userData.skinRig=r}return n.rotation.y=-.03,{group:n,muzzle:c,blade:l}}var Bf=class{camera;pos=new V(0,0,0);vel=new V;pullVel=new V;yaw=0;pitch=0;hp=100;maxHp=100;shield=50;maxShield=50;bonusMaxShield=0;alive=!0;onGround=!0;jumpsLeft=2;weapons=[];index=0;dashCooldown=0;dashTime=0;dashDirection=new V;grenadeCooldown=0;invulnUntil=0;lastDamageAt=-99;shieldRegen=!0;gravityScale=1;statusBurnUntil=0;statusBurnDps=0;statusPoisonUntil=0;statusPoisonDps=0;dotDamage=0;godMode=!1;slowUntil=0;aiming=!1;aimBlend=0;justDashed=!1;time=0;reviveUsed=!1;perks={};mods=null;settings;skin=null;audio;weaponModels=new Map;bladeModels=new Map;muzzlePoints=new Map;viewmodel=new Br;muzzleFlash;muzzleLight;flashTimer=0;flashMax=.06;recoilPitch=0;recoilYaw=0;recoilShots=0;kick=0;bobTime=0;swayX=0;swayY=0;shake=0;jolt=0;joltTime=0;joltDuration=.9;currentModel=null;world;baseFov;footstepTimer=0;reducedMotionQuery=window.matchMedia?.(`(prefers-reduced-motion: reduce)`);constructor(e,t,n){this.audio=t,this.settings=n,this.world=e,this.baseFov=n.fov,this.camera=new bs(n.fov,1,.04,340),this.camera.rotation.order=`YXZ`,this.camera.position.set(0,hf,0),e.add(this.camera),this.camera.add(this.viewmodel),this.viewmodel.position.set(.3,-.24,-.48),this.muzzleFlash=new G(new wo(.24,.24),new W({color:16773312,transparent:!0,opacity:.95,blending:2,depthWrite:!1,side:2})),this.muzzleFlash.visible=!1,this.muzzleFlash.position.set(0,0,-.5),this.viewmodel.add(this.muzzleFlash),this.muzzleLight=new ws(16760944,0,7,2),this.muzzleLight.position.set(.2,-.1,-.6),this.camera.add(this.muzzleLight)}applySettings(e){this.settings=e,this.baseFov=e.fov,this.weapons[this.index]||(this.camera.fov=e.fov)}updateAspect(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}resetForRun(e,t,n){this.mods=n,this.maxHp=Math.round((100+n.maxHpBonus+n.maxHpFlat)*n.maxHpMult),this.bonusMaxShield=0,this.maxShield=50+n.maxShield,this.hp=this.maxHp,this.shield=this.maxShield,this.alive=!0,this.pos.set(0,0,0),this.vel.set(0,0,0),this.pullVel.set(0,0,0),this.yaw=0,this.pitch=0,this.dashCooldown=0,this.dashTime=0,this.grenadeCooldown=0,this.invulnUntil=0,this.lastDamageAt=-99,this.statusBurnUntil=0,this.statusPoisonUntil=0,this.dotDamage=0,this.slowUntil=0,this.aiming=!1,this.aimBlend=0,this.time=0,this.reviveUsed=!1,this.jumpsLeft=2,this.onGround=!0,this.weapons=[],this.index=0;for(let e of this.weaponModels.values())this.disposeModel(e);this.weaponModels.clear(),this.bladeModels.clear(),this.muzzlePoints.clear(),this.viewmodel.clear(),this.viewmodel.add(this.muzzleFlash),this.muzzleFlash.position.set(0,0,-.5),this.viewmodel.position.set(.3,-.24,-.48),this.viewmodel.visible=!0,this.currentModel=null;for(let t of e)this.addWeapon(t,!1);let r=this.weapons.findIndex(e=>e.def.id===t);this.equipIndex(Math.max(0,r),!0),this.camera.position.set(0,hf,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.resetViewKick()}resetViewKick(){this.recoilPitch=0,this.recoilYaw=0,this.recoilShots=0,this.kick=0,this.swayX=0,this.swayY=0,this.shake=0,this.jolt=0,this.joltTime=0,this.flashTimer=0,this.muzzleFlash.visible=!1,this.muzzleLight.intensity=0,this.camera.position.set(this.pos.x,this.pos.y+hf,this.pos.z),this.camera.rotation.set(this.pitch,this.yaw,0),this.camera.updateMatrixWorld()}cancelTransient(){for(let e of this.weapons)e.charging=!1,e.charge=0,e.fireTimer=0}applyMods(e){this.mods=e;let n=this.maxHp,r=this.maxShield;this.maxHp=Math.round((100+e.maxHpBonus+e.maxHpFlat)*e.maxHpMult),this.maxShield=50+e.maxShield+this.bonusMaxShield,this.maxHp>n&&(this.hp+=this.maxHp-n),this.maxShield>r&&(this.shield+=this.maxShield-r),this.hp=t(this.hp,0,this.maxHp),this.shield=t(this.shield,0,this.maxShield)}addWeapon(e,t=!1){let n=this.weapons.find(t=>t.def.id===e.id);if(n)return n.reserve=Math.min(e.reserve,n.reserve+e.reserve*.3),t&&this.equipIndex(this.weapons.indexOf(n),!0),n;let r={def:e,ammo:this.magazineSize(e),reserve:e.reserve,fireTimer:0,reloadTimer:0,reloadDuration:0,altCooldown:0,charge:0,charging:!1,overchargeShots:0};return this.weapons.push(r),t&&this.equipIndex(this.weapons.length-1,!0),r}hasWeapon(e){return this.weapons.some(t=>t.def.id===e)}get current(){return this.weapons[this.index]??null}isHovering(){let e=this.current;return!!(this.alive&&e?.def.hover&&e.ammo>0&&e.reloadTimer<=0)}magazineSize(e){let t=this.mods?.magSize??1;return Math.max(1,Math.round(e.mag*t))}equipIndex(e,t=!1){if(e<0||e>=this.weapons.length)return;let n=this.weapons[e];if(!n||e===this.index&&this.currentModel)return;this.index=e;let r=n;r.charge=0,r.charging=!1,r.reloadTimer>0&&(r.reloadTimer=0,r.reloadDuration=0),r.fireTimer=0,this.currentModel=this.buildModel(r.def),this.viewmodel.clear(),this.viewmodel.add(this.muzzleFlash),this.viewmodel.add(this.currentModel),this.viewmodel.position.set(.3,-.24,-.48),t||this.audio.reload()}equip(e,t=!1){let n=this.weapons.findIndex(t=>t.def.id===e);n>=0&&this.equipIndex(n,t)}cycle(e){if(this.weapons.length===0)return;let t=(this.index+e+this.weapons.length)%this.weapons.length;this.equipIndex(t)}disposeModel(e){e.traverse(e=>{if(e instanceof G||e instanceof ao){e.geometry.dispose();let t=e.material;if(Array.isArray(t))for(let e of t)e.dispose();else t.dispose()}})}setSkin(e){if(this.skin?.id===e?.id)return;this.skin=e;let t=this.current?.def.id;for(let e of this.weaponModels.values())this.disposeModel(e);this.weaponModels.clear(),this.bladeModels.clear(),this.muzzlePoints.clear(),this.viewmodel.clear(),this.viewmodel.add(this.muzzleFlash),this.viewmodel.position.set(.3,-.24,-.48),this.currentModel=null,t&&this.equip(t,!0)}buildModel(e){let t=this.weaponModels.get(e.id);if(t){let n=this.bladeModels.get(e.id);return n&&(n.rotation.z=0),t}let n=zf(e,this.skin);return this.weaponModels.set(e.id,n.group),this.muzzlePoints.set(e.id,n.muzzle),n.blade&&this.bladeModels.set(e.id,n.blade),n.group}get muzzleLocal(){let e=this.current?.def;return e?this.muzzlePoints.get(e.id)??new V(0,0,-.5):new V(0,0,-.5)}muzzleWorld(e=new V){let t=this.muzzleLocal;return e.copy(t).applyMatrix4(this.camera.matrixWorld)}addRecoil(e,t=!0){let n=this.current?.def,r=n?.stats.impact??5,a=n?.model===`cannon`||n?.model===`launcher`||n?.model===`shotgun`||n?.model===`bow`;this.recoilShots+=1;let o=Math.sin(this.recoilShots*1.9);if(this.recoilPitch+=e*.028,this.recoilYaw+=(o*.6+i(-.4,.4))*e*.009,this.kick=Math.min(a?.34:.24,this.kick+e*.022*(a?1.3:1)),!t)return;this.flashMax=a?.075+r*.006:.045+r*.002;let s=n?.beam===!0;s&&(this.flashMax=Math.min(this.flashMax,.032)),this.flashTimer=this.flashMax,this.muzzleFlash.visible=!0,this.muzzleFlash.rotation.z=i(0,Math.PI),this.muzzleFlash.scale.setScalar((.82+r*.085+(a?.3:0))*(s?.78:1));let c=this.skin?.accent??n?.accent??16760944;this.muzzleFlash.material.color.setHex(c),this.muzzleLight.color.setHex(c),this.muzzleLight.intensity=this.muzzleLightPeak()}muzzleLightPeak(){let e=this.current?.def,t=e?.beam===!0;return(12+(e?.stats.impact??5)*2.4)*(t?.38:1)}addShake(e){this.settings.shake&&!this.reducedMotionQuery?.matches&&(this.shake=Math.min(1.6,this.shake+e))}addJolt(e,t=.9){this.settings.shake&&!this.reducedMotionQuery?.matches&&(this.jolt=Math.max(this.jolt,Math.min(1.6,e)),this.joltDuration=t,this.joltTime=t)}startReload(){let e=this.current;if(!e||e.reloadTimer>0)return!1;let t=this.magazineSize(e.def);if(e.ammo>=t||e.reserve<=0)return!1;let n=e.def.reload*(this.mods?.reload??1);return e.fireTimer=Math.max(0,e.fireTimer),e.reloadTimer=n,e.reloadDuration=n,this.audio.reload(),!0}consumeAmmo(e=1){let t=this.current;return t?t.ammo<e?(t.reserve>0&&this.startReload(),!1):(t.ammo-=e,!0):!1}heal(e){let n=this.hp+e;this.hp=t(n,0,this.maxHp)}addShield(e){this.shield=t(this.shield+e,0,this.maxShield)}addMaxShieldBonus(e){this.bonusMaxShield+=e,this.maxShield=50+(this.mods?.maxShield??0)+this.bonusMaxShield,this.shield=this.maxShield}tryDash(e){let t=new V(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),n=new V(Math.cos(this.yaw),0,-Math.sin(this.yaw)),r=new V;e.keys.has(`KeyW`)&&r.add(t),e.keys.has(`KeyS`)&&r.sub(t),e.keys.has(`KeyD`)&&r.add(n),e.keys.has(`KeyA`)&&r.sub(n),r.lengthSq()<.01&&r.copy(t),this.dashDirection.copy(r.normalize()),this.dashTime=bf,this.dashCooldown=xf*(this.mods?.dashCooldown??1),this.vel.y=Math.max(this.vel.y,1.4),this.invulnUntil=performance.now()/1e3+(this.mods?.dashIframe?.6:.08),this.justDashed=!0,this.audio.dash(),this.addShake(.12)}knock(e,t){let n=this.pos.clone().sub(t);n.y=0,n.lengthSq()<.001&&n.set(0,0,1),n.normalize(),this.vel.x+=n.x*e,this.vel.z+=n.z*e,this.vel.y=Math.max(this.vel.y,e*.18),this.onGround=!1,this.addShake(e*.03)}pull(e,t){let n=t.clone().sub(this.pos);n.y=0,n.lengthSq()<.001||(this.pullVel.addScaledVector(n.normalize(),e),this.addShake(.05))}update(e,n,i){if(!this.alive){this.updateDeathCamera(e);return}this.time+=e,this.applyStatusDamage(e);let a=this.settings.sensitivity*.0021,o=this.settings.invertY?-1:1,s=n.consumeMouseDelta();this.yaw-=s.dx*a,this.pitch-=s.dy*a*o,this.pitch=t(this.pitch,-1.45,1.45),this.swayX=r(this.swayX,t(s.dx,-40,40),9,e),this.swayY=r(this.swayY,t(s.dy,-40,40),9,e);let c=new V(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),l=new V(Math.cos(this.yaw),0,-Math.sin(this.yaw)),u=new V;n.keys.has(`KeyW`)&&u.add(c),n.keys.has(`KeyS`)&&u.sub(c),n.keys.has(`KeyD`)&&u.add(l),n.keys.has(`KeyA`)&&u.sub(l),u.lengthSq()>.001&&u.normalize();let d=performance.now()/1e3<this.slowUntil?.55:1,f=this.aiming?.7:1,p=gf*(this.mods?.moveSpeed??1)*d*f;if(this.dashTime>0)this.dashTime-=e,this.pos.addScaledVector(this.dashDirection,yf*e),Math.random()<.7&&(this.vel.x=this.dashDirection.x*3,this.vel.z=this.dashDirection.z*3);else{let t=u.x*p,n=u.z*p,i=this.onGround?14:5.5;this.vel.x=r(this.vel.x,t,i,e),this.vel.z=r(this.vel.z,n,i,e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e}let m=this.isHovering();if(n.consumePress(`Space`)&&!m&&this.jumpsLeft>0&&(this.vel.y=vf,--this.jumpsLeft,this.onGround=!1,this.audio.jump()),(n.consumePress(`ShiftLeft`)||n.consumePress(`ShiftRight`))&&this.dashCooldown<=0&&this.tryDash(n),this.pos.x+=this.pullVel.x*e,this.pos.z+=this.pullVel.z*e,this.pullVel.multiplyScalar(Math.max(0,1-e*2.4)),m){let t=i.floorHeightAt(this.pos.x,this.pos.z,this.pos.y);this.pos.y=r(this.pos.y,t+Sf,8,e),this.vel.y=0,this.onGround=!1,this.jumpsLeft=this.mods?.doubleJump?2:1}else{this.vel.y-=_f*this.gravityScale*e,this.pos.y+=this.vel.y*e;let t=i.floorHeightAt(this.pos.x,this.pos.z,this.pos.y);this.pos.y<=t?(this.pos.y=t,this.vel.y=0,this.onGround||=(this.jumpsLeft=this.mods?.doubleJump?2:1,!0)):this.onGround=!1}i.collide(this.pos,.42,2),this.bobTime+=e*(this.onGround?Math.hypot(this.vel.x,this.vel.z)*1.35:1.2);let h=this.onGround?Math.min(1,Math.hypot(this.vel.x,this.vel.z)/gf):0;this.camera.position.set(this.pos.x,this.pos.y+hf+Math.sin(this.bobTime*2)*.018*h,this.pos.z),this.recoilPitch=r(this.recoilPitch,0,6,e),this.recoilYaw=r(this.recoilYaw,0,6,e),this.kick=r(this.kick,0,11,e),this.shake=r(this.shake,0,9,e),this.joltTime=Math.max(0,this.joltTime-e);let g=this.joltTime/Math.max(.001,this.joltDuration),_=this.jolt*g*g;_>.001&&(this.camera.position.x+=_*.085*Math.sin(this.time*83),this.camera.position.y+=_*.07*Math.cos(this.time*97));let v=this.shake*.006*Math.sin(this.time*91)+_*.042*Math.sin(this.time*47),y=this.shake*.006*Math.cos(this.time*73)+_*.036*Math.cos(this.time*59);this.camera.rotation.set(this.pitch+this.recoilPitch+y,this.yaw+this.recoilYaw+v,this.dashTime>0?-this.dashDirection.x*.02:0);let b=this.current?.def.scope,x=b?mf[b].zoom:0;this.aimBlend=r(this.aimBlend,this.aiming&&b?1:0,12,e);let S=this.baseFov*(1-x*this.aimBlend)+(this.dashTime>0?4:0);this.camera.fov=r(this.camera.fov,S,10,e),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld();for(let t of this.weapons)if(t.fireTimer-=e,t.altCooldown=Math.max(0,t.altCooldown-e),t.reloadTimer>0&&(t.reloadTimer-=e,t.reloadTimer<=0)){let e=this.magazineSize(t.def)-t.ammo,n=Math.min(e,t.reserve);t.ammo+=n,t.reserve-=n,t.reloadTimer=0,t.reloadDuration=0}this.current?.def.charge,this.dashCooldown=Math.max(0,this.dashCooldown-e),this.grenadeCooldown=Math.max(0,this.grenadeCooldown-e);let C=performance.now()/1e3;this.shieldRegen&&C-this.lastDamageAt>4.2*(this.mods?.shieldDelay??1)&&this.shield<this.maxShield&&(this.shield=Math.min(this.maxShield,this.shield+13*e)),C>this.statusBurnUntil&&(this.statusBurnDps=0),C>this.statusPoisonUntil&&(this.statusPoisonDps=0),this.updateViewmodel(e,h)}updateViewmodel(e,n){if(!this.currentModel)return;let r=this.current,i=r?.def.scope,a=(r?.reloadTimer??0)>0,o=r&&r.reloadDuration>0?1-r.reloadTimer/r.reloadDuration:0,s=a?Math.sin(o*Math.PI):0,c=this.aimBlend,l=i===`sniper`?.02:i===`thermal`?.06:.12;this.viewmodel.visible=!(i===`sniper`&&c>.72);let u=Math.sin(this.bobTime*2)*.014*n*(1-c),d=Math.abs(Math.cos(this.bobTime*2))*.012*n*(1-c);this.viewmodel.position.set(.3+(l-.3)*c+u-this.swayX*5e-4*(1-c),-.24+.06*c+d-s*.18+this.swayY*3e-4*(1-c),-.48+.12*c+this.kick),this.viewmodel.rotation.set(-s*.55+this.kick*1.2,(-.03+this.swayX*.002)*(1-c),s*.35+this.swayX*.001);let f=r?this.bladeModels.get(r.def.id):null;f&&(f.rotation.z+=e*12),this.updateSkinRig(),this.flashTimer-=e,this.flashTimer<=0?(this.muzzleFlash.visible=!1,this.muzzleLight.intensity=0):this.muzzleLight.intensity=this.muzzleLightPeak()*t(this.flashTimer/this.flashMax,0,1)}updateSkinRig(){let e=this.currentModel?.userData.skinRig;if(!e||this.reducedMotionQuery?.matches)return;let n=this.time;for(let r of e.pulses){let e=Math.sin(n*r.speed+r.phase)*r.amplitude;r.material instanceof q?r.material.emissiveIntensity=Math.max(0,r.baseEmissive*(1+e)):r.material.opacity=t(r.baseOpacity*(1+e),0,1)}for(let t of e.spins)t.object.rotation[t.axis]=t.base+n*t.speed;for(let t of e.floats)t.object.position.y=t.baseY+Math.sin(n*t.speed+t.phase)*t.amplitude;for(let t of e.orbits){let e=n*t.spin+t.phase;t.object.position.set(t.center.x+Math.cos(e)*t.radius,t.center.y+Math.sin(e*.7)*t.rise,t.center.z+Math.sin(e)*t.depth),t.object.rotation.x=e*.6,t.object.rotation.y=e*.9}if(e.particles){let{points:t,positions:r,center:i,seeds:a}=e.particles;for(let e=0;e<a.length;e+=1){let t=a[e];if(!t)continue;let o=n*t.speed+t.phase;r[e*3]=i.x+Math.cos(o)*t.radius,r[e*3+1]=i.y+t.y+Math.sin(o*1.6+t.phase)*t.rise,r[e*3+2]=Math.min(-.1,i.z+Math.sin(o)*t.depth)}let o=t.geometry.getAttribute(`position`);o.needsUpdate=!0;let s=t.material;s.opacity=.78+Math.sin(n*1.4)*.14}}applyStatusDamage(e){if(this.godMode)return;let t=performance.now()/1e3;t<this.statusBurnUntil&&this.statusBurnDps>0&&(this.dotDamage+=this.statusBurnDps*e,this.takeRawDamage(this.statusBurnDps*e,!1)),t<this.statusPoisonUntil&&this.statusPoisonDps>0&&(this.dotDamage+=this.statusPoisonDps*e,this.takeRawDamage(this.statusPoisonDps*e,!1))}takeRawDamage(e,t=!0){this.alive&&!this.isHovering()&&(this.hp-=e,this.lastDamageAt=performance.now()/1e3,this.hp<=0&&(this.hp=0,this.alive=!1),t&&e>1&&this.audio.hurt())}updateDeathCamera(e){this.camera.position.y=Math.max(.35,this.camera.position.y-e*1.4),this.camera.rotation.z=r(this.camera.rotation.z,.4,2,e),this.camera.updateMatrixWorld(),this.muzzleFlash.visible=!1,this.muzzleLight.intensity=0}dispose(){this.world.remove(this.camera)}},Vf=new V(0,1,0),Hf=.6;function Uf(e=64){let t=document.createElement(`canvas`);t.width=e,t.height=e;let n=t.getContext(`2d`);if(n){let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.35,`rgba(255,255,255,0.55)`),t.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=t,n.fillRect(0,0,e,e)}return new co(t)}var Wf=class{renderer;scene=new Yr;arena;effects;player;camera;enemies=[];enemyShots=[];shots=[];pickups=[];fields=[];lavaPools=[];drones=[];mode=`onslaught`;mods=null;save=null;sector=1;score=0;combo=0;comboTimer=0;maxCombo=0;runTime=0;runCores=0;kills=0;bossKills=0;headshotKills=0;hits=0;shotsFired=0;damageDealt=0;damageTaken=0;discoveries=0;scopedKills=0;sectorDamageTaken=0;runWeaponKills={};relicBoons=[];relicDamage=1;relicFireRate=1;relicLifesteal=0;relicCoreGain=1;relicFocus=null;relicHold=0;cheatGod=!1;cheatInfiniteAmmo=!1;cheatOneHit=!1;attract=!0;runActive=!1;paused=!1;playerDead=!1;activeBoss=null;engineGravity=1;volatileDeaths=!1;spawnScaling={hp:1,damage:1,speed:1};input;audio;hooks;now=performance.now()/1e3;container;settings;glow;shotGeometry=new So(1,1);glaiveGeometry=new Do(1,.22,6,18);enemyShotGeometry=new Eo(1,8,8);attractCamera=new bs(58,1,.1,400);attractAngle=0;attractEnemies=[];slowUntil=0;deathReported=!1;resolvedDeaths=new Set;pendingSpawns=[];shotId=1;enemyWorld;resizeHandler=()=>this.resize();lastDamageNumberAt=0;coreCarry=0;relicSpawnedThisSector=!1;lavaPoolCooldown=0;lastBeamFx=0;constructor(e,t,n,r,i,a){this.container=e,this.audio=t,this.input=n,this.save=r,this.settings=i,this.hooks=a,this.glow=Uf(),this.renderer=new nd({antialias:i.quality!==`low`,powerPreference:`high-performance`,alpha:!1}),this.renderer.outputColorSpace=mn,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.34,this.renderer.setClearColor(1120295),e.appendChild(this.renderer.domElement),this.renderer.domElement.setAttribute(`aria-label`,`Voidbreak game view`),this.scene.fog=new Jr(1774616,.011),this.arena=new bd(this.scene),this.effects=new Od(this.scene),this.player=new Bf(this.scene,t,i),this.camera=this.player.camera,this.player.camera.visible=!1;let o=this;this.enemyWorld={get playerPos(){return o.player.pos},get cameraPos(){return o.camera.position},get cameraQuaternion(){return o.camera.quaternion},get now(){return o.now},get playerAlive(){return o.player.alive},get playerSlowAura(){return o.mods?.auraSlow??!1},get enemySpeedMult(){return id(o.arena.theme)},get enemies(){return o.enemies},spawnEnemyShot:(e,t,n,r,i)=>o.spawnEnemyShot(e,t,n,r,i),damagePlayer:(e,t,n,r,i)=>o.damagePlayer(e,t,n,r,i),pullPlayer:(e,t)=>o.player.pull(t,e),explodeAt:(e,t,n,r,i)=>o.explodeAt(e,t,n,r,{hurtsPlayer:i,hurtsEnemies:!1}),spawnMinion:(e,t,n)=>o.spawnMinion(e,t,n),spawnAdds:(e,t,n)=>o.spawnAdds(e,t,n),healEnemy:(e,t)=>{e.hp=Math.min(e.maxHp,e.hp+t)},burst:(e,t,n,r,i)=>o.effects.burst(e,t,n,r,i),shockwave:(e,t,n,r)=>o.effects.shockwave(e,t,n,r??.5),tracer:(e,t,n,r)=>o.effects.tracer(e,t,n,r??.08),collide:(e,t,n)=>o.arena.collide(e,t,n),floorHeightAt:(e,t,n)=>o.arena.floorHeightAt(e,t,n),floorRoute:(e,t)=>o.arena.floorRoute(e,t),lineOfSight:(e,t)=>Math.abs(e.y-t.y)>3.1?!1:o.arena.lineOfSight(e.clone().setY(Math.max(e.y+.8,.8)),t.clone().setY(t.y+1.05)),sound:e=>o.playEnemySound(e)},this.applySettings(i),this.resize(),window.addEventListener(`resize`,this.resizeHandler),this.startAttract()}applySettings(e){this.settings=e;let t=e.quality===`low`?.75:e.quality===`medium`?1:Math.min(window.devicePixelRatio,1.75);this.renderer.setPixelRatio(t),this.renderer.setSize(this.container.clientWidth||window.innerWidth,this.container.clientHeight||window.innerHeight,!1),this.player.applySettings(e),this.player.updateAspect((this.container.clientWidth||window.innerWidth)/(this.container.clientHeight||window.innerHeight)),this.resize()}resize(){let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.attractCamera.aspect=e/Math.max(1,t),this.attractCamera.updateProjectionMatrix(),this.player.updateAspect(e/Math.max(1,t))}get themeName(){return this.arena.theme.name}get sectorScoreMultiplier(){return M[this.mode].scoreMult}get comboMultiplier(){return 1+Math.min(this.combo,50)*.04}get currentWeapon(){return this.player.current?.def??null}get relicPrompt(){let e=this.relicFocus?.relic;return!e||!this.player.alive||this.paused?null:{name:e.name,subtitle:e.subtitle,detail:e.detail,glyph:e.glyph,color:e.color,rarity:e.rarity.toUpperCase(),progress:t(this.relicHold/.78,0,1)}}get activeRelicLabels(){return this.relicBoons.map(e=>{let t=ud[e];return{name:t.name,glyph:t.glyph,color:t.color}})}get timeSlowActive(){return this.now<this.slowUntil}startAttract(){this.attract=!0,this.runActive=!1,this.paused=!1,this.clearAttract(),this.clearEnemies(),this.clearShots(),this.clearPickups(),this.clearDrones(),this.fields=[],this.lavaPools=[],this.effects.clearPools(),this.player.camera.visible=!1,this.arena.build(4),this.attractCamera.position.set(0,7,26),this.attractCamera.lookAt(0,2.4,0),this.attractAngle=.6;let t=[`void-brute`,`ember-spitter`,`cryo-wraith`,`solar-charger`,`psi-summoner`];this.attractEnemies=[],t.forEach((n,r)=>{let i=ze(n);if(!i)return;let a=r/t.length*e+.4,o=new V(Math.cos(a)*(12+r*1.6),0,Math.sin(a)*(12+r*1.6)),s=Wd(i,{level:14,elite:+(r%3==0),boss:null,position:o},this.scene);s.spawnScale=1,s.group.scale.setScalar(s.scale),s.body.rotation.y=a+Math.PI,this.attractEnemies.push(s)})}beginRun(e,t,n,r){this.mode=e,this.mods=t,this.save=r,this.discoveries=0,this.coreCarry=0,this.clearAttract(),this.clearEnemies(),this.clearShots(),this.clearPickups(),this.fields=[],this.lavaPools=[],this.effects.clearPools(),this.clearDrones(),this.score=0,this.combo=0,this.comboTimer=0,this.maxCombo=0,this.runTime=0,this.runCores=0,this.kills=0,this.bossKills=0,this.headshotKills=0,this.hits=0,this.shotsFired=0,this.damageDealt=0,this.damageTaken=0,this.scopedKills=0,this.sectorDamageTaken=0,this.runWeaponKills={},this.relicBoons=[],this.relicDamage=1,this.relicFireRate=1,this.relicLifesteal=0,this.relicCoreGain=1,this.relicFocus=null,this.relicHold=0,this.relicSpawnedThisSector=!1,this.hazardTick=0,this.activeBoss=null,this.attract=!1,this.runActive=!0,this.paused=!1,this.playerDead=!1,this.deathReported=!1,this.slowUntil=0,this.now=performance.now()/1e3,this.player.camera.visible=!0;let i=M[e],a=e===`range`?[...re]:[],o=ie[n]??ie.m7??re[0];if(!o)return;let s=a.some(e=>e.id===o.id)?a:[...a,o];this.player.skin=r.equippedSkin?me[r.equippedSkin]??null:null,this.player.resetForRun(s,o.id,t),this.player.shieldRegen=e!==`nightmare`,e===`range`&&(this.grantWeapons(!0),this.player.hp=this.player.maxHp,this.player.shield=this.player.maxShield,this.player.invulnUntil=1/0),this.hooks.banner(`SECTOR 01`,i.name,`sector`)}prepareSector(e){this.sector=e,this.sectorDamageTaken=0,this.player.dotDamage=0,this.arena.build(e),this.clearEnemies(),this.clearShots(),this.clearPickups(),this.fields=[],this.lavaPools=[],this.effects.clearPools(),this.activeBoss=null,this.player.pos.set(0,0,0),this.player.vel.set(0,0,0),this.player.pullVel.set(0,0,0),this.player.dashTime=0,this.player.yaw=0,this.player.pitch=0,this.player.resetViewKick(),this.player.alive=!0,this.player.onGround=!0,this.player.jumpsLeft=this.mods?.doubleJump?2:1,this.slowUntil=0,this.mode===`range`&&this.grantWeapons(!0),this.recordSectorReached(e),this.refillAmmo(.25),this.mods?.guardian&&this.ensureGuardian(),this.relicSpawnedThisSector=!1,this.relicFocus=null,this.relicHold=0,(this.mode===`range`&&Math.random()<.5||this.mode!==`range`&&Math.random()<.32)&&this.spawnRelic()}recordSectorReached(e){this.save&&this.mode!==`range`&&(e<=this.save.maxSector||(this.save.maxSector=e,x(this.save)))}applySkin(e){this.player.setSkin(e?me[e]??null:null)}grantWeapons(e=!1){for(let t of re)this.player.hasWeapon(t.id)||(this.player.addWeapon(t),e||(this.hooks.toast(`WEAPON ACQUIRED — ${t.name.toUpperCase()}`,`weapon`),this.audio.levelUp()))}refillAmmo(e){for(let t of this.player.weapons){let n=Math.ceil(t.def.reserve*e);t.reserve=Math.min(t.def.reserve,t.reserve+n)}}cheatFillAmmo(){for(let e of this.player.weapons)e.ammo=this.player.magazineSize(e.def),e.reserve=e.def.reserve,e.reloadTimer=0}cheatHeal(){this.player.hp=this.player.maxHp,this.player.shield=this.player.maxShield}cheatKillAll(){for(let e of[...this.enemies])e.phasedUntil=0,this.damageEnemy(e,1e9,{silent:!0,point:e.pos.clone()})}cheatGrantAllWeapons(){this.grantWeapons(!0),this.hudToastAllWeapons()}hudToastAllWeapons(){this.hooks.toast(`ALL WEAPONS GRANTED`,`weapon`),this.audio.levelUp()}clearAttract(){for(let e of this.attractEnemies)pf(e,this.scene);this.attractEnemies=[]}clearDrones(){for(let e of this.drones)this.scene.remove(e.group),e.group.traverse(e=>{e instanceof G&&e.geometry.dispose()}),this.disposeGroup(e.group);this.drones=[]}clearEnemies(){for(let e of this.enemies)pf(e,this.scene);this.enemies=[],this.resolvedDeaths.clear(),this.pendingSpawns=[],this.activeBoss=null}clearShots(){for(let e=this.shots.length-1;e>=0;--e){let t=this.shots[e];t&&this.removeShot(t)}this.shots=[];for(let e of this.enemyShots)this.removeEnemyShot(e);this.enemyShots=[]}clearPickups(){for(let e of this.pickups)this.scene.remove(e.group),e.group.traverse(e=>{e instanceof G&&e.geometry.dispose()}),this.disposeGroup(e.group);this.pickups=[],this.relicFocus=null,this.relicHold=0}spawnSpecies(e,t,n,r,i={},a=!1){let o=Wd(e,{level:n,elite:r,boss:null,position:t.clone(),mini:a,hpMult:i.hp??1,damageMult:i.damage??1,speedMult:i.speed??1},this.scene);return this.registerEnemy(o),o}spawnDummy(e,t,n){let r=Wd(e,{level:n,elite:0,boss:null,position:t,dummy:!0,hpMult:.45},this.scene);return r.spawnScale=1,r.group.scale.setScalar(r.scale),this.registerEnemy(r,!0),r}spawnBoss(e,t,n={}){let r=ze(`${e.element}-brute`)??Fe[0];if(!r)throw Error(`No species for boss`);let i=Wd({...r,id:e.id,name:e.name,hp:0,threat:10,blurb:e.desc,tell:e.gimmick},{level:t,elite:0,boss:e,position:this.arena.randomSpawn(this.player.pos,14,21),hpMult:n.hp??1,damageMult:n.damage??1,speedMult:n.speed??1},this.scene);return this.registerEnemy(i),this.activeBoss=i,this.hooks.bossSpawn(i),this.audio.boss(),i}registerEnemy(e,t=!1){this.enemies.push(e),e.isBoss&&(this.activeBoss=e),this.save&&!t&&C(this.save,e.species.id)&&(this.discoveries+=1,this.runCores+=3,this.hooks.discovery(`NEW VARIATION — ${e.species.name.toUpperCase()}`),this.audio.pickup())}spawnMinion(e,t,n){let r=ze(`${e.id}-swarmling`);r&&this.pendingSpawns.push({species:r,position:t,mini:!1,elite:n,boss:null})}spawnAdds(t,n,r){let a=[`grunt`,`sprinter`,`spitter`];for(let o=0;o<r;o+=1){let r=a[o%a.length]??`grunt`,s=ze(`${n.id}-${r}`);if(!s)continue;let c=i(0,e),l=new V(t.x+Math.cos(c)*i(2.5,5),0,t.z+Math.sin(c)*i(2.5,5));this.arena.collide(l,.6,2),this.pendingSpawns.push({species:s,position:l,mini:!1,elite:0,boss:null})}}releasePending(){if(this.pendingSpawns.length===0)return;let e=this.pendingSpawns;this.pendingSpawns=[];for(let t of e){let e=Wd(t.species,{level:this.sector,elite:t.elite,boss:t.boss,position:t.position,mini:t.mini,hpMult:this.spawnScaling.hp,damageMult:this.spawnScaling.damage,speedMult:this.spawnScaling.speed},this.scene);this.registerEnemy(e)}}setPaused(e){this.paused=e,e&&this.player.cancelTransient(),this.audio.setPaused(e),e&&this.player.camera.updateMatrixWorld()}clearTransientCombat(){this.clearShots(),this.pendingSpawns=[],this.fields=[],this.lavaPools=[],this.effects.clearPools(),this.player.cancelTransient()}update(e){let t=Math.min(e,.05);if(this.now=performance.now()/1e3,this.attract){this.attractAngle+=t*.055,this.attractCamera.position.set(Math.sin(this.attractAngle)*27,6.5+Math.sin(this.attractAngle*.8)*1.8,Math.cos(this.attractAngle)*27),this.attractCamera.lookAt(0,2.1,0);for(let e of this.attractEnemies)e.body.rotation.y+=t*.12,e.body.position.y=Math.sin(this.now*1.2+e.id)*.04;this.arena.update(t),this.effects.update(t),this.render();return}if(this.paused){this.render();return}if(!this.runActive){this.effects.update(t),this.arena.update(t),this.render();return}if(this.runTime+=t,this.player.godMode=this.cheatGod,this.player.update(t,this.input,this.arena),!this.player.alive){this.deathReported||(this.deathReported=!0,this.runActive=!1,this.slowUntil=this.now+8,this.player.addShake(.9),this.effects.explosion(this.player.pos.clone().setY(1),16726876,3,.7),this.hooks.playerDeath()),this.effects.update(t),this.arena.update(t),this.render();return}this.player.justDashed&&(this.player.justDashed=!1,this.mods?.dashSlow&&(this.slowUntil=this.now+1.6,this.hooks.toast(`TIME DILATION`,`perk`))),this.updateRelicInteraction(t),this.updateCombat(t);let n=t*(this.now<this.slowUntil?.35:1);this.updateEnemies(n),this.updateEnemyShots(n),this.updatePlayerShots(t),this.updateFields(t),this.updateLavaPools(t),this.updateArenaHazards(t),this.updatePickups(t),this.updateDrones(t),this.updateCombo(t),this.effects.update(t),this.arena.update(t),this.activeBoss=this.enemies.find(e=>e.isBoss&&!e.dead)??null,this.render()}render(){let e=this.attract?this.attractCamera:this.player.camera;this.arena.updateTorch(e),this.renderer.render(this.scene,e)}updateCombat(e){let t=this.player.current;if(!t)return;t.def;let n=this.input.consumeWheel();n!==0&&this.player.cycle(n),this.input.consumePress(`KeyQ`)&&this.player.cycle(-1),!this.relicFocus&&this.input.consumePress(`KeyE`)&&this.player.cycle(1);for(let e=1;e<=9;e+=1)this.input.consumePress(`Digit${e}`)&&this.player.equipIndex(e-1);this.input.consumePress(`KeyR`)&&this.player.startReload(),this.input.consumePress(`KeyG`)&&this.throwGrenade(),this.input.consumePress(`KeyF`)&&this.tryAlt(),this.input.mouseRightPressed&&!this.player.current?.def.scope&&this.tryAlt();let r=this.player.current;if(!r){this.player.aiming=!1;return}let i=r.def;if(this.cheatInfiniteAmmo&&(r.ammo=this.player.magazineSize(i),r.reserve=i.reserve,r.reloadTimer=0),this.player.aiming=!!(i.scope&&this.input.mouseRight&&r.reloadTimer<=0),i.charge){if(this.input.mouseLeft&&r.ammo>0&&r.reloadTimer<=0)r.charging=!0,r.charge=Math.min(1,r.charge+e/i.charge.time);else if(r.charging){let e=r.charge;r.charging=!1,r.charge=0,this.tryFire(Math.max(.12,e))}}else if(!(i.auto?this.input.mouseLeft:this.input.mouseLeftPressed))r.fireTimer=Math.max(0,r.fireTimer);else for(let e=0;e<4&&!(r.reloadTimer>0||r.fireTimer>0||(this.tryFire(0),!i.auto));e+=1);}tryFire(e){let t=this.player.current;if(!t||t.reloadTimer>0||t.fireTimer>0)return;if(t.ammo<=0){t.reserve>0?this.player.startReload():this.input.mouseLeftPressed&&this.audio.empty();return}let n=t.def;(this.mode!==`range`||n.hover)&&--t.ammo,this.cheatInfiniteAmmo&&(t.ammo=this.player.magazineSize(n)),t.fireTimer+=60/n.rpm/((this.mods?.firerate??1)*this.relicFireRate);let r=n.charge?1+(n.charge.max-1)*e:1,i=t.overchargeShots>0;i&&--t.overchargeShots;let a=se(n)*(this.mods?.damage??1)*r*this.relicDamage;n.vaporise?this.fireVaporise(n,a):n.lightning?this.fireLightning(n,a):n.projectile?this.fireProjectiles(n,a,n.projectile,i):this.fireHitscan(n,a,i,!1),this.player.addRecoil(n.recoil*this.recoilRateScale(n)*(this.player.aiming?.7:1)),this.player.addShake(this.shotShake(n)),this.audio.shot(n.model),this.shotsFired+=n.pellets,t.ammo<=0&&(this.mode!==`range`||n.hover)&&this.player.startReload(),this.mode===`range`&&!n.hover&&(t.ammo=this.player.magazineSize(n))}recoilRateScale(e){return 1/(1+Math.max(0,e.rpm-400)/2600)}shotShake(e){let t=.22+e.stats.impact*.075,n=1/(1+e.rpm/700),r=e.pellets>1?1.15:1,i=e.model===`cannon`||e.model===`launcher`?1.12:1,a=e.beam?.55:1;return t*n*r*i*a}fireHitscan(e,r,i,a,o,s){let c=this.player.camera.position.clone(),l=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion),u=this.player.muzzleWorld(),d=Math.hypot(this.player.vel.x,this.player.vel.z)>4?.7:0,f=((s??e.spread)+d)*(this.player.aiming?.35:1),p=o??e.pierce+(this.mods?.pierce??0)+(i?2:0);if(e.wallBounce>0)this.fireRefracting(e,r,f);else for(let o=0;o<e.pellets;o+=1){let o=this.spreadDirection(l,f),s=Math.min(this.arena.rayDistance(c,o,e.range),this.arena.wallDistance(c,o,e.range),e.range),d=this.rayEnemyHits(c,o,s).slice(0,1+p+(e.special,0)),m=c.clone().addScaledVector(o,s);if(d.length>0){let o=d[d.length-1];o&&(m=o.point.clone());for(let o of d){let s=o.time,c=r*n(1,e.minDamageFactor,t(s/Math.max(1,e.range),0,1));o.headshot&&(c*=e.headshot*(this.mods?.headshot??1));let l=Math.random()<(this.mods?.critChance??0);if(l&&(c*=1.8),i&&(c*=3),this.damageEnemy(o.enemy,c,{weapon:e,headshot:o.headshot,crit:l,point:o.point,burn:a||e.special===`burn`}),this.hits+=1,e.chain>0&&this.chainDamage(o.enemy,c*.6,e.chain,e.accent,e),e.ricochet>0){let t=this.nearestEnemy(o.point,11,o.enemy);t&&(this.effects.tracer(o.point,this.enemyCenter(t),e.accent,.14),this.damageEnemy(t,c*.7,{weapon:e,point:o.point}))}if(e.special===`refract`){let t=this.enemies.filter(e=>!e.dead&&e!==o.enemy).map(e=>({enemy:e,distance:e.pos.distanceTo(o.enemy.pos)})).filter(e=>e.distance<7).slice(0,2);for(let n of t)this.effects.tracer(o.point,this.enemyCenter(n.enemy),e.accent,.16),this.damageEnemy(n.enemy,c*.45,{weapon:e,point:o.point})}}}this.emitBeam(u,m,e)}}emitBeam(e,n,r){let a=r.accent,o=this.player.skin,s=n.clone().sub(e);if(s.length()<.01)return;s.normalize();let c=t(r.stats.impact/6,.7,1.9),l=r.rpm>=600,u=!l||this.now-this.lastBeamFx>=.12;switch(l&&u&&(this.lastBeamFx=this.now),r.beamStyle){case`seraph`:if(this.effects.beam(e,n,a,.24,4.2*c,.62),this.effects.beam(e,n,16773312,.18,1.5*c,.8),u){let t=e.clone().lerp(n,i(.35,.8));this.effects.burst(t,a,1,2.2,.22)}break;case`solid`:if(this.effects.beam(e,n,a,.28,7.2*c,.82),this.effects.beam(e,n,a,.24,4*c,.76),this.effects.beam(e,n,16777215,.22,1.8*c,.92),o&&!l&&this.effects.beam(e,n,o.accent,.2,9.5*c,.18),u){for(let t=0;t<2;t+=1){let r=e.clone().lerp(n,i(.08,.92));r.x+=i(-.15,.15),r.y+=i(-.15,.15),r.z+=i(-.15,.15),this.effects.burst(r,t%2==0?16777215:a,1,2.8,.26,{directional:s.clone().multiplyScalar(2.4)})}this.effects.muzzleBloom(e,a,l?c*.7:c),this.effects.impact(n,a,l?c*.55:c)}break;case`lava`:l?(this.effects.beam(e,n,16727306,.26,3.2*c,.74,!0),this.effects.beam(e,n,16757850,.2,1.2*c,.86,!0)):this.effects.lavaBeam(e,n),u&&(this.effects.burst(n,16753724,l?4:8,4.5,.38,{spread:2.2}),this.effects.muzzleBloom(e,16747054,l?1.1:1.6),this.spawnLavaPool(n,r));break;case`arc`:this.effects.beam(e,n,a,.18,3.6*c,.78),this.effects.beam(e,n,16777215,.14,1.2*c,.92);for(let t=0;t<3;t+=1){let r=e.clone().lerp(n,i(.05,.55)),o=e.clone().lerp(n,i(.45,1));this.effects.arc(r,o,t===1?16777215:a,.12+t*.03)}this.effects.muzzleBloom(e,a,1.55),this.effects.impact(n,a,1.25);break;case`light`:o&&this.effects.beam(e,n,o.accent,.18,8.5*c,.16),this.effects.beam(e,n,a,.2,4.8*c,.65),this.effects.beam(e,n,16774856,.18,1.8*c,.9);for(let t=0;t<2;t+=1){let r=e.clone().lerp(n,i(.1,.9));r.x+=i(-.2,.2),r.y+=i(-.2,.2),r.z+=i(-.2,.2),this.effects.burst(r,t===0?16777215:a,1,2.4,.24)}this.effects.muzzleBloom(e,a,2.1),this.effects.impact(n,a,1.65);break;case`prism`:{let t=new V(-s.z,0,s.x).normalize();for(let i=-1;i<=1;i+=1){let s=e.clone().addScaledVector(t,i*.16),c=n.clone().addScaledVector(t,i*.5),l=i===0?16777215:i<0?a:o?.accent??r.color;this.effects.beam(s,c,l,.22,i===0?1.2:2,.7)}u&&(this.effects.tracer(e,n,16777215,.1),this.effects.muzzleBloom(e,a,l?.9:1.3),this.effects.impact(n,a,l?.7:1.2));break}default:{if(r.rpm>=2400){if(this.now-this.lastBeamFx<.045)return;this.lastBeamFx=this.now}let t=r.model===`cannon`||r.model===`launcher`||r.model===`bow`,i=r.pellets>3;r.beam&&(this.effects.beam(e,n,a,.2,t?5:1.8,.84),this.effects.beam(e,n,16777215,.16,t?1.4:.8,.9)),this.effects.tracer(e,n,o?.accent??a,t?.16:i?.07:r.beam?.12:.08),(r.chain>0||r.id===`arc-coil`)&&this.effects.arc(e,n,a,.22),this.effects.muzzleBloom(e,o?.accent??a,t?1.7:i?1.3:1),t?this.effects.impact(n,a,1.35):i&&this.effects.burst(n,a,4,3.4,.24,{spread:1.8});break}}}spawnLavaPool(e,t){if(this.lavaPoolCooldown>0)return;this.lavaPoolCooldown=.4;let n=2.5*(this.mods?.blastRadius??1),r=new V(e.x,0,e.z);this.arena.collide(r,.6,.4),r.y=0,this.lavaPools.push({position:r,radius:n,until:this.now+4.5,dps:se(t)*1.15*(this.mods?.damage??1)*this.relicDamage,weapon:t}),this.lavaPools.length>10&&this.lavaPools.shift(),this.effects.lavaPool(r,n,t.accent,4.5),this.effects.burst(r,16753724,10,3.5,.8,{spread:2.4})}hazardTick=0;updateArenaHazards(e){let t=this.arena.hazardDamageAt(this.player.pos);if(t<=0||!this.player.alive)this.hazardTick=0;else if(Math.random()<e*22&&this.effects.burst(this.player.pos.clone().add(new V(i(-.5,.5),.15,i(-.5,.5))),16738842,2,2.8,.45,{spread:2}),this.hazardTick-=e,!(this.hazardTick>0)){this.hazardTick=.55,this.damagePlayer(t*.55,Ne.ember,`LAVA RIVER`,void 0,1.2);for(let e of this.enemies)e.dead||this.arena.hazardDamageAt(e.pos)<=0||this.damageEnemy(e,t*.55,{point:e.pos.clone(),silent:!0,burn:!0,allowChain:!1})}}updateLavaPools(e){if(this.lavaPoolCooldown=Math.max(0,this.lavaPoolCooldown-e),this.lavaPools.length!==0){for(let t of this.lavaPools)if(!(this.now>t.until)){for(let n of this.enemies)n.dead||Math.hypot(n.pos.x-t.position.x,n.pos.z-t.position.z)>t.radius+n.radius*.7||this.damageEnemy(n,t.dps*e,{weapon:t.weapon,point:t.position.clone(),silent:!0,burn:!0,allowChain:!1});Math.random()<e*26&&this.effects.burst(new V(t.position.x+i(-t.radius,t.radius)*.75,.2,t.position.z+i(-t.radius,t.radius)*.75),16747054,2,2.4,.7,{spread:2.2})}this.lavaPools=this.lavaPools.filter(e=>e.until>this.now)}}fireVaporise(e,t){let n=this.player.muzzleWorld(),r=n.clone(),i=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion),a=e.range;this.effects.lightFan(n,i,e.accent,a,Hf,.55),this.effects.lightFan(n,i,16777215,a*.82,Hf*.64,.34);for(let t=0;t<17;t+=1){let o=-.6+t/16*Hf*2,s=i.clone().applyAxisAngle(Vf,o),c=Math.min(this.arena.rayDistance(r,s,a),this.arena.wallDistance(r,s,a),a),l=r.clone().addScaledVector(s,c);this.effects.beam(n,l,t%4==0?16777215:t%3==0?this.player.skin?.accent??15269887:e.accent,.42,2.1+Math.random()*2.2,.85),this.effects.tracer(n,l,15269887,.26)}this.effects.shockwave(this.player.pos.clone().setY(.16),e.accent,16,.55),this.effects.muzzleBloom(n,e.accent,2.2);let o=0;for(let r of[...this.enemies]){if(r.dead)continue;let i=this.enemyCenter(r);this.effects.arc(n,i,14221311,.18),this.effects.burst(i,14221311,r.isBoss?40:26,r.isBoss?8:6,.8),this.effects.shockwave(i.clone().setY(.5),e.accent,r.isBoss?6:3.2,.5),r.isBoss?this.damageEnemy(r,t,{weapon:e,point:i,ignorePhase:!0}):(this.damageEnemy(r,r.hp+r.overshield+1e3,{weapon:e,point:i,ignorePhase:!0}),r.dead&&(o+=1))}this.player.addShake(.5),this.effects.shockwave(this.player.pos.clone().setY(.12),e.accent,13,.7),this.effects.explosion(n,e.accent,2.2,.6),o>0&&this.hooks.toast(`VAPORISED ×${o}`,`weapon`)}fireLightning(e,t){let n=this.player.camera.position.clone(),r=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion),i=Math.min(this.arena.rayDistance(n,r,e.range),this.arena.wallDistance(n,r,e.range)),a=Math.min(i,this.groundDistance(n,r,i),e.range),o=this.rayEnemyHits(n,r,a)[0],s=o?o.point.clone():n.clone().addScaledVector(r,a),c=this.arena.floorHeightAt(this.player.pos.x,this.player.pos.z,this.player.pos.y+.1),l=this.arena.floorHeightAt(s.x,s.z,Math.min(s.y,c)+.1);s.y=l+.18;let u=e.lightning?e.lightning.radius*(this.mods?.blastRadius??1):12;this.effects.lightningStrike(s,e.accent,u);let d=0,f=s.clone().setY(s.y+.35);for(let n of[...this.enemies]){if(n.dead||this.arena.floorHeightAt(n.pos.x,n.pos.z,n.pos.y+.1)>l+1.15&&!this.arena.lineOfSight(f,this.enemyCenter(n)))continue;let r=this.enemyCenter(n);r.distanceTo(s)>u+n.radius||(this.effects.arc(s,r,14219007,.2),this.effects.burst(r,16777215,n.isBoss?28:18,7,.65),n.isBoss?this.damageEnemy(n,t,{weapon:e,point:r,ignorePhase:!0}):(this.damageEnemy(n,n.hp+n.overshield+1e3,{weapon:e,point:r,ignorePhase:!0}),n.dead&&(d+=1)))}this.player.addShake(1.1),this.player.addJolt(1,1.05),this.hooks.strikeFlash(),this.audio.explosion(2.4),d>0&&this.hooks.toast(`THUNDERSTRUCK ×${d}`,`weapon`)}fireRefracting(e,t,n){let r=this.player.camera.position.clone(),i=this.spreadDirection(new V(0,0,-1).applyQuaternion(this.player.camera.quaternion),n),a=1,o=this.player.muzzleWorld();for(let n=0;n<=e.wallBounce;n+=1){let s=this.arena.wallDistance(r,i,e.range),c=this.arena.rayDistance(r,i,e.range),l=Math.min(s,c,e.range),u=this.rayEnemyHits(r,i,l),d=r.clone().addScaledVector(i,l),f=n===0?o:r;if(u.length>0){let n=u[0];if(n){let r=t*a*(n.headshot?e.headshot*(this.mods?.headshot??1):1);this.damageEnemy(n.enemy,r,{weapon:e,headshot:n.headshot,point:n.point}),this.hits+=1,this.emitBeam(f,n.point,e)}return}if(this.emitBeam(f,d,e),n>=e.wallBounce||!Number.isFinite(s)||c<s)return;let p=new V(d.x,0,d.z).normalize();i.reflect(p),r=d.clone().addScaledVector(i,.06),a*=1.25}}chainDamage(e,t,n,r,i){let a=e;try{for(let e=0;e<n;e+=1){let e=this.nearestEnemy(this.enemyCenter(a),7.5,a);if(!e||(this.effects.tracer(this.enemyCenter(a),this.enemyCenter(e),r,.14),this.damageEnemy(e,t,{weapon:i,point:this.enemyCenter(e),silent:!1,allowChain:!1}),a=e,t*=.6,a.dead))return}}catch{}}fireProjectiles(e,t,n,r,i){let a=this.player.camera.position.clone(),o=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion),s=this.player.muzzleWorld(),c={...n,...i},l=e.projectile?e.pellets:1,u=(e.spread+(l>3?1.2:0))*(this.player.aiming?.35:1);for(let n=0;n<l;n+=1){let n=this.spreadDirection(o,u),i=a.clone().addScaledVector(n,.65),l=this.makeShot(e,c,t*(r?3:1),i,n,e.accent);this.shots.push(l),this.effects.tracer(s,i,e.accent,.05)}let d=e.model===`cannon`||e.model===`launcher`;this.effects.muzzleBloom(s,this.player.skin?.accent??e.accent,d?2:1.4),this.effects.burst(s,e.accent,d?10:6,d?4.5:3.2,.32,{spread:1.7})}makeShot(e,t,n,r,i,a){let o=new Br,s=new G(t.returnToPlayer?this.glaiveGeometry:this.shotGeometry,new W({color:a,transparent:!0,opacity:.95}));s.scale.setScalar(t.radius*(t.returnToPlayer?1.8:2.6)),o.add(s);let c=new ma(new ea({map:this.glow,color:a,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));return c.scale.setScalar(Math.max(.7,t.radius*11)),o.add(c),o.position.copy(r),this.scene.add(o),{id:this.shotId++,group:o,core:s,pos:r.clone(),vel:i.clone().multiplyScalar(t.speed),radius:Math.max(.16,t.radius),damage:n,spec:{...t},weapon:e,color:a,hits:new Set,age:0,life:t.life,returning:!1,airburst:!1,isGrenade:!1}}tryAlt(){let e=this.player.current;if(!e)return;let t=e.def,n=t.alt;if(!n||e.altCooldown>0||e.reloadTimer>0)return;if(e.ammo<=0){this.player.startReload();return}this.mode!==`range`&&--e.ammo,this.cheatInfiniteAmmo&&(e.ammo=this.player.magazineSize(t)),e.altCooldown=n.cooldown,e.fireTimer=Math.max(e.fireTimer,.22);let r=se(t)*(this.mods?.damage??1)*this.relicDamage,i=this.player.muzzleWorld();this.audio.shot(t.model);let a=t.recoil*.55,o=Math.max(.16,this.shotShake(t)*.7);switch(n.id){case`overcharge`:e.overchargeShots=3,a=.5,this.hooks.toast(`OVERCHARGE ARMED — 3 ROUNDS`,`weapon`),this.effects.burst(i,t.accent,12,3,.4);break;case`breath`:this.fireHitscan(t,r*.6,!1,!0,0,13),a=2.2,this.shotsFired+=1;break;case`railshot`:this.fireHitscan(t,r*2.6,!1,!1,5,.1),a=2.6,this.effects.beam(i,this.aimEndpoint(80),t.accent,.2,1.6),this.shotsFired+=1;break;case`collapse`:{let e=this.aimPoint(60);this.explodeAt(e,8*(this.mods?.blastRadius??1),170*(this.mods?.damage??1),11566591,{hurtsPlayer:!1,hurtsEnemies:!0,weapon:t}),this.addField(e,7,1.6,34,t),this.player.addShake(.5);break}case`swarm`:{let e=t.projectile;if(e){let n=this.player.camera.position.clone(),i=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion);for(let a=0;a<8;a+=1){let a=this.spreadDirection(i,9),o=this.makeShot(t,{...e},r,n.clone().addScaledVector(a,.6),a,t.accent);this.shots.push(o)}this.shotsFired+=8}break}case`stasis`:this.freezeNearby(12,3),this.effects.shockwave(this.player.pos.clone().setY(.05),7534079,12,.8),this.effects.burst(this.player.pos.clone().setY(1),7534079,30,6,.6),this.hooks.toast(`STASIS FIELD DEPLOYED`,`weapon`),this.player.addShake(.2);break;case`airburst`:{let e=t.projectile;if(e){let n=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion),i=this.makeShot(t,{...e,gravity:0},r,this.player.camera.position.clone().addScaledVector(n,.65),n,t.accent);i.airburst=!0,this.shots.push(i),this.shotsFired+=1}break}case`recall`:for(let e of this.shots)e.spec.returnToPlayer&&(e.returning=!0,e.hits.clear());break;case`cluster`:{let e=t.projectile;if(e){let n=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion),i=this.makeShot(t,{...e},r,this.player.camera.position.clone().addScaledVector(n,.8),n,t.accent);i.spec={...i.spec,cluster:5},this.shots.push(i),this.shotsFired+=1}break}case`nova`:this.explodeAt(this.player.pos.clone().setY(1),12,260*(this.mods?.damage??1),16731550,{hurtsPlayer:!1,hurtsEnemies:!0,weapon:t}),this.player.addShake(.8),this.effects.shockwave(this.player.pos.clone().setY(.08),16731550,12,.9)}n.id!==`recall`&&(this.player.addRecoil(a*(this.player.aiming?.75:1)),this.player.addShake(o)),e.ammo<=0&&this.mode!==`range`&&this.player.startReload()}throwGrenade(){if(this.player.grenadeCooldown>0)return;let e=this.mods?.blastRadius??1;this.player.grenadeCooldown=7*(1-Math.min(.6,this.mods?.grenade??0));let t=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion);t.y+=.18,t.normalize();let n={speed:21,radius:.22,gravity:19,life:2.4,explode:5.4*e,explodeDamage:170*e*(this.mods?.damage??1),homing:0,bounce:1,returnToPlayer:!1,cluster:0,pull:0,pullRadius:0,pullDuration:0,split:0},r=ie.m7??re[0];if(!r)return;let i=this.makeShot(r,n,n.explodeDamage,this.player.camera.position.clone().addScaledVector(t,.6),t,r.accent);i.isGrenade=!0,i.airburst=!1,this.shots.push(i),this.player.addRecoil(.9,!1),this.player.addShake(.2),this.audio.reload(),this.hooks.toast(`FRAG OUT`,`weapon`)}updateEnemies(e){for(let t of this.enemies)Jd(t,e,this.enemyWorld),t.dead&&!t.selfDestructed&&!this.resolvedDeaths.has(t.id)&&this.killEnemy(t,{});this.releasePending(),this.separateEnemies(),this.activeBoss?.dead&&(this.activeBoss=null),this.enemies=this.enemies.filter(e=>!e.dead||(pf(e,this.scene),!1))}separateEnemies(){let e=this.enemies;for(let t=0;t<e.length;t+=1){let n=e[t];if(n&&!n.dead)for(let r=t+1;r<e.length;r+=1){let t=e[r];if(!t||t.dead||n.isBoss||t.isBoss)continue;let i=t.pos.x-n.pos.x,a=t.pos.z-n.pos.z,o=n.radius+t.radius+.15,s=i*i+a*a;if(s>o*o||s<1e-4)continue;let c=Math.sqrt(s),l=(o-c)*.5,u=i/c,d=a/c;n.pos.x-=u*l,n.pos.z-=d*l,t.pos.x+=u*l,t.pos.z+=d*l}}}updateEnemyShots(e){let t=this.player.pos.clone().setY(this.player.pos.y+1);for(let n of[...this.enemyShots]){if(!this.enemyShots.includes(n))continue;if(n.life-=e,n.homing>0){let r=t.clone().sub(n.pos).normalize().multiplyScalar(n.vel.length());n.vel.lerp(r,Math.min(1,n.homing*e))}let r=n.pos.clone();n.pos.addScaledVector(n.vel,e),n.group.position.copy(n.pos),Math.random()<e*30&&this.effects.burst(n.pos,n.element.color,1,.6,.3);let i=n.life<=0||n.pos.y<=.08||this.arena.floorBlockedAt(n.pos.x,n.pos.z,n.pos.y)||this.arena.floorSegmentBlocked(r,n.pos);if(!i&&this.arena.pointBlocked(n.pos.x,n.pos.z,.05)&&(i=!0),!i&&this.player.alive&&n.pos.distanceTo(t)<n.radius+.55&&(this.damagePlayer(n.damage,n.element,n.source,n.pos,1.5),this.effects.burst(n.pos,n.element.color,10,3,.35),i=!0),i){this.scene.remove(n.group),this.disposeGroup(n.group);let e=this.enemyShots.indexOf(n);e>=0&&this.enemyShots.splice(e,1)}}}updatePlayerShots(e){for(let t of[...this.shots]){if(!this.shots.includes(t))continue;if(t.age+=e,t.life-=e,t.spec.homing>0&&!t.returning){let n=this.nearestEnemy(t.pos,28);if(n){let r=this.enemyCenter(n).sub(t.pos).normalize().multiplyScalar(t.vel.length());t.vel.lerp(r,Math.min(1,t.spec.homing*e))}}if(t.spec.returnToPlayer&&(!t.returning&&t.age>.45&&(t.returning=!0,t.hits.clear()),t.returning)){let e=this.player.pos.clone().setY(1.1).sub(t.pos);if(e.length()<1.4){this.removeShot(t);continue}t.vel.copy(e.normalize().multiplyScalar(t.vel.length()*1.1))}t.vel.y-=t.spec.gravity*e;let n=t.pos.clone();if(t.pos.addScaledVector(t.vel,e),t.group.position.copy(t.pos),t.core.rotation.x+=e*9,t.core.rotation.y+=e*13,this.arena.floorBlockedAt(t.pos.x,t.pos.z,t.pos.y)||this.arena.floorSegmentBlocked(n,t.pos)||t.airburst&&t.age*t.spec.speed>=14){this.detonateShot(t),this.removeShot(t);continue}let r=!1;for(let e of this.enemies){if(e.dead||t.hits.has(e.id))continue;let n=this.enemyCenter(e);if(t.pos.distanceTo(n)>e.radius+t.radius+.45&&t.pos.distanceTo(new V(e.pos.x,.5,e.pos.z))>e.radius+t.radius+.2)continue;t.hits.add(e.id);let i=t.damage;if(this.damageEnemy(e,i,{weapon:t.weapon,point:t.pos.clone(),burn:t.weapon.special===`burn`}),t.spec.explode>0){this.detonateShot(t),r=!0;break}if(t.spec.returnToPlayer)this.effects.burst(t.pos,t.color,6,3,.3);else if(t.hits.size>t.weapon.pierce+1){r=!0;break}}if(r)this.removeShot(t);else{if(this.arena.pointBlocked(t.pos.x,t.pos.z,t.radius)||t.pos.y<=.05){if(t.spec.bounce>0&&t.pos.y<=.1)t.pos.y=.12,t.vel.y=Math.abs(t.vel.y)*.45,t.vel.x*=.8,t.vel.z*=.8,--t.spec.bounce;else if(t.spec.bounce>0)t.vel.x*=-.6,t.vel.z*=-.6,--t.spec.bounce;else{this.detonateShot(t),this.removeShot(t);continue}}t.life<=0?(this.detonateShot(t),this.removeShot(t)):t.returning&&t.age>6?this.removeShot(t):Math.random()<e*18&&this.effects.burst(t.pos,t.color,1,.3,.25)}}}detonateShot(e){if(e.spec.explode>0&&this.explodeAt(e.pos.clone(),e.spec.explode*(this.mods?.blastRadius??1),e.spec.explodeDamage*(this.mods?.damage??1),e.color,{hurtsPlayer:!1,hurtsEnemies:!0,weapon:e.weapon}),e.spec.pull>0&&this.addField(e.pos.clone(),e.spec.pullRadius,e.spec.pullDuration,e.spec.pull,e.weapon),e.spec.cluster>0)for(let t=0;t<e.spec.cluster;t+=1){let t=new V(i(-1,1),i(.4,1.2),i(-1,1)).normalize(),n=this.makeShot(e.weapon,{...e.spec,explode:Math.max(1.6,e.spec.explode*.5),explodeDamage:Math.max(18,e.spec.explodeDamage*.35),cluster:0},e.damage*.4,e.pos.clone(),t,e.color);this.shots.push(n)}}addField(e,t,n,r,i){this.fields.push({position:e.clone(),radius:t,until:this.now+n,dps:r,color:11566591,weapon:i}),this.effects.shockwave(e,11566591,t,n)}updateFields(t){for(let n of this.fields)if(!(n.until-this.now<=0)){for(let e of this.enemies){if(e.dead)continue;let r=new V(n.position.x-e.pos.x,0,n.position.z-e.pos.z),i=r.length();i>n.radius||i<.01||(e.pos.addScaledVector(r.normalize(),Math.min(i,5*t)),this.damageEnemy(e,n.dps*t,{weapon:n.weapon,point:e.pos.clone(),silent:!0,allowChain:!1}))}if(Math.random()<t*20){let t=i(0,e);this.effects.burst(new V(n.position.x+Math.cos(t)*n.radius*.7,.6,n.position.z+Math.sin(t)*n.radius*.7),11566591,1,2,.4)}}this.fields=this.fields.filter(e=>e.until>this.now)}updateRelicInteraction(e){if(!this.player.alive||this.paused){this.relicFocus=null,this.relicHold=0;return}let t=null,n=1/0;for(let e of this.pickups){if(e.kind!==`relic`||!e.relic)continue;let r=Math.hypot(e.group.position.x-this.player.pos.x,e.group.position.z-this.player.pos.z);if(r>3.1||r>=n)continue;let i=new V(this.player.pos.x,1.2,this.player.pos.z),a=new V(e.group.position.x,1.2,e.group.position.z);this.arena.lineOfSight(i,a)&&(t=e,n=r)}if(!t)this.relicFocus=null,this.relicHold=Math.max(0,this.relicHold-e*4);else if(this.relicFocus!==t&&(this.relicFocus=t,this.relicHold=0),this.input.keys.has(`KeyE`)){if(this.relicHold=Math.min(.78,this.relicHold+e),this.relicHold>=.78){let e=this.pickups.indexOf(t);this.collectRelic(t),e>=0&&this.removePickup(e),this.relicFocus=null,this.relicHold=0}}else this.relicHold=Math.max(0,this.relicHold-e*3.2)}updatePickups(e){for(let t=this.pickups.length-1;t>=0;--t){let n=this.pickups[t];n&&(n.age+=e,n.phase+=e,n.kind===`relic`?(n.group.position.y=.95+Math.sin(n.phase*2.1)*.18,n.group.rotation.y+=e*2.1):(n.group.position.y=.7+Math.sin(n.phase*2.4)*.16,n.group.rotation.y+=e*1.4),n.age>n.life?this.removePickup(t):this.player.alive&&n.kind!==`relic`&&(Math.hypot(n.group.position.x-this.player.pos.x,n.group.position.z-this.player.pos.z)>1.9||(this.collectPickup(n),this.removePickup(t))))}}spawnRelic(t){if(!this.save||this.relicSpawnedThisSector||this.pickups.some(e=>e.kind===`relic`))return;let n=pd(this.relicBoons),r=t?t.clone():this.arena.randomOpenPoint(9,25);r.y=0,this.arena.collide(r,.8,1);let a=new Br,o=new U(n.color),s=new G(new So(.42,1),new q({color:1119e3,emissive:o,emissiveIntensity:2.2,roughness:.24,metalness:.7}));a.add(s);let c=new G(new Co(.24,0),new W({color:16777215,transparent:!0,opacity:.75}));a.add(c);let l=new G(new Do(.62,.035,8,36),new W({color:o,transparent:!0,opacity:.9}));l.rotation.x=Math.PI/2,a.add(l);let u=new G(new Do(.86,.018,6,40),new W({color:o,transparent:!0,opacity:.45}));u.rotation.set(Math.PI/2.8,.4,0),a.add(u);let d=new ma(new ea({map:this.glow,color:o,transparent:!0,opacity:.72,blending:2,depthWrite:!1}));d.scale.setScalar(5.2),a.add(d);let f=new ws(o,22,9,2);a.add(f),a.position.copy(r),a.position.y=.95,this.scene.add(a),this.pickups.push({group:a,kind:`relic`,amount:n.cores??0,relic:n,phase:i(0,e),age:0,life:95}),this.relicSpawnedThisSector=!0,this.hooks.banner(`${n.rarity.toUpperCase()} SIGNAL`,`A SEALED RELIC IS IN THE ARENA — HOLD E TO CLAIM`,`relic`),this.hooks.toast(`RELIC SIGNAL DETECTED`,`relic`),this.audio.pickup()}collectRelic(e){let t=e.relic;if(t){if(t.kind===`boon`&&t.boonId){if(!this.relicBoons.includes(t.boonId))switch(this.relicBoons.push(t.boonId),t.boonId){case`overclock`:this.relicDamage+=.3;break;case`aegis`:this.player.addMaxShieldBonus(50);break;case`rapid`:this.relicFireRate+=.2;break;case`midas`:this.relicCoreGain+=.5;break;case`sanguine`:this.relicLifesteal+=3}}else this.runCores+=t.cores??0;this.hooks.banner(`${t.rarity.toUpperCase()} RELIC CLAIMED`,t.name,`relic`),this.hooks.toast(`${t.rarity.toUpperCase()} — ${t.name.toUpperCase()}`,`relic`),this.effects.explosion(e.group.position,new U(t.color).getHex(),2.2,.8),this.effects.burst(e.group.position,new U(t.color).getHex(),42,8,.8),this.player.addShake(.16),this.audio.levelUp()}}collectPickup(e){switch(e.kind){case`health`:this.player.heal(e.amount),this.player.addShield(10),this.hooks.pickup(`+${e.amount} HEALTH`,`#6ee7a8`),this.effects.shockwave(e.group.position,7268264,2,.4);break;case`ammo`:{let e=1+(this.mods?.scavenge??0);for(let t of this.player.weapons)t.reserve=Math.min(t.def.reserve,t.reserve+Math.ceil(t.def.reserve*.18*e));this.hooks.pickup(`AMMO RESTOCKED`,`#ffd15c`);break}case`cores`:{let t=e.amount*(1+(this.mods?.coreGain??0))*this.relicCoreGain+this.coreCarry,n=Math.floor(t);this.coreCarry=t-n,n>0&&(this.runCores+=n,this.hooks.pickup(`+${n} CORES`,`#7ff5ff`));break}}this.effects.burst(e.group.position,10418175,16,4,.5),this.audio.pickup()}removePickup(e){let t=this.pickups[e];t&&(this.scene.remove(t.group),t.group.traverse(e=>{e instanceof G&&e.geometry.dispose()}),this.disposeGroup(t.group),this.pickups.splice(e,1),this.relicFocus===t&&(this.relicFocus=null,this.relicHold=0))}updateDrones(e){for(let t=this.drones.length-1;t>=0;--t){let n=this.drones[t];if(!n)continue;if(n.phase+=e,n.life-=e,!n.permanent&&n.life<=0){this.scene.remove(n.group),this.disposeGroup(n.group),this.drones.splice(t,1);continue}let r=n.phase*.9,i=new V(this.player.pos.x+Math.cos(r)*2.2,this.player.pos.y+1.9+Math.sin(n.phase*1.7)*.1,this.player.pos.z+Math.sin(r)*2.2);if(n.pos.lerp(i,Math.min(1,e*4)),n.group.position.copy(n.pos),n.group.rotation.y+=e*2,n.cooldown-=e,n.cooldown<=0){let e=this.nearestEnemy(n.pos,18);if(e){n.cooldown=.65;let t=n.pos.clone(),r=this.enemyCenter(e);this.effects.tracer(t,r,n.color,.1),this.damageEnemy(e,n.damage,{point:r,silent:!1})}else n.cooldown=.3}}}ensureGuardian(){if(this.drones.some(e=>e.permanent))return;let e=new Br,t=new G(new So(.16,1),new W({color:9174942}));e.add(t);let n=new G(new Do(.26,.02,4,18),new W({color:12255168,transparent:!0,opacity:.8}));n.rotation.x=Math.PI/2,e.add(n),this.scene.add(e),this.drones.push({group:e,pos:this.player.pos.clone().add(new V(1.5,1.8,1.5)),cooldown:0,damage:20+this.sector*2,permanent:!0,life:999,phase:0,color:9174942}),this.hooks.toast(`GUARDIAN DRONE ONLINE`,`perk`)}raiseHusk(){let t=new Br,n=new G(new So(.2,1),new W({color:10354539}));t.add(n);let r=new G(new Do(.34,.03,4,16),new W({color:14221214,transparent:!0,opacity:.7}));r.rotation.x=Math.PI/2,t.add(r),this.scene.add(t),this.drones.push({group:t,pos:this.player.pos.clone().add(new V(i(-1.5,1.5),1.7,i(-1.5,1.5))),cooldown:0,damage:34,permanent:!1,life:18,phase:i(0,e),color:10354539})}damageEnemy(e,t,n={}){if(e.dead||t<=0)return;if(!n.ignorePhase&&this.now<e.phasedUntil){n.silent||this.hooks.damageNumber(this.enemyCenter(e).add(new V(0,.4,0)),`PHASED`,`normal`);return}let r=t;if(e.species.element.trait===`plated`&&(r*=.9),this.now<e.freezeUntil&&(r*=1.6),e.hasShield&&e.shieldPlate){let t=(n.point??this.player.pos).clone().sub(e.pos).setY(0);if(t.lengthSq()>.001){t.normalize();let n=new V(Math.sin(e.facing),0,Math.cos(e.facing));t.dot(n)>.15&&(r*=.25)}}e.hp/e.maxHp<.3&&(r*=1+(this.mods?.execute??0)),this.cheatOneHit&&(r=e.hp+e.overshield+1);let a=r;if(e.overshield>0){let t=Math.min(e.overshield,a);e.overshield-=t,a-=t}if(e.hp-=a,e.flashUntil=this.now+.08,e.lastHitAt=this.now,this.damageDealt+=r,this.statsHitFlash(e,r,n),!n.silent){this.hooks.hitmarker(!1,!!n.headshot),this.audio.hit(!!n.headshot);let t=n.headshot?`headshot`:n.crit?`crit`:`normal`,a=this.enemyCenter(e).add(new V(i(-.25,.25),.25,i(-.25,.25)));this.hooks.damageNumber(a,String(Math.max(1,Math.round(r))),t),this.effects.burst(e.pos.clone().setY(e.pos.y+e.height*i(.4,.8)),e.species.element.color,n.headshot?8:4,3,.3)}if((n.burn||this.mods?.burnChance)&&(n.burn||Math.random()<(this.mods?.burnChance??0))&&(e.burnUntil=Math.max(e.burnUntil,this.now+3),e.burnDps=Math.min(e.maxHp*.12,e.burnDps+r*.2)),this.mods?.slowChance&&Math.random()<this.mods.slowChance&&(e.slowUntil=this.now+2),this.mods?.chainOnHit&&n.weapon&&n.allowChain!==!1){let t=this.nearestEnemy(this.enemyCenter(e),7,e);t&&(this.effects.tracer(this.enemyCenter(e),this.enemyCenter(t),9174942,.1),this.damageEnemy(t,r*.45,{weapon:n.weapon,point:this.enemyCenter(t),allowChain:!1}))}switch(n.weapon?.special){case`burn`:e.burnUntil=Math.max(e.burnUntil,this.now+2.8),e.burnDps=Math.min(e.maxHp*.15,e.burnDps+r*.3);break;case`freeze`:e.slowUntil=this.now+2.2,Math.random()<.25&&(e.freezeUntil=Math.max(e.freezeUntil,this.now+.9));break;case`slow`:e.slowUntil=Math.max(e.slowUntil,this.now+2.4)}e.hp<=0&&this.killEnemy(e,n)}statsHitFlash(e,t,n){n.silent||this.now-this.lastDamageNumberAt>.02&&(this.lastDamageNumberAt=this.now)}killEnemy(t,n){if(t.dead&&this.resolvedDeaths.has(t.id)||this.resolvedDeaths.has(t.id))return;t.dead=!0,this.resolvedDeaths.add(t.id);let r=t.species.archetype.id===`bomber`&&!t.selfDestructed,a=t.species.archetype.id===`splitter`&&!t.mini,o=t.isBoss,s=t.species.element.color,c=this.enemyCenter(t);this.combo+=1,this.comboTimer=4.2,this.maxCombo=Math.max(this.maxCombo,this.combo),this.kills+=1,this.player.aiming&&this.player.current?.def.scope&&(this.scopedKills+=1),n.headshot&&(this.headshotKills+=1);let l=this.comboMultiplier,u=Math.round(t.scoreValue*(1+this.sector*.06)*(M[this.mode].scoreMult||0)*(this.mods?.score??1)*l);if(this.score+=u,this.effects.explosion(c,s,t.isBoss?6:1.4,t.isBoss?2.2:.7),this.effects.burst(c,t.species.element.glow,t.isBoss?90:18,t.isBoss?13:5,.8),this.audio.kill(),this.hooks.killFeed(`${t.name}  ·  ${t.species.element.name.toUpperCase()}`,t.species.element.css),this.hooks.hitmarker(!0,!!n.headshot),this.player.heal((this.mods?.lifesteal??0)+this.relicLifesteal),this.mods?.ammoOnKill&&this.player.current){let e=this.player.current;e.reserve=Math.min(e.def.reserve,e.reserve+this.mods.ammoOnKill)}if(n.weapon&&(this.runWeaponKills[n.weapon.id]=(this.runWeaponKills[n.weapon.id]??0)+1,this.save&&(this.save.weaponKills[n.weapon.id]=(this.save.weaponKills[n.weapon.id]??0)+1),n.weapon.special===`necro`&&this.raiseHusk()),r?this.explodeAt(c,4.4,t.damage,s,{hurtsPlayer:!0,hurtsEnemies:!1,element:t.species.element}):this.volatileDeaths&&!o&&this.explodeAt(c,3.4,45,s,{hurtsPlayer:!1,hurtsEnemies:!0,weapon:n.weapon}),a)for(let n=0;n<2;n+=1){let n=i(0,e);this.pendingSpawns.push({species:t.species,position:new V(t.pos.x+Math.cos(n)*1.2,0,t.pos.z+Math.sin(n)*1.2),mini:!0,elite:0,boss:null})}this.mods?.explodeOnKill&&Math.random()<this.mods.explodeOnKill&&this.explodeAt(c,4.5,70*(this.mods?.damage??1),16757575,{hurtsPlayer:!1,hurtsEnemies:!0,weapon:n.weapon}),this.dropLoot(t),o&&(this.bossKills+=1,this.slowUntil=this.now+1.4,this.score+=Math.round(6e3*(M[this.mode].scoreMult||0)),this.hooks.bossDefeat(),this.hooks.banner(`${t.name.toUpperCase()} DOWN`,`THRONE CLAIMED`,`boss`),this.player.addShake(.8),this.spawnRelic(c.clone()),this.spawnPickup(`health`,t.pos.clone().add(new V(1.5,0,0))),this.spawnPickup(`ammo`,t.pos.clone().add(new V(-1.5,0,0))),this.spawnPickup(`cores`,t.pos.clone().add(new V(0,0,1.7)),24),this.spawnPickup(`cores`,t.pos.clone().add(new V(-1.2,0,-1.2)),18),this.spawnPickup(`cores`,t.pos.clone().add(new V(1.2,0,-1.2)),18),this.activeBoss=null,this.audio.boss()),t.group.visible=!1,this.effects.burst(c,s,34,7,.9)}dropLoot(e){if(e.dummy)return;let t=e.elite>0,n=e.pos.clone();t?(this.spawnPickup(`ammo`,n.clone().add(new V(i(-1,1),0,i(-1,1)))),this.spawnPickup(`cores`,n.clone().add(new V(i(-1,1),0,i(-1,1))),9+Math.floor(i(0,5)))):Math.random()<.34&&this.spawnPickup(`cores`,n,2+Math.floor(i(0,4))),Math.random()<(t?.38:.16)?this.spawnPickup(`health`,n):Math.random()<.24&&this.spawnPickup(`ammo`,n)}spawnPickup(t,n,r){if(this.pickups.length>26)return;let a=new Br,o=t===`health`?7268264:t===`ammo`?16765276:8386047,s=new q({color:o,emissive:new U(o),emissiveIntensity:.7,metalness:.4,roughness:.35}),c=new W({color:329739});if(t===`health`){let e=new G(new K(.5,.16,.16),s),t=new G(new K(.16,.5,.16),s);a.add(e,t)}else if(t===`ammo`){a.add(new G(new K(.5,.34,.34),s));let e=new G(new K(.52,.07,.36),c);a.add(e)}else{a.add(new G(new Co(.26,0),s));let e=new G(new Do(.35,.02,4,16),s);e.rotation.x=Math.PI/2,a.add(e)}let l=new ma(new ea({map:this.glow,color:o,transparent:!0,opacity:.6,blending:2,depthWrite:!1}));l.scale.setScalar(1.4),a.add(l),a.position.copy(n),a.position.y=.7,this.scene.add(a),this.pickups.push({group:a,kind:t,amount:r??(t===`cores`?6:30),phase:i(0,e),age:0,life:70})}removeShot(e){this.scene.remove(e.group),this.disposeGroup(e.group);let t=this.shots.indexOf(e);t>=0&&this.shots.splice(t,1)}removeEnemyShot(e){this.scene.remove(e.group),this.disposeGroup(e.group)}disposeGroup(e){e.traverse(e=>{if(e instanceof G){let t=e.material;Array.isArray(t)?t.forEach(e=>e.dispose()):t&&t.dispose()}e instanceof ma&&e.material.dispose()})}spawnEnemyShot(e,t,n,r,a={}){if(this.enemyShots.length>150)return;let o=t.y>.2?t.y:1,s=t.clone().setY(o).sub(e).normalize();s.x+=i(-.03,.03),s.y+=i(-.02,.02),s.z+=i(-.03,.03),s.normalize();let c=a.speed??18,l=new Br,u=r.color,d=new G(this.enemyShotGeometry,new W({color:u,transparent:!0,opacity:.95}));d.scale.setScalar((a.radius??.2)*1.6),l.add(d);let f=new ma(new ea({map:this.glow,color:u,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));f.scale.setScalar(1.1),l.add(f),l.position.copy(e),this.scene.add(l),this.enemyShots.push({group:l,pos:e.clone(),vel:s.multiplyScalar(c),damage:n,element:r,radius:a.radius??.2,life:6,homing:a.homing??0,source:r.name})}damagePlayer(e,t,n,r,i=0){if(!this.player.alive||this.mode===`range`||!this.runActive||this.paused||this.cheatGod||this.player.isHovering()||performance.now()/1e3<this.player.invulnUntil)return;let a=e;if(this.player.shield>0){let e=Math.min(this.player.shield,a);this.player.shield-=e,a-=e}if(a>0&&this.player.takeRawDamage(a,!1),this.player.lastDamageAt=performance.now()/1e3,this.damageTaken+=e,this.sectorDamageTaken+=e,this.player.addShake(Math.min(.5,.12+e*.007)),this.hooks.damageFlash(e),this.audio.hurt(),r&&i>0&&this.player.knock(i,r),r&&this.mods?.thorns){let t=this.nearestEnemy(this.player.pos,4.5);t&&(this.damageEnemy(t,e*this.mods.thorns,{point:this.player.pos.clone()}),this.hooks.damageNumber(this.player.pos.clone().setY(1.4),`${Math.round(e*this.mods.thorns)} THORNS`,`crit`))}switch(t.trait){case`burn`:this.player.statusBurnUntil=Math.max(this.player.statusBurnUntil,performance.now()/1e3+3),this.player.statusBurnDps=Math.max(this.player.statusBurnDps,e*.12);break;case`chill`:this.player.slowUntil=performance.now()/1e3+2.4;break;case`venom`:this.player.statusPoisonUntil=Math.max(this.player.statusPoisonUntil,performance.now()/1e3+4),this.player.statusPoisonDps=Math.max(this.player.statusPoisonDps,e*.08);break;case`blink`:if(r){let e=this.player.pos.clone().sub(r).setY(0).normalize();this.player.vel.x-=e.x*2.5,this.player.vel.z-=e.z*2.5}}this.player.hp<=0&&(this.mods?.revive&&!this.player.reviveUsed?(this.player.reviveUsed=!0,this.player.hp=Math.round(this.player.maxHp*.5),this.player.alive=!0,this.player.invulnUntil=performance.now()/1e3+1.6,this.player.shield=this.player.maxShield,this.effects.explosion(this.player.pos.clone().setY(1),16765276,5,1.2),this.hooks.toast(`SECOND WIND TRIGGERED`,`perk`),this.audio.levelUp()):(this.player.hp=0,this.player.alive=!1))}explodeAt(e,n,r,i,a={}){let o=a.hurtsEnemies!==!1,s=a.hurtsPlayer===!0;if(o)for(let i of this.enemies){if(i.dead||!this.sameStoreyPoint(e,i.pos))continue;let o=Math.hypot(i.pos.x-e.x,i.pos.z-e.z);if(o>n+i.radius)continue;let s=1-t(o/n,0,1)*.65;this.damageEnemy(i,r*s,{weapon:a.weapon,point:e,silent:a.silent})}if(s&&this.player.alive&&this.sameStoreyPoint(e,this.player.pos)){let i=Math.hypot(this.player.pos.x-e.x,this.player.pos.z-e.z);if(i<n){let o=1-t(i/n,0,1)*.6;this.damagePlayer(r*o,a.element??Ne.ferrite,`explosion`,e,4)}}this.effects.explosion(e,i,n,1);let c=.3+.7*t(1-Math.hypot(e.x-this.player.pos.x,e.z-this.player.pos.z)/Math.max(4,n*4.5),0,1);this.player.addShake(t((.3+n*.1)*c,.08,1.15)),n>=6&&this.player.addJolt(t(n/20,.3,1.1),.6),this.audio.explosion(n/4)}freezeNearby(e,t){for(let n of this.enemies)n.dead||this.sameStoreyPoint(this.player.pos,n.pos)&&Math.hypot(n.pos.x-this.player.pos.x,n.pos.z-this.player.pos.z)<=e&&(n.freezeUntil=Math.max(n.freezeUntil,this.now+t),n.slowUntil=Math.max(n.slowUntil,this.now+t))}updateCombo(e){this.combo>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.combo=0,this.comboTimer=0))}aimPoint(e){let t=this.player.camera.position.clone(),n=new V(0,0,-1).applyQuaternion(this.player.camera.quaternion),r=Math.min(this.arena.rayDistance(t,n,e),this.arena.wallDistance(t,n,e)),i=Math.min(r,this.groundDistance(t,n,r),e),a=this.rayEnemyHits(t,n,i);return a.length>0&&a[0]?a[0].point.clone():t.addScaledVector(n,i)}groundDistance(e,t,n){if(t.y>=-2e-4)return 1/0;let r=Math.min(n,90),i=e.clone(),a=0;for(let n=.3;n<=r;n+=.3){if(i.copy(e).addScaledVector(t,n),i.y<=this.arena.floorHeightAt(i.x,i.z,i.y+.2)+.02){let r=a,o=n;for(let n=0;n<6;n+=1){let n=(r+o)/2;i.copy(e).addScaledVector(t,n),i.y<=this.arena.floorHeightAt(i.x,i.z,i.y+.2)+.02?o=n:r=n}return o}a=n}return 1/0}aimEndpoint(e){return this.aimPoint(e)}enemyCenter(e){return new V(e.pos.x,e.pos.y+e.height*.55,e.pos.z)}sameStoreyPoint(e,t){let n=this.arena.floorHeightAt(e.x,e.z,e.y),r=this.arena.floorHeightAt(t.x,t.z,t.y);return Math.abs(n-r)<1.15}nearestEnemy(e,t,n){let r=null,i=t;for(let t of this.enemies){if(t.dead||t===n||!this.sameStoreyPoint(e,t.pos))continue;let a=this.enemyCenter(t).distanceTo(e);a<i&&(i=a,r=t)}return r}rayEnemyHits(e,t,n){let r=[],i=t.x*t.x+t.z*t.z;if(i<1e-6)return r;for(let a of this.enemies){if(a.dead)continue;let o=e.x-a.pos.x,s=e.z-a.pos.z,c=2*(o*t.x+s*t.z),l=o*o+s*s-a.radius*a.radius,u=c*c-4*i*l;if(u<0)continue;let d=Math.sqrt(u),f=(-c-d)/(2*i);if(f<0&&(f=(-c+d)/(2*i)),f<0||f>n)continue;let p=e.y+t.y*f;if(p<a.pos.y-.1||p>a.pos.y+a.height+.2)continue;let m=e.clone().addScaledVector(t,f);r.push({enemy:a,time:f,point:m,headshot:p>a.pos.y+a.height*.78})}return r.sort((e,t)=>e.time-t.time),r}spreadDirection(t,n){if(n<=.001)return t.clone().normalize();let r=new V().crossVectors(t,Vf);r.lengthSq()<1e-4&&r.set(1,0,0),r.normalize();let a=new V().crossVectors(r,t).normalize(),o=i(0,e),s=Math.sqrt(Math.random())*Math.tan(n*Math.PI/180);return t.clone().addScaledVector(r,Math.cos(o)*s).addScaledVector(a,Math.sin(o)*s).normalize()}playEnemySound(e){switch(e){case`roar`:this.audio.boss();break;case`spit`:this.audio.shot(`launcher`);break;case`phase`:this.audio.dash();break;case`charge`:this.audio.shot(`beam`);break;case`heal`:this.audio.pickup();break;case`slam`:this.audio.explosion(.8)}}getEnemyCount(){return this.enemies.filter(e=>!e.dead).length}get bossName(){return this.activeBoss?.name??null}dispose(){window.removeEventListener(`resize`,this.resizeHandler),this.clearAttract(),this.clearEnemies(),this.clearShots(),this.clearPickups(),this.clearDrones(),this.effects.dispose(),this.player.dispose(),this.renderer.dispose(),this.renderer.domElement.remove(),this.glow.dispose(),this.shotGeometry.dispose(),this.glaiveGeometry.dispose(),this.enemyShotGeometry.dispose()}},Gf=`
<div class="hud-top-left">
  <div class="score-block">
    <div class="score-label">SCORE</div>
    <div class="score-value" data-el="score">0</div>
    <div class="run-meta"><span data-el="mode">ONSLAUGHT</span><span data-el="timer">0:00</span></div>
    <div class="run-cores">◈ <b data-el="run-cores">0</b> CORES</div>
  </div>
  <div class="combo-block" data-el="combo-block">
    <div class="combo-value" data-el="combo">×1.00</div>
    <div class="combo-label" data-el="combo-label">2 KILL STREAK</div>
    <div class="combo-track"><div class="combo-fill" data-el="combo-fill"></div></div>
  </div>
</div>

<div class="hud-top-center">
  <div class="sector-line"><span class="sector-flag" data-el="mode-flag">ONSLAUGHT</span><span class="sector-theme" data-el="theme">THE FURNACE</span></div>
  <div class="progress-line"><span data-el="progress">SECTOR 01 · WAVE 1/3</span><span class="hostiles" data-el="hostiles">9 HOSTILES</span></div>
  <div class="boss-panel" data-el="boss-panel">
    <div class="boss-head"><span class="boss-title" data-el="boss-title">THE HOLLOW KING</span><span class="boss-sub" data-el="boss-sub">BOSS</span></div>
    <div class="boss-track"><div class="boss-fill" data-el="boss-fill"></div><div class="boss-phase"></div></div>
    <div class="boss-meta"><span data-el="boss-hp">100%</span><span data-el="boss-phase">PHASE I</span></div>
  </div>
</div>

<div class="hud-top-right">
  <div class="radar-wrap">
    <canvas class="radar" data-el="radar" width="320" height="320" aria-hidden="true"></canvas>
    <span class="radar-n">N</span>
    <span class="radar-label">HIVE SCAN</span>
  </div>
  <div class="modifier-chip" data-el="modifier"></div>
  <div class="time-slow" data-el="timeslow">TIME DILATION</div>
</div>

<div class="killfeed" data-el="killfeed"></div>

<div class="hud-center">
  <div class="crosshair" data-el="crosshair">
    <div class="crosshair-line top"></div>
    <div class="crosshair-line right"></div>
    <div class="crosshair-line bottom"></div>
    <div class="crosshair-line left"></div>
    <div class="crosshair-dot"></div>
    <div class="hitmarker" data-el="hitmarker">
      <span></span><span></span><span></span><span></span>
    </div>
  </div>

  <div class="scope-overlay" data-el="scope-overlay">
    <div class="scope-mask"></div>
    <canvas class="scope-heat" data-el="scope-heat"></canvas>
    <div class="scope-reticle">
      <span class="scope-line top"></span><span class="scope-line right"></span>
      <span class="scope-line bottom"></span><span class="scope-line left"></span>
      <span class="scope-ring"></span><span class="scope-dot"></span>
      <span class="scope-bracket top-left"></span><span class="scope-bracket top-right"></span>
      <span class="scope-bracket bottom-left"></span><span class="scope-bracket bottom-right"></span>
    </div>
    <div class="scope-readout">
      <span data-el="scope-label">HOLO SIGHT</span>
      <b data-el="scope-zoom">1.2×</b>
      <em data-el="scope-hint">RMB</em>
    </div>
  </div>
  <div class="charge-meter" data-el="charge">
    <div class="charge-label">CHARGE</div>
    <div class="charge-track"><div class="charge-fill" data-el="charge-fill"></div></div>
  </div>
</div>

<div class="relic-prompt" data-el="relic-prompt" style="--relic-progress:0">
  <div class="relic-prompt-ring"><span data-el="relic-glyph">◈</span><i data-el="relic-fill"></i></div>
  <div class="relic-prompt-copy">
    <b>HOLD <em>E</em> <span data-el="relic-rarity">LEGENDARY</span></b>
    <strong data-el="relic-name">SEALED RELIC</strong>
    <small data-el="relic-detail">A rare signal waits in the dark.</small>
  </div>
</div>

<div class="hud-bottom-left">
  <div class="vitals">
    <div class="vital-row">
      <div class="vital-label"><span>SHIELD</span><span data-el="shield-text">50</span></div>
      <div class="vital-track shield-track"><div class="vital-fill shield-fill" data-el="shield-fill"></div></div>
    </div>
    <div class="vital-row">
      <div class="vital-label"><span>INTEGRITY</span><span data-el="hp-text">100</span></div>
      <div class="vital-track hp-track"><div class="vital-fill hp-fill" data-el="hp-fill"></div></div>
    </div>
  </div>
  <div class="abilities">
    <div class="ability" data-el="dash">
      <div class="ability-key">SHIFT</div>
      <div class="ability-name">PHASE DASH</div>
      <div class="ability-track"><div class="ability-fill" data-el="dash-fill"></div></div>
    </div>
    <div class="ability" data-el="grenade">
      <div class="ability-key">G</div>
      <div class="ability-name">FRAG</div>
      <div class="ability-track"><div class="ability-fill grenade" data-el="grenade-fill"></div></div>
    </div>
    <div class="augment-count"><span data-el="augment-count">0</span><span>AUGMENTS</span></div>
  </div>
</div>

<div class="hud-bottom-right">
  <div class="relic-buffs" data-el="relic-buffs"></div>
  <div class="weapon-panel">
    <div class="weapon-head">
      <span class="weapon-class" data-el="weapon-class">SIDEARM</span>
      <span class="weapon-rarity" data-el="weapon-rarity">COMMON</span>
    </div>
    <div class="weapon-name" data-el="weapon-name">M7 SIDEARM</div>
    <div class="weapon-finish" data-el="weapon-finish"><i></i><b>FACTORY FINISH</b></div>
    <div class="ammo-row">
      <div class="ammo-mag"><span data-el="ammo">14</span><span class="ammo-sep">/</span><span class="ammo-size" data-el="mag-size">14</span></div>
      <div class="ammo-reserve"><span data-el="reserve">210</span><span class="reserve-label">RESERVE</span></div>
    </div>
    <div class="reload-track" data-el="reload-wrap">
      <div class="reload-fill" data-el="reload-fill"></div>
      <span class="reload-text" data-el="reload-text">RELOADING</span>
    </div>
    <div class="alt-line"><span data-el="alt-name">ALT · OVERCHARGE</span><span data-el="alt-status">READY</span></div>
    <div class="weapon-slots" data-el="weapon-slots"></div>
  </div>
  <div class="hint-line"><span>Q / E</span> CYCLE <span>WHEEL</span> SELECT <span>R</span> RELOAD <span>F</span> ALT <span>1–9</span> QUICK</div>
</div>

<div class="lock-hint" data-el="lock-hint">
  <b>CLICK TO CAPTURE MOUSE</b>
  <span>WASD MOVE · LMB FIRE · ESC PAUSE</span>
</div>

<div class="banner" data-el="banner">
  <div class="banner-kicker" data-el="banner-kicker">SIGNAL</div>
  <div class="banner-title" data-el="banner-title">WAVE 01</div>
  <div class="banner-sub" data-el="banner-sub">THE HIVE IS AWAKE</div>
</div>

<div class="toasts" data-el="toasts"></div>
<div class="damage-layer" data-el="damage-layer"></div>
<div class="hurt-vignette" data-el="vignette"></div>
<div class="strike-flash" data-el="strike-flash"></div>
<div class="hurt-flash" data-el="flash"></div>
<div class="low-health-ring" data-el="low-health"></div>
`,Kf=class{root;els;radar;radarContext;killfeed;toasts;damageLayer;bannerEl;hitmarkerEl;crosshairEl;scopeHeat;scopeHeatContext;vignetteEl;flashEl;strikeFlashEl;damageEntries=[];banners=[];bannerTimer=0;bannerActive=!1;radarTimer=0;killTimers=[];lastWeaponSignature=``;lastRelicSignature=``;lowHealthShown=!1;hitTimer=0;constructor(e){this.root=document.createElement(`div`),this.root.className=`hud`,this.root.innerHTML=Gf,e.appendChild(this.root);let t=e=>{let t=this.root.querySelector(`[data-el="${e}"]`);if(!t)throw Error(`Missing HUD element ${e}`);return t},n={};for(let e of this.root.querySelectorAll(`[data-el]`)){let t=e.dataset.el;t&&(n[t]=e)}this.els=n,this.radar=t(`radar`),this.radarContext=this.radar.getContext(`2d`),this.killfeed=t(`killfeed`),this.toasts=t(`toasts`),this.damageLayer=t(`damage-layer`),this.bannerEl=t(`banner`),this.hitmarkerEl=t(`hitmarker`),this.crosshairEl=t(`crosshair`),this.scopeHeat=t(`scope-heat`),this.scopeHeatContext=this.scopeHeat.getContext(`2d`),this.vignetteEl=t(`vignette`),this.flashEl=t(`flash`),this.strikeFlashEl=t(`strike-flash`),this.root.setAttribute(`aria-hidden`,`true`),this.hide()}show(){this.root.classList.add(`visible`),this.root.setAttribute(`aria-hidden`,`false`)}hide(){this.root.classList.remove(`visible`),this.root.setAttribute(`aria-hidden`,`true`)}reset(){this.killfeed.innerHTML=``,this.toasts.innerHTML=``,this.damageLayer.innerHTML=``,this.damageEntries=[],this.banners=[],this.bannerActive=!1,this.bannerEl.classList.remove(`show`),this.lastWeaponSignature=``,this.lastRelicSignature=``,this.els[`weapon-slots`].innerHTML=``,this.els[`relic-buffs`].innerHTML=``,this.els[`relic-prompt`].classList.remove(`visible`),this.root.classList.remove(`aiming`),this.els[`scope-overlay`].className=`scope-overlay`,this.scopeHeat.style.display=`none`;for(let e of this.killTimers)window.clearTimeout(e);this.killTimers=[],this.root.style.setProperty(`--hurt`,`0`)}banner(e,t,n=`wave`){this.banners.push({title:e,subtitle:t,kind:n}),this.banners.length>3&&this.banners.shift(),this.bannerActive||this.advanceBanner()}advanceBanner(){let e=this.banners.shift();e?(this.bannerActive=!0,this.bannerTimer=e.kind===`boss`?3.2:2.5,this.bannerEl.className=`banner show kind-${e.kind}`,this.els[`banner-kicker`].textContent=e.kind===`boss`?`THREAT OMEGA`:e.kind===`sector`?`SECTOR SHIFT`:`INCOMING`,this.els[`banner-title`].textContent=e.title,this.els[`banner-sub`].textContent=e.subtitle):(this.bannerActive=!1,this.bannerEl.classList.remove(`show`))}toast(e,t=`info`){let n=document.createElement(`div`);for(n.className=`toast toast-${t}`,n.textContent=e,this.toasts.appendChild(n);this.toasts.children.length>4;)this.toasts.firstElementChild?.remove();window.setTimeout(()=>{n.classList.add(`out`),window.setTimeout(()=>n.remove(),260)},2800)}killFeed(e,t){let n=document.createElement(`div`);for(n.className=`kill-item`,n.style.setProperty(`--kc`,t),n.innerHTML=`<span class="kill-mark">✦</span><span>${e}</span>`,this.killfeed.appendChild(n);this.killfeed.children.length>6;)this.killfeed.firstElementChild?.remove();let r=window.setTimeout(()=>{n.classList.add(`out`),window.setTimeout(()=>n.remove(),240)},3800);this.killTimers.push(r)}damageNumber(e,t,n){let r=document.createElement(`span`);r.className=`damage-number dmg-${n}`,r.textContent=t,this.damageLayer.appendChild(r),this.damageEntries.push({element:r,position:e.clone(),age:0,life:n===`headshot`||n===`crit`?.95:.7,drift:Math.random()*16-8}),this.damageEntries.length>36&&this.damageEntries.shift()?.element.remove()}hitmarker(e,t){this.hitmarkerEl.className=`hitmarker show${e?` kill`:``}${t?` head`:``}`,window.clearTimeout(this.hitTimer),this.hitTimer=window.setTimeout(()=>{this.hitmarkerEl.className=`hitmarker`},e?180:90)}damageFlash(e){this.flashEl.style.opacity=String(t(.12+e/160,.1,.55)),this.flashEl.classList.remove(`flash-hit`),this.flashEl.offsetWidth,this.flashEl.classList.add(`flash-hit`)}strikeFlash(){this.strikeFlashEl.classList.remove(`strike`),this.strikeFlashEl.offsetWidth,this.strikeFlashEl.classList.add(`strike`)}setCrosshairColor(e){this.root.style.setProperty(`--xhair`,e)}update(e,n,r){if(!this.root.classList.contains(`visible`))return;let i=e.player,a=i.current,o=a?.def,l=M[e.mode];this.els.score.textContent=s(e.score),this.els[`run-cores`].textContent=s(e.runCores),this.els.mode.textContent=l.name,this.els.timer.textContent=c(e.runTime),this.els[`mode-flag`].textContent=l.name,this.els.theme.textContent=e.themeName,this.els.progress.textContent=n.progressLabel,this.els.hostiles.textContent=`${n.remaining} HOSTILE${n.remaining===1?``:`S`}`;let u=e.combo>1;this.els[`combo-block`].classList.toggle(`visible`,u),u&&(this.els.combo.textContent=`×${e.comboMultiplier.toFixed(2)}`,this.els[`combo-label`].textContent=`${e.combo} KILL STREAK`,this.els[`combo-fill`].style.width=`${t(e.comboTimer/4.2*100,0,100)}%`);let d=e.activeBoss;if(this.els[`boss-panel`].classList.toggle(`visible`,!!d),d){let e=Math.max(1,d.maxHp+d.maxOvershield),n=t((d.hp+d.overshield)/e,0,1);this.els[`boss-title`].textContent=d.name,this.els[`boss-sub`].textContent=d.boss?.title??`BOSS`,this.els[`boss-fill`].style.width=`${n*100}%`,this.els[`boss-hp`].textContent=`${Math.ceil(n*100)}%`,this.els[`boss-phase`].textContent=n<=.5?`PHASE II · ENRAGED`:`PHASE I`,this.els[`boss-panel`].classList.toggle(`enraged`,n<=.5)}let f=n.modifier;this.els.modifier.textContent=f?`MUTATION — ${f.name}`:``,this.els.modifier.classList.toggle(`visible`,!!f),f&&this.els.modifier.style.setProperty(`--mc`,f.color),this.els.timeslow.classList.toggle(`visible`,e.timeSlowActive),this.els[`lock-hint`].classList.toggle(`visible`,e.runActive&&!e.paused&&!e.input.locked&&e.player.alive);let p=o?.scope??null,m=!!(p&&i.aiming&&!e.paused&&e.runActive&&i.alive);if(this.root.classList.toggle(`aiming`,m),this.els[`scope-overlay`].className=`scope-overlay${m?` visible`:``}${m&&p?` scope-${p}`:``}`,this.els[`scope-heat`].style.display=m&&p&&mf[p].thermal?`block`:`none`,m&&p){let t=mf[p];this.els[`scope-label`].textContent=t.label,this.els[`scope-zoom`].textContent=`${(1/(1-t.zoom)).toFixed(1)}×`,this.els[`scope-hint`].textContent=o?.alt?`RMB · F ALT`:`RMB`,t.thermal&&this.drawHeatScope(e)}else this.scopeHeatContext&&this.scopeHeatContext.clearRect(0,0,this.scopeHeat.width,this.scopeHeat.height);this.els[`hp-text`].textContent=String(Math.ceil(i.hp)),this.els[`shield-text`].textContent=String(Math.ceil(i.shield)),this.els[`hp-fill`].style.width=`${t(i.hp/i.maxHp*100,0,100)}%`,this.els[`shield-fill`].style.width=`${t(i.shield/Math.max(1,i.maxShield)*100,0,100)}%`,this.els[`hp-fill`].classList.toggle(`critical`,i.hp/i.maxHp<.3);let h=2.3*(i.mods?.dashCooldown??1);this.els[`dash-fill`].style.width=`${(1-t(i.dashCooldown/Math.max(.1,h),0,1))*100}%`,this.els[`grenade-fill`].style.width=`${(1-t(i.grenadeCooldown/7,0,1))*100}%`;let g=i.hp/i.maxHp<.35;this.root.style.setProperty(`--hurt`,g?`0.55`:String(t(1-i.hp/i.maxHp,0,1)*.22)),this.els[`low-health`].classList.toggle(`visible`,g),this.lowHealthShown=g,this.lowHealthShown,this.els[`augment-count`].textContent=String(Object.values(i.perks??{}).reduce((e,t)=>e+t,0));let _=e.relicPrompt,v=this.els[`relic-prompt`];v.classList.toggle(`visible`,!!_),_&&(v.style.setProperty(`--relic-progress`,String(_.progress*100)),v.style.setProperty(`--relic-color`,_.color),this.els[`relic-rarity`].textContent=_.rarity,this.els[`relic-glyph`].textContent=_.glyph,this.els[`relic-name`].textContent=_.name,this.els[`relic-detail`].textContent=_.detail,this.els[`relic-fill`].style.height=`${_.progress*100}%`);let y=e.activeRelicLabels.map(e=>e.name).join(`|`);if(y!==this.lastRelicSignature&&(this.lastRelicSignature=y,this.els[`relic-buffs`].innerHTML=e.activeRelicLabels.map(e=>`<span style="--c:${e.color}" title="${e.name}"><b>${e.glyph}</b>${e.name.replace(` CORE`,``).replace(` VEIN`,``)}</span>`).join(``)),o&&a){let n=i.magazineSize(o);this.els[`weapon-name`].textContent=o.name.toUpperCase();let r=i.skin,s=this.els[`weapon-finish`];s.classList.toggle(`visible`,!!r),r&&(s.style.setProperty(`--finish`,`#${r.accent.toString(16).padStart(6,`0`)}`),s.querySelector(`b`).textContent=`FINISH · ${r.name.toUpperCase()}`,s.title=`${r.rarity} ${r.finish} finish equipped`),this.els[`weapon-class`].textContent=o.className.toUpperCase(),this.els[`weapon-rarity`].textContent=o.rarity.toUpperCase(),this.els[`weapon-rarity`].style.color=qf(o.rarity),this.els.ammo.textContent=String(a.ammo),this.els[`mag-size`].textContent=String(n),this.els.reserve.textContent=a.reserve===999?`∞`:String(a.reserve),this.els.ammo.classList.toggle(`low`,a.ammo/n<.25),this.els.ammo.classList.toggle(`long`,n>=1e3);let c=a.reloadTimer>0;this.els[`reload-wrap`].classList.toggle(`active`,c),c&&a.reloadDuration>0?this.els[`reload-fill`].style.width=`${(1-a.reloadTimer/a.reloadDuration)*100}%`:this.els[`reload-fill`].style.width=`0%`;let l=o.alt,u=o.scope?mf[o.scope]:null;this.els[`alt-name`].textContent=l?`ALT · ${l.name.toUpperCase()}`:u?`RMB · ${u.label}`:`ALT · NONE`;let d=l?1-t(a.altCooldown/l.cooldown,0,1):0;this.els[`alt-status`].textContent=l?a.altCooldown>0?`${d.toFixed(2)}`:`READY`:u?`SCOPE`:`—`,this.els[`alt-status`].classList.toggle(`ready`,!!(l||u)&&a.altCooldown<=0);let f=this.els.charge;if(o.charge){f.classList.add(`visible`);let e=a.charging?a.charge:0;this.els[`charge-fill`].style.width=`${e*100}%`,this.els[`charge-fill`].classList.toggle(`full`,e>=.99)}else f.classList.remove(`visible`);let p=o.spread+(Math.hypot(i.vel.x,i.vel.z)>4?3:0)+(a.reloadTimer>0?8:0);this.crosshairEl.style.setProperty(`--gap`,`${5+p*1.5}px`),this.crosshairEl.style.setProperty(`--xhair`,e.player.settings.crosshair);let m=Math.max(0,Math.min(i.index-4,i.weapons.length-9)),h=`${m}:${i.weapons.map(e=>e.def.id).join(`,`)}`;if(h!==this.lastWeaponSignature){this.lastWeaponSignature=h;let e=i.weapons.slice(m,m+9).map((e,t)=>{let n=m+t,r=n+1,a=n===i.index?` active`:``,o=e.def.name.split(` `)[0]?.slice(0,6)??e.def.name;return`<span class="slot${a}" title="${e.def.name}"><b>${r<=9?r:`·`}</b>${o}</span>`}).join(``);this.els[`weapon-slots`].innerHTML=e}else{let e=this.els[`weapon-slots`].children;for(let t=0;t<e.length;t+=1)e[t]?.classList.toggle(`active`,m+t===i.index)}}this.updateDamage(e,r),this.radarTimer-=r,this.radarTimer<=0&&(this.radarTimer=.08,this.drawRadar(e)),this.bannerActive&&(this.bannerTimer-=r,this.bannerTimer<=0&&(this.bannerActive=!1,this.bannerEl.classList.remove(`show`),window.setTimeout(()=>{this.bannerActive||this.advanceBanner()},120)))}updateDamage(e,t){let n=this.root.getBoundingClientRect(),r=e.player.camera;for(let e=this.damageEntries.length-1;e>=0;--e){let i=this.damageEntries[e];if(!i)continue;if(i.age+=t,i.age>=i.life){i.element.remove(),this.damageEntries.splice(e,1);continue}let a=i.position.clone().project(r);if(a.z<-1||a.z>1){i.element.style.opacity=`0`;continue}let o=(a.x*.5+.5)*n.width,s=(-a.y*.5+.5)*n.height,c=i.age/i.life;i.element.style.transform=`translate(-50%, -50%) translate(${o+i.drift*c}px, ${s-c*46}px) scale(${1+(1-c)*.15})`,i.element.style.opacity=String(1-c*c)}}drawRadar(e){let t=this.radarContext;if(!t)return;let n=this.radar.width,r=n/2,i=Math.max(28,e.arena.radius+2),a=n*.44/i;t.clearRect(0,0,n,n),t.save(),t.translate(r,r),t.beginPath(),t.arc(0,0,n*.46,0,Math.PI*2),t.fillStyle=`rgba(4,7,11,0.82)`,t.fill(),t.strokeStyle=`rgba(127,245,255,0.35)`,t.lineWidth=2,t.stroke(),t.strokeStyle=`rgba(127,245,255,0.13)`,t.lineWidth=1;for(let e of[.34,.67,.95])t.beginPath(),t.arc(0,0,i*e*a,0,Math.PI*2),t.stroke();t.beginPath(),t.moveTo(-r,0),t.lineTo(r,0),t.moveTo(0,-r),t.lineTo(0,r),t.stroke();for(let n of e.arena.obstacles){let e=n.halfW*2*a,r=n.halfD*2*a;t.fillStyle=`rgba(130,150,170,0.22)`,t.fillRect(n.x*a-e/2,n.z*a-r/2,e,r)}for(let n of e.pickups)t.fillStyle={health:`#6ee7a8`,ammo:`#ffd15c`,cores:`#7ff5ff`,weapon:`#b28dff`,relic:`#ffd15c`}[n.kind]??`#ffffff`,t.fillRect(n.group.position.x*a-2.5,n.group.position.z*a-2.5,5,5);for(let n of e.enemies){if(n.dead)continue;t.fillStyle=n.species.element.css,t.beginPath();let e=n.isBoss?7:n.elite>0?4:2.6;t.arc(n.pos.x*a,n.pos.z*a,e,0,Math.PI*2),t.fill(),(n.elite>0||n.isBoss)&&(t.strokeStyle=n.isBoss?`#ff4d6d`:`#ffb347`,t.lineWidth=2,t.stroke())}let o=e.player,s=o.yaw;t.save(),t.translate(o.pos.x*a,o.pos.z*a),t.rotate(-s),t.fillStyle=`#7ff5ff`,t.beginPath(),t.moveTo(0,-8),t.lineTo(5.5,6),t.lineTo(0,3),t.lineTo(-5.5,6),t.closePath(),t.fill(),t.fillStyle=`rgba(127,245,255,0.12)`,t.beginPath(),t.moveTo(0,0),t.arc(0,0,i*.95*a,-Math.PI/2-.55,-Math.PI/2+.55),t.closePath(),t.fill(),t.restore(),t.restore(),t.fillStyle=`rgba(127,245,255,0.6)`,t.font=`bold 11px ui-monospace, monospace`,t.textAlign=`center`,t.fillText(`N`,r,16)}drawHeatScope(e){let t=this.scopeHeatContext;if(!t)return;let n=window.innerWidth,r=window.innerHeight;(this.scopeHeat.width!==n||this.scopeHeat.height!==r)&&(this.scopeHeat.width=n,this.scopeHeat.height=r),t.clearRect(0,0,n,r);let i=e.player.camera,a=n/2,o=r/2,s=Math.min(n,r)*.3;for(let c of e.enemies){if(c.dead)continue;let l=c.pos.clone().setY(c.pos.y+c.height*.52);if(l.clone().applyMatrix4(i.matrixWorldInverse).z>-.2)continue;let u=l.project(i);if(u.z<-1||u.z>1)continue;let d=(u.x*.5+.5)*n,f=(-u.y*.5+.5)*r;if(Math.hypot(d-a,f-o)>s)continue;let p=e.player.pos.distanceTo(c.pos),m=c.isBoss?`#fff0a8`:c.elite>0?`#ffb347`:`#ff6b3d`,h=c.isBoss?22:c.elite>0?16:12,g=c.isBoss?16:c.elite>0?11:8;t.save(),t.shadowColor=m,t.shadowBlur=h,t.strokeStyle=m,t.lineWidth=1.5,t.globalAlpha=.9,t.strokeRect(d-g,f-g,g*2,g*2),t.fillStyle=`rgba(255, 92, 42, 0.16)`,t.fillRect(d-g,f-g,g*2,g*2),t.globalAlpha=1,t.shadowBlur=0,t.fillStyle=m,t.font=`9px ui-monospace, monospace`,t.textAlign=`center`,t.fillText(`${Math.round(p)}M`,d,f+g+14),t.restore()}}describeBoss(e){return`${e.name} · ${e.species.element.name}`}};function qf(e){return le[e]??`#dfe8f5`}var Q=`#0b1119`,Jf={ferrite:`◆`,ember:`▲`,cryo:`❄`,volt:`ϟ`,toxic:`☣`,void:`◈`,solar:`☀`,psi:`◉`};function Yf(e){return`#${e.toString(16).padStart(6,`0`)}`}function Xf(e,t=74,n=86,r=44,i=2.2){return`<circle cx="${t}" cy="${r}" r="${i}" fill="${e}"/><circle cx="${n}" cy="${r}" r="${i}" fill="${e}"/>`}function Zf(e,t,n,r){let i=r?`<circle cx="80" cy="64" r="5" fill="${n}" opacity="0.8"/>`:``,a=r?`#f5fdff`:`#526175`;switch(e){case`grunt`:return`
        <rect x="70" y="55" width="20" height="31" rx="5" fill="${t}"/>
        <rect x="61" y="57" width="7" height="24" rx="3" fill="${Q}"/>
        <rect x="92" y="57" width="7" height="24" rx="3" fill="${Q}"/>
        <rect x="70" y="84" width="8" height="20" rx="3" fill="${Q}"/>
        <rect x="82" y="84" width="8" height="20" rx="3" fill="${Q}"/>
        <circle cx="80" cy="46" r="11" fill="${t}"/>
        <path d="M69 45h22l-3 7H72z" fill="${Q}" opacity="0.8"/>
        ${Xf(a,75,85,45,2)}
        ${i}
        <rect x="96" y="60" width="20" height="5" rx="2" fill="${Q}"/>
        <rect x="111" y="57" width="5" height="11" rx="2" fill="${n}" opacity="0.75"/>`;case`sprinter`:return`
        <path d="M73 51h15l7 24-10 13-8-13z" fill="${t}"/>
        <path d="M75 54 59 65l5 5 13-8z" fill="${Q}"/>
        <path d="M88 54 104 64l-5 5-13-8z" fill="${Q}"/>
        <path d="M76 85 66 106h8l10-19zM86 85l10 21h-8L78 87z" fill="${Q}"/>
        <path d="M75 51 80 39l8 5-6 10z" fill="${t}"/>
        ${Xf(a,78,86,46,1.8)}
        <path d="M82 37l9-6" stroke="${n}" stroke-width="2" opacity="0.8"/>`;case`swarmling`:return`
        <ellipse cx="80" cy="76" rx="20" ry="22" fill="${t}"/>
        <path d="M64 66 52 57M64 74l-16-3M66 83l-14 8M96 66l12-9M96 75l16-3M94 84l14 8" stroke="${Q}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="80" cy="60" r="10" fill="${t}"/>
        ${Xf(a,76,84,61,2.6)}
        ${i}`;case`spitter`:return`
        <ellipse cx="80" cy="76" rx="28" ry="24" fill="${t}"/>
        <ellipse cx="80" cy="80" rx="17" ry="13" fill="${Q}" opacity="0.55"/>
        <circle cx="80" cy="51" r="9" fill="${t}"/>
        ${Xf(a,77,83,50,1.8)}
        <path d="M59 92 49 106M101 92l10 14M67 98l-3 10M93 98l3 10" stroke="${Q}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="80" cy="78" r="6" fill="${n}" opacity="0.55"/>`;case`splitter`:return`
        <ellipse cx="68" cy="75" rx="22" ry="26" fill="${t}"/>
        <ellipse cx="92" cy="75" rx="22" ry="26" fill="${t}" opacity="0.82"/>
        <path d="M80 51v48" stroke="${Q}" stroke-width="3" opacity="0.65"/>
        <circle cx="68" cy="54" r="8" fill="${t}"/>
        <circle cx="92" cy="54" r="8" fill="${t}"/>
        ${Xf(a,65,71,53,1.7)}
        ${Xf(a,89,95,53,1.7)}
        <path d="M55 96 47 107M105 96l8 11M62 98l-3 9M98 98l3 9" stroke="${Q}" stroke-width="4"/>`;case`brute`:return`
        <path d="M58 58q22-17 44 0l7 29-14 8H65l-14-8z" fill="${t}"/>
        <rect x="67" y="87" width="11" height="18" rx="4" fill="${Q}"/>
        <rect x="83" y="87" width="11" height="18" rx="4" fill="${Q}"/>
        <path d="M62 62 46 74l8 6 13-8M98 62l16 12-8 6-13-8" fill="${Q}"/>
        <circle cx="80" cy="47" r="10" fill="${t}"/>
        <path d="M68 48h24l-3 6H72z" fill="${Q}"/>
        ${Xf(a,76,84,46,1.9)}
        <path d="M60 66h40" stroke="${n}" stroke-width="1.5" opacity="0.5"/>
        <rect x="94" y="70" width="22" height="7" rx="2" fill="${Q}"/>`;case`drone`:return`
        <ellipse cx="80" cy="68" rx="15" ry="20" fill="${t}"/>
        <ellipse cx="57" cy="63" rx="14" ry="5" fill="${n}" opacity="0.25" transform="rotate(-18 57 63)"/>
        <ellipse cx="103" cy="63" rx="14" ry="5" fill="${n}" opacity="0.25" transform="rotate(18 103 63)"/>
        <circle cx="80" cy="51" r="8" fill="${t}"/>
        ${Xf(a,77,83,50,1.8)}
        <path d="M72 86 61 99M88 86l11 13" stroke="${Q}" stroke-width="3"/>
        <circle cx="80" cy="66" r="5" fill="${n}" opacity="0.8"/>`;case`bomber`:return`
        <circle cx="80" cy="72" r="28" fill="${t}"/>
        <path d="M67 48q13-12 26 0" fill="none" stroke="${Q}" stroke-width="5"/>
        <path d="M80 45V29" stroke="${Q}" stroke-width="4"/>
        <circle cx="80" cy="27" r="4" fill="${n}"/>
        <circle cx="80" cy="72" r="13" fill="${Q}" opacity="0.5"/>
        ${Xf(a,72,88,66,2.4)}
        <path d="M58 90 52 104M102 90l6 14" stroke="${Q}" stroke-width="5"/>`;case`charger`:return`
        <path d="M58 69h44l-5 22H63z" fill="${t}"/>
        <path d="M57 62h46l-8-14H66z" fill="${t}"/>
        <path d="M61 48 74 62M99 48 86 62" stroke="${Q}" stroke-width="7" stroke-linecap="round"/>
        <path d="M65 64 59 77M95 64l6 13" stroke="${n}" stroke-width="3"/>
        <path d="M65 91 57 107M77 91l-3 16M83 91l3 16M95 91l8 16" stroke="${Q}" stroke-width="5"/>
        ${Xf(a,72,88,62,2.1)}`;case`sniper`:return`
        <rect x="73" y="49" width="14" height="38" rx="4" fill="${t}"/>
        <path d="M72 87 64 107h8l9-17zM88 87l8 20h-8L79 90z" fill="${Q}"/>
        <circle cx="80" cy="43" r="9" fill="${t}"/>
        <rect x="73" y="42" width="14" height="5" rx="1" fill="${n}" opacity="0.8"/>
        ${Xf(a,77,84,43,1.6)}
        <rect x="96" y="58" width="42" height="4" rx="2" fill="${Q}" transform="rotate(-12 96 58)"/>
        <circle cx="136" cy="49" r="3" fill="${n}"/>
        <path d="M69 59 58 70M91 59l11 11" stroke="${Q}" stroke-width="3"/>`;case`shielder`:return`
        <rect x="67" y="55" width="26" height="35" rx="6" fill="${t}"/>
        <path d="M94 53q14 3 17 18l-7 24-10-7z" fill="${Q}"/>
        <path d="M99 61q7 5 8 13l-3 9" fill="none" stroke="${n}" stroke-width="2" opacity="0.7"/>
        <circle cx="80" cy="47" r="10" fill="${t}"/>
        ${Xf(a,76,84,46,1.8)}
        <path d="M67 87 61 106M92 87l7 19M70 91h20" stroke="${Q}" stroke-width="4"/>
        <rect x="56" y="67" width="6" height="21" rx="2" fill="${Q}"/>`;case`wraith`:return`
        <path d="M80 38q24 8 26 39l-5 27-14-11-7 8-7-8-14 11-5-27q2-31 26-39z" fill="${t}" opacity="0.85"/>
        <path d="M67 49q13-9 26 0l-4 20-9 7-9-7z" fill="${Q}" opacity="0.62"/>
        <circle cx="80" cy="53" r="4" fill="${n}"/>
        <circle cx="80" cy="53" r="1.6" fill="#fff"/>
        <path d="M57 67 46 84M103 67l11 17" stroke="${t}" stroke-width="5" opacity="0.5"/>`;case`summoner`:return`
        <circle cx="80" cy="58" r="22" fill="${t}"/>
        <circle cx="80" cy="58" r="11" fill="${Q}" opacity="0.55"/>
        <circle cx="80" cy="58" r="5" fill="${n}"/>
        <path d="M64 74 54 94l10 5 10-18M96 74l10 20-10 5-10-18M72 78l-4 25M88 78l4 25" stroke="${t}" stroke-width="5" stroke-linecap="round"/>
        ${Xf(a,73,87,54,2)}
        <circle cx="80" cy="33" r="3" fill="${n}" opacity="0.7"/>`;case`turret`:return`
        <path d="M62 87h36l8 17H54z" fill="${Q}"/>
        <rect x="67" y="62" width="26" height="27" rx="5" fill="${t}"/>
        <circle cx="80" cy="60" r="12" fill="${t}"/>
        <path d="M88 58h37v7H88z" fill="${Q}"/>
        <path d="M95 55h25v13H95z" fill="${t}" opacity="0.45"/>
        <circle cx="80" cy="60" r="4" fill="${n}"/>
        ${Xf(a,75,85,59,1.7)}
        <path d="M62 96h36" stroke="${n}" stroke-width="2" opacity="0.5"/>`;case`herald`:return`
        <path d="M67 51h26l9 41-13 12H71L58 92z" fill="${t}"/>
        <path d="M68 53q12-12 24 0l-4 14H72z" fill="${Q}" opacity="0.6"/>
        <circle cx="80" cy="44" r="9" fill="${t}"/>
        ${Xf(a,77,83,43,1.7)}
        <ellipse cx="80" cy="26" rx="21" ry="5" fill="none" stroke="${n}" stroke-width="2" opacity="0.8"/>
        <path d="M68 62 56 75M92 62l12 13" stroke="${Q}" stroke-width="4"/>
        <path d="M66 94 60 108M94 94l6 14" stroke="${Q}" stroke-width="4"/>`;case`mimic`:return`
        <rect x="52" y="54" width="56" height="48" rx="4" fill="${t}"/>
        <rect x="48" y="50" width="64" height="10" rx="2" fill="${Q}"/>
        <path d="M58 71h44l-5 12H63z" fill="${Q}"/>
        <path d="M62 76h4l-2 5zM72 76h4l-2 5zM86 76h4l-2 5zM96 76h4l-2 5z" fill="#f5fdff"/>
        ${Xf(a,72,88,64,3)}
        <path d="M56 95h48" stroke="${n}" stroke-width="2" opacity="0.5"/>`;default:return`<circle cx="80" cy="72" r="28" fill="${t}"/>${Xf(a)}`}}function Qf(e,t){switch(e){case`royal-slam`:return`<path d="M58 35h8l5 10 9-14 9 14 5-10h8l-4 19H62z" fill="${t}" opacity="0.9"/>`;case`fire-nova`:return`<path d="M60 48 48 25l15 10 5-15 7 17 8-17 5 15 15-10-12 23z" fill="${t}" opacity="0.75"/>`;case`frost-siege`:return`<path d="M63 50 55 26l11 10 3-19 7 17 6-20 5 20 9-12-4 24z" fill="${t}" opacity="0.7"/>`;case`storm-blink`:return`<path d="M54 48 64 25l4 19 8-25 1 21 12-16-5 26" fill="none" stroke="${t}" stroke-width="3"/>`;case`brood-flood`:return`<circle cx="58" cy="72" r="11" fill="${t}" opacity="0.25"/><circle cx="102" cy="79" r="8" fill="${t}" opacity="0.2"/><circle cx="68" cy="95" r="6" fill="${t}" opacity="0.2"/>`;case`void-collapse`:return`<ellipse cx="80" cy="65" rx="35" ry="12" fill="none" stroke="${t}" stroke-width="3" transform="rotate(-18 80 65)"/>`;case`solar-lance`:return`<ellipse cx="80" cy="26" rx="27" ry="6" fill="none" stroke="${t}" stroke-width="3"/><path d="M80 32v-13M73 24l7-7 7 7" stroke="${t}" stroke-width="2"/>`;case`psi-mirror`:return`<circle cx="80" cy="44" r="5" fill="${t}"/><circle cx="55" cy="62" r="3" fill="${t}" opacity="0.6"/><circle cx="105" cy="62" r="3" fill="${t}" opacity="0.6"/>`;case`twin-arsenal`:return`<path d="M48 60 36 82l9 7 14-17zM112 60l12 22-9 7-14-17z" fill="${Q}" stroke="${t}" stroke-width="2"/>`;case`ashen-salvo`:return`<path d="M58 44h44l-7 8H65z" fill="${t}" opacity="0.6"/><path d="M64 36h8l3 8M88 36h8l-3 8" stroke="${t}" stroke-width="3"/>`;case`singularity`:return`<ellipse cx="80" cy="66" rx="38" ry="10" fill="none" stroke="${t}" stroke-width="3"/><ellipse cx="80" cy="66" rx="10" ry="34" fill="none" stroke="${t}" stroke-width="2" opacity="0.7"/>`;case`final-shape`:return`<path d="M54 40h8l4 9 7-16 7 16 7-16 7 16 4-9h8l-7 17H61z" fill="${t}"/><circle cx="80" cy="48" r="4" fill="#fff"/>`}}var $f={"royal-slam":`brute`,"fire-nova":`brute`,"frost-siege":`shielder`,"storm-blink":`wraith`,"brood-flood":`summoner`,"void-collapse":`wraith`,"solar-lance":`turret`,"psi-mirror":`herald`,"twin-arsenal":`brute`,"ashen-salvo":`spitter`,singularity:`summoner`,"final-shape":`splitter`};function ep(e,t,n,r){return`${Zf($f[e],t,n,r)}${Qf(e,n)}${r?`<circle cx="80" cy="47" r="6" fill="${n}" opacity="0.28"/>`:``}`}function tp(e,t,n,r,i,a){let o=Yf(r),s=i?n:`#3b4856`,c=a?ep(a,s,o,i):Zf(e,s,o,i),l=a?`BOSS`:e.slice(0,3).toUpperCase();return`
    <svg class="beast-svg" viewBox="0 0 160 120" role="img" aria-hidden="true">
      <rect x="0" y="0" width="160" height="120" fill="#080d14"/>
      <path d="M0 100h160M0 20h160M20 0v120M140 0v120" stroke="${i?o:`#33404d`}" stroke-width="0.4" opacity="0.16"/>
      <ellipse cx="80" cy="108" rx="44" ry="7" fill="#000" opacity="0.5"/>
      <ellipse cx="80" cy="80" rx="48" ry="24" fill="${i?n:`#22303c`}" opacity="0.08"/>
      ${c}
      ${i?``:`<rect x="0" y="0" width="160" height="120" fill="#05090f" opacity="0.58"/><text x="80" y="76" text-anchor="middle" font-family="monospace" font-size="30" fill="#647487">?</text>`}
      <text x="11" y="15" font-family="monospace" font-size="9" fill="${i?o:`#526175`}" opacity="0.8">${Jf[t]}</text>
      <text x="151" y="14" text-anchor="end" font-family="monospace" font-size="6" letter-spacing="2" fill="${i?o:`#526175`}">${l}</text>
    </svg>`}function np(e){return`#${e.toString(16).padStart(6,`0`)}`}function rp(e,t){let n=`var(--skin-accent)`,r=`#ffffff`,i=``;switch(e.fx){case`solar`:i=`<g class="skin-rays" fill="none" stroke="${n}" stroke-width="1.3" stroke-linecap="round">
        <path d="M64 2v9M64 41v9M40 26h-9M97 26h9M47 9l6 6M81 37l6 6M81 9l-6 6M47 37l-6 6"/>
      </g><circle class="skin-core" cx="64" cy="26" r="5" fill="${r}"/>`;break;case`void`:i=`<circle class="skin-dash" cx="64" cy="26" r="24" fill="none" stroke="${n}" stroke-width="1.5" stroke-dasharray="2 7"/><circle class="skin-dash reverse" cx="64" cy="26" r="17" fill="none" stroke="${r}" stroke-width="1" stroke-dasharray="1 5"/><circle class="skin-core" cx="64" cy="26" r="3.5" fill="${n}"/>`;break;case`blood`:i=`<path class="skin-pulse" d="M29 26h18l5-8 7 16 6-11 5 7h19" fill="none" stroke="${n}" stroke-width="2" stroke-linecap="round"/><circle class="skin-core" cx="64" cy="26" r="4" fill="${n}"/>`;break;case`aurora`:i=`<path class="skin-wave" d="M33 18c14-8 26 12 42 2s18-2 20 3" fill="none" stroke="${n}" stroke-width="2" stroke-linecap="round"/><path class="skin-wave delayed" d="M33 33c14 8 26-12 42-2s18 2 20-3" fill="none" stroke="${r}" stroke-width="1.2" stroke-linecap="round"/><circle class="skin-core" cx="64" cy="26" r="3.5" fill="${r}"/>`;break;case`gilded`:i=`<path class="skin-filigree" d="M45 16l6-6 6 6 6-6 6 6 6-6 6 6M45 36l6 6 6-6 6 6 6-6 6 6 6-6" fill="none" stroke="${n}" stroke-width="1.4"/><circle class="skin-core" cx="64" cy="26" r="4" fill="${r}"/>`;break;case`plasma`:i=`<circle class="skin-halo" cx="64" cy="26" r="16" fill="none" stroke="${n}" stroke-width="1.5" stroke-dasharray="4 5"/><circle class="skin-pulse" cx="64" cy="26" r="7" fill="${n}" opacity="0.2"/><circle class="skin-core" cx="64" cy="26" r="3.5" fill="${r}"/>`;break;case`jade`:i=`<path class="skin-scales" d="M42 16q8 10 0 20M54 13q8 13 0 26M66 13q8 13 0 26M78 16q8 10 0 20" fill="none" stroke="${n}" stroke-width="1.4"/><circle class="skin-core" cx="64" cy="26" r="3" fill="${r}"/>`;break;case`stars`:i=`<path class="skin-constellation" d="M39 13l12 12 10-8 12 14 9-8M51 25l-8 12M73 31l5 10" fill="none" stroke="${n}" stroke-width="1" stroke-dasharray="2 3"/><circle class="skin-core" cx="64" cy="26" r="2.5" fill="${r}"/>`;break;case`gold`:i=`<path class="skin-crown" d="M46 14l9-7 9 8 9-8 9 7-5 8H51z" fill="none" stroke="${n}" stroke-width="1.5"/><circle class="skin-halo" cx="64" cy="26" r="19" fill="none" stroke="${r}" stroke-width="1" stroke-dasharray="1 6"/><circle class="skin-core" cx="64" cy="26" r="4.5" fill="${r}"/>`;break;case`ice`:i=`<path class="skin-shards" d="M38 21l9-8 3 9 10-11 5 12 9-9 2 13 8-5" fill="none" stroke="${n}" stroke-width="1.5"/><circle class="skin-halo" cx="64" cy="26" r="20" fill="none" stroke="${r}" stroke-width="1" stroke-dasharray="2 8"/><circle class="skin-core" cx="64" cy="26" r="3" fill="${r}"/>`;break;case`glitch`:i=`<g class="skin-glitch-bars" fill="${n}"><rect x="36" y="15" width="22" height="2"/><rect x="70" y="21" width="20" height="2"/><rect x="44" y="30" width="30" height="2"/><rect x="34" y="35" width="14" height="2"/></g><circle class="skin-core" cx="64" cy="26" r="3.5" fill="${r}"/>`}let a=t?e.rarity===`Mythic`?7:e.rarity===`Exotic`?4:0:0,o=Array.from({length:a},(e,t)=>{let i=t/Math.max(1,a)*Math.PI*2,o=22+t%3*7,s=64+Math.cos(i)*o,c=26+Math.sin(i)*o;return`<circle class="skin-spark s${t%5}" cx="${s.toFixed(1)}" cy="${c.toFixed(1)}" r="${t%3==0?1.5:1}" fill="${t%4==0?r:n}"/>`}).join(``);return`<g class="skin-layer ${t?``:`skin-layer-static`}" aria-hidden="true">
    <path class="skin-seam" d="M25 32h78" fill="none" stroke="${r}" stroke-width="0.8" opacity="0.22"/>
    <circle class="skin-ring" cx="64" cy="26" r="23" fill="none" stroke="${n}" stroke-width="1" opacity="0.4" stroke-dasharray="1 6"/>
    ${i}${o}
  </g>`}function ip(e,t=null,n=``){let r=np(t?.base??e.color),i=np(t?.accent??e.accent),a=`rgba(255,255,255,0.22)`,o=`rgba(0,0,0,0.45)`,s=``;switch(e.model){case`pistol`:s=`<path d="M42 18h40l4 4v12H42z" fill="${r}" stroke="${a}"/>
        <path d="M82 20h16v4H82z" fill="${o}"/>
        <path d="M52 34h12l-5 14H46z" fill="${r}" stroke="${a}"/>
        <path d="M60 36h4l-2 8h-4z" fill="${i}"/>
        <path d="M40 30h12v3H40z" fill="${i}" opacity="0.8"/>
        <circle cx="96" cy="22" r="2" fill="${i}"/>`;break;case`smg`:s=`<path d="M36 17h48v16H36z" fill="${r}" stroke="${a}"/>
        <path d="M20 21h16v8H20z" fill="${o}"/>
        <path d="M84 21h20v5H84z" fill="${o}"/>
        <path d="M84 22h10v3H84z" fill="${i}"/>
        <path d="M54 33h11l2 16H55z" fill="${r}" stroke="${a}"/>
        <path d="M40 33h10l-3 13H38z" fill="${o}"/>
        <path d="M36 20h44v2H36z" fill="${i}" opacity="0.7"/>
        <rect x="72" y="12" width="12" height="3" rx="1" fill="${i}"/>`;break;case`shotgun`:s=`<path d="M26 20h64v12H26z" fill="${r}" stroke="${a}"/>
        <path d="M90 21h26v4H90z" fill="${o}"/>
        <path d="M90 28h26v4H90z" fill="${o}"/>
        <path d="M90 22h24v2H90z" fill="${i}"/>
        <path d="M10 23h18v7H10z" fill="${r}" stroke="${a}"/>
        <path d="M60 32h20v5H60z" fill="${o}"/>
        <path d="M42 34h9l-3 12H38z" fill="${o}"/>
        <circle cx="116" cy="23" r="2" fill="${i}"/>`;break;case`rifle`:s=`<path d="M24 19h62v13H24z" fill="${r}" stroke="${a}"/>
        <path d="M84 21h30v3H84z" fill="${o}"/>
        <path d="M84 27h30v3H84z" fill="${o}"/>
        <path d="M8 22h16v8H8z" fill="${r}" stroke="${a}"/>
        <path d="M48 11h18v6H48z" fill="${o}"/>
        <path d="M50 13h14v2H50z" fill="${i}"/>
        <path d="M50 31h9l2 12H51z" fill="${o}"/>
        <path d="M36 31h8l-2 11h-8z" fill="${o}"/>
        <circle cx="114" cy="22" r="2" fill="${i}"/>`;break;case`beam`:s=`<path d="M32 17h54v18H32z" fill="${r}" stroke="${a}"/>
        <path d="M86 20h12v12H86z" fill="${o}"/>
        <path d="M94 22h10v8H94z" fill="${i}" opacity="0.85"/>
        <circle cx="108" cy="26" r="3" fill="${i}"/>
        <path d="M40 14h5v5h-5zM49 14h5v5h-5zM58 14h5v5h-5z" fill="${i}"/>
        <path d="M44 33h10l-3 13H40z" fill="${o}"/>
        <path d="M32 22h52v2H32z" fill="${i}" opacity="0.55"/>`;break;case`cannon`:s=`<path d="M38 18h58v18H38z" fill="${r}" stroke="${a}"/>
        <path d="M96 14h14v26H96z" fill="${o}"/>
        <path d="M100 16h8v22H100z" fill="${i}" opacity="0.7"/>
        <path d="M42 36h11l-3 12H38z" fill="${o}"/>
        <path d="M66 14h14v4H66z" fill="${i}"/>
        <path d="M44 22h12v3H44z" fill="${i}" opacity="0.5"/>
        <circle cx="112" cy="27" r="2.4" fill="${i}"/>`;break;case`launcher`:s=`<path d="M24 19h78v15H24z" fill="${r}" stroke="${a}"/>
        <path d="M16 22h10v9H16z" fill="${o}"/>
        <path d="M100 16h8v21h-8z" fill="${o}"/>
        <path d="M102 19h4v15h-4z" fill="${i}"/>
        <path d="M46 34h11l-3 12H42z" fill="${o}"/>
        <path d="M64 14h20v4H64z" fill="${i}" opacity="0.65"/>
        <path d="M30 23h6v7h-6zM40 23h6v7h-6z" fill="${o}"/>`;break;case`blade`:s=`<circle cx="82" cy="26" r="17" fill="none" stroke="${r}" stroke-width="6"/>
        <circle cx="82" cy="26" r="17" fill="none" stroke="${i}" stroke-width="1.5" opacity="0.8"/>
        <path d="M82 9v34M65 26h34M70 14l24 24M94 14L70 38" stroke="${i}" stroke-width="2.4" opacity="0.85"/>
        <circle cx="82" cy="26" r="5" fill="${i}"/>
        <path d="M30 21h30v11H30z" fill="${r}" stroke="${a}"/>
        <path d="M24 34h10l-3 12H20z" fill="${o}"/>
        <path d="M34 23h20v2H34z" fill="${i}" opacity="0.6"/>`;break;case`lightning`:s=`<path d="M64 3L43 28h12l-8 18 27-29H62l9-14z" fill="${r}" stroke="${a}"/>
        <path d="M64 6L48 26h10l-5 12 18-20H61l7-12z" fill="${i}" opacity="0.55"/>
        <circle cx="64" cy="26" r="23" fill="none" stroke="${i}" stroke-width="1" opacity="0.55" stroke-dasharray="2 6"/>
        <circle cx="64" cy="26" r="4" fill="${i}"/>
        <path d="M44 42h40" stroke="${i}" stroke-width="2" opacity="0.7"/>`;break;case`bow`:s=`<path d="M58 6c16 8 16 32 0 40" fill="none" stroke="${r}" stroke-width="7"/>
        <path d="M58 6c16 8 16 32 0 40" fill="none" stroke="${i}" stroke-width="2" opacity="0.8"/>
        <path d="M58 6v40" stroke="${i}" stroke-width="1.2" opacity="0.9"/>
        <path d="M40 24h58" stroke="${i}" stroke-width="2.6"/>
        <path d="M94 24l10 0-6-4v8z" fill="${i}"/>
        <path d="M52 16h15v17H52z" fill="${r}" stroke="${a}"/>
        <path d="M50 21h7v8h-7z" fill="${o}"/>
        <path d="M62 20h5v10h-5z" fill="${i}" opacity="0.6"/>
        <circle cx="108" cy="24" r="3" fill="#ffffff" opacity="0.9"/>`;break;default:s=`<rect x="34" y="18" width="56" height="16" fill="${r}"/>`}let c=n.split(/\s+/).some(e=>e===`hero`||e===`large`);return`<svg class="weapon-art ${n} ${fe(t)}"${t?.fx?` style="--skin-accent:${i};--skin-base:${r}"`:``} viewBox="0 0 128 52" role="img" aria-label="${e.name} silhouette" preserveAspectRatio="xMidYMid meet"><rect width="128" height="52" fill="none"/>${s}${t?.fx?rp(t,c):``}</svg>`}function $(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]??e)}function ap(e){let t=L.filter(t=>!!e.achievements[t.id]).length,n=Math.round(t/L.length*100),r=Ae.map(t=>{let n=L.filter(e=>e.category===t),r=n.filter(t=>!!e.achievements[t.id]).length,i=n.map(t=>{let n=e.achievements[t.id],r=!!n;return`
          <article class="achievement-card ${r?`earned`:`locked`} tier-${t.tier}">
            <div class="achievement-glyph">${t.glyph}</div>
            <div class="achievement-copy">
              <div class="achievement-head">
                <h3>${$(t.name)}</h3>
                <span>${t.tier.toUpperCase()}</span>
              </div>
              <p>${$(t.desc)}</p>
              <small>${r?`EARNED ${new Date(n??0).toLocaleDateString()}`:`LOCKED`}</small>
            </div>
          </article>`}).join(``);return`
      <section class="achievement-group">
        <div class="section-rule"><span>${t}</span><span>${r} / ${n.length}</span></div>
        <div class="achievement-grid">${i}</div>
      </section>`}).join(``);return`
    <div class="screen page-screen achievements-screen" style="--accent:#ffc247">
      <header class="subpage-head">
        <button class="back-btn" data-action="back">← COMMAND</button>
        <div class="subpage-title"><p>OPERATOR / SERVICE HONORS</p><h2>ACHIEVEMENTS</h2></div>
        <div class="subpage-meta"><b>${t} / ${L.length}</b><span>EARNED</span></div>
      </header>
      <div class="page-body">
        <div class="achievement-summary">
          <div class="achievement-summary-copy">
            <span class="eyebrow">SERVICE RECORD</span>
            <h3>${n}% COMPLETE</h3>
            <p>Every protocol leaves a mark. Clear sectors, break thrones, register signatures, and fill the archive.</p>
          </div>
          <div class="achievement-progress"><b>${n}%</b><span>${L.length-t} REMAINING</span><div class="achievement-track"><i style="width:${n}%"></i></div></div>
        </div>
        ${r}
      </div>
    </div>`}function op(){return`
    <div class="screen page-screen dev-gate-screen" style="--accent:#ff6b6b">
      <header class="subpage-head">
        <button class="back-btn" data-action="back">← COMMAND</button>
        <div class="subpage-title"><p>RESTRICTED / HIVE CONTROL</p><h2>DEVELOPER ACCESS</h2></div>
        <div class="subpage-meta"><b>LOCKED</b><span>AUTHORIZATION REQUIRED</span></div>
      </header>
      <div class="page-body dev-gate-body">
        <form class="dev-gate-card" data-dev-form autocomplete="off">
          <div class="dev-gate-mark">⬡</div>
          <span class="eyebrow">SIX-DIGIT AUTHORIZATION CODE</span>
          <h3>OPERATOR CONSOLE</h3>
          <p>This panel exposes combat simulation overrides. Access is granted for this session only and is not written to the save file.</p>
          <input class="dev-code-input" data-dev-code inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="••••••" aria-label="Developer access code" />
          <button class="primary-btn" type="submit">AUTHORIZE</button>
          <p class="dev-error" data-dev-error></p>
        </form>
      </div>
    </div>`}function sp(e,t=`← COMMAND`){let n=(e,t,n,r)=>`
    <button class="cheat-toggle ${r?`active`:``}" data-action="cheat" data-id="${e}">
      <span class="cheat-state">${r?`ON`:`OFF`}</span>
      <span class="cheat-copy"><b>${$(t)}</b><small>${$(n)}</small></span>
      <span class="cheat-switch" aria-hidden="true"><i></i></span>
    </button>`,r=(e,t,n,r=!0)=>`
    <button class="cheat-action" data-action="cheat" data-id="${e}" ${r?``:`disabled`}>
      <b>${$(t)}</b><small>${$(n)}</small>
    </button>`;return`
    <div class="screen page-screen cheats-screen" style="--accent:#ff6b6b">
      <header class="subpage-head">
        <button class="back-btn" data-action="back">${$(t)}</button>
        <div class="subpage-title"><p>RESTRICTED / SESSION AUTHORIZED</p><h2>DEV CONSOLE</h2></div>
        <div class="subpage-meta"><b>ROOT</b><span>OVERRIDES ACTIVE</span></div>
      </header>
      <div class="page-body">
        <div class="cheat-warning"><span>⚠</span><p>Developer overrides affect the current browser session only. Some service actions write directly to the save file, so use a clean save if you need clean telemetry. Do not distribute access.</p></div>
        ${e.notice?`<div class="cheat-notice">${$(e.notice)}</div>`:``}
        <div class="section-rule"><span>SIMULATION FLAGS</span><span>TOGGLE</span></div>
        <div class="cheat-toggle-grid">
          ${n(`god`,`GOD MODE`,`Ignore all incoming damage.`,e.god)}
          ${n(`infinite-ammo`,`INFINITE AMMO`,`Magazines never deplete.`,e.infiniteAmmo)}
          ${n(`one-hit`,`ONE-HIT KILL`,`Every damage instance kills.`,e.oneHit)}
        </div>
        <div class="section-rule"><span>FIELD OVERRIDES</span><span>${e.inRun?`IN RUN`:`RUN ONLY`}</span></div>
        <div class="cheat-action-grid">
          ${r(`give-weapons`,`GRANT FULL ARSENAL`,`Add every weapon to the current loadout.`,e.inRun)}
          ${r(`refill-ammo`,`FULL RESUPPLY`,`Refill magazines and reserves.`,e.inRun)}
          ${r(`heal`,`RESTORE OPERATOR`,`Refill health and shields.`,e.inRun)}
          ${r(`kill-all`,`PURGE HOSTILES`,`Kill every hostile currently on the field.`,e.inRun)}
        </div>
        <div class="section-rule"><span>SERVICE OVERRIDES</span><span>PERMANENT SAVE</span></div>
        <div class="cheat-action-grid">
          ${r(`max-armory`,`MAX ARMORY`,`Set every permanent upgrade to rank 5.`)}
          ${r(`unlock-bestiary`,`COMPLETE ARCHIVE`,`Register every bestiary signature.`)}
          ${r(`add-cores`,`GRANT 10,000 CORES`,`Deposit salvage directly into the bank.`)}
        </div>
        <div class="cheat-footer">
          <span>SESSION CODE ACCEPTED</span>
          <button class="ghost-wide" data-action="dev-lock">LOCK CONSOLE</button>
        </div>
      </div>
    </div>`}var cp={bestiary:`<path d="M4 10a8 8 0 0 1 16 0c0 2.1-.9 3.5-2.2 4.7V19a2 2 0 0 1-2 2h-1.8v-2.4h-2V21H8.2a2 2 0 0 1-2-2v-4.3C4.9 13.5 4 12.1 4 10Z"/><circle cx="9" cy="10.2" r="1.5"/><circle cx="15" cy="10.2" r="1.5"/><path d="M12 12.6l1.2 2.4h-2.4Z"/>`,arsenal:`<path d="M2 10.6h9.6l2.6-2.4h5.8a1 1 0 0 1 1 1v2.4a1 1 0 0 1-1 1h-3.8l-2.4 3h-3.4l-1.6 3.6H5.6l1.2-3.6H2a1 1 0 0 1-1-1v-1.8a1 1 0 0 1 1-1Z"/><path d="M10.4 15.6v2.2"/>`,vault:`<path d="M12 2.8 21 7.4v9.2L12 21.2 3 16.6V7.4Z"/><path d="m3 7.4 9 4.7 9-4.7M12 12.1v9.1"/><path d="M12 14.6l1.6 1.8-1.6 1.8-1.6-1.8Z"/>`,armory:`<path d="M12 2.8 19.6 6v6.2c0 4.4-3.1 7.7-7.6 9-4.5-1.3-7.6-4.6-7.6-9V6Z"/><path d="m8.6 12 2.4 2.5 4.4-4.8"/>`,achievements:`<path d="M8 3.4h8v4.4a4 4 0 0 1-8 0Z"/><path d="M8 4.8H5.2v1.4A3.4 3.4 0 0 0 8.6 9.6M16 4.8h2.8v1.4a3.4 3.4 0 0 1-3.4 3.4"/><path d="M12 11.8v3.8M9.4 20.6h5.2l-.6-4.2H10Z"/>`,help:`<circle cx="12" cy="12" r="8.6"/><path d="M9.4 9.2a2.7 2.7 0 1 1 3.9 2.5c-.8.4-1.3 1-1.3 1.9v.4"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/>`,dev:`<rect x="2.8" y="4.4" width="18.4" height="15.2" rx="1.6"/><path d="m7.4 9.6 2.8 2.6-2.8 2.6M12.6 15h4.2"/>`};function lp(e){return`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${cp[e]}</svg>`}var up={ferrite:`◆`,ember:`▲`,cryo:`❄`,volt:`ϟ`,toxic:`☣`,void:`◈`,solar:`☀`,psi:`◉`};function dp(e,t){return`<div class="stat-row"><span>${e}</span><div class="stat-track"><i style="width:${Math.min(100,t*10)}%"></i></div><b>${t.toFixed(1)}</b></div>`}function fp(e){let t=``;for(let n=0;n<10;n+=1)t+=`<i class="${n<e?`on`:``}"></i>`;return`<span class="threat-pips" title="Threat ${e}/10">${t}</span>`}var pp=class{view=`none`;selectedMode=`onslaught`;selectedWeapon=`m7`;selectedSector=1;spinning=!1;reelEntries=null;reelResult=null;reelTimer=0;root;actions;getSave;getEquipped;pauseInfo=null;cardsInfo=null;cardChoices=[];resultInfo=null;settings;bestiaryElement=`all`;arsenalReturn=`game`;returnView=`menu`;helpReturn=`menu`;resetArmed=!1;crateResult=null;batchResult=null;devUnlocked=!1;devReturn=`menu`;keyHandler=e=>this.handleKey(e);constructor(e,t,n,r){this.root=e,this.actions=t,this.getSave=n,this.getEquipped=r,this.settings={...n().settings};let i=n();this.selectedWeapon=i.lastWeapon||`m7`,this.selectedSector=Math.max(1,Math.floor(i.lastSector)||1),document.addEventListener(`keydown`,this.keyHandler),this.root.addEventListener(`click`,this.handleClick),this.root.addEventListener(`input`,this.handleInput),this.root.addEventListener(`change`,this.handleChange),this.root.addEventListener(`mouseover`,this.handleHover),this.root.addEventListener(`submit`,this.handleSubmit),document.addEventListener(`pointerdown`,this.handleOutsidePointerDown,!0),this.root.addEventListener(`wheel`,this.handleWheel,{passive:!1}),window.addEventListener(`resize`,this.handleResize,{passive:!0})}weaponMenuOpen=!1;handleResize=()=>{this.positionWeaponMenu()};handleWheel=e=>{if(!this.weaponMenuOpen)return;let t=e.target?.closest(`.start-weapon-menu`);t&&(e.preventDefault(),t.scrollTop+=e.deltaY*(e.deltaMode===1?18:1))};handleOutsidePointerDown=e=>{this.weaponMenuOpen&&(e.target?.closest(`[data-weapon-select]`)||this.closeWeaponMenu())};closeWeaponMenu(){this.weaponMenuOpen=!1;let e=this.root.querySelector(`[data-weapon-select]`);e?.classList.remove(`open`),e?.querySelector(`.start-weapon-menu`)?.remove(),e?.querySelector(`.start-weapon-trigger`)?.setAttribute(`aria-expanded`,`false`);let t=e?.querySelector(`.start-weapon-chevron`);t&&(t.textContent=`▾`)}positionWeaponMenu(){if(!this.weaponMenuOpen)return;let e=this.root.querySelector(`.start-weapon-trigger`),t=this.root.querySelector(`.start-weapon-menu`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=window.innerHeight-n.bottom-12,i=n.top-12,a=r<180&&i>r;t.classList.toggle(`flip-up`,a),t.style.maxHeight=`${Math.max(160,Math.min(440,a?i:r))}px`;let o=t.querySelector(`.start-weapon-option.active`);o&&(t.scrollTop=Math.max(0,o.offsetTop-t.clientHeight/2+o.offsetHeight/2))}get isOpen(){return this.view!==`none`}setView(e,t,n=``,r=!1){let i=this.view===e,a=r?this.root.querySelector(`.screen`)?.scrollTop??0:0;if(this.view=e,this.root.className=[`overlay`,`open`,n,i?`stable`:``].filter(Boolean).join(` `),this.root.innerHTML=t,r){let e=this.root.querySelector(`.screen`);e&&(e.scrollTop=a)}}hide(){this.view=`none`,this.root.className=`overlay`,this.root.innerHTML=``}clearCrateState(){window.clearTimeout(this.reelTimer),this.spinning=!1,this.reelEntries=null,this.reelResult=null,this.crateResult=null,this.batchResult=null}save(){return this.getSave()}sortedByRarity(e){return[...e].sort((e,t)=>ue.indexOf(e.rarity)-ue.indexOf(t.rarity))}startWeapons(){let e=this.save(),t=re.filter(t=>P(e,t));return this.sortedByRarity(t.length>0?t:re.slice(0,1))}validStartWeapon(){if(this.selectedMode===`range`)return this.selectedWeapon;let e=this.startWeapons();return e.some(e=>e.id===this.selectedWeapon)?this.selectedWeapon:e[0]?.id??`m7`}showMenu(){this.cancelCrateSpin();let e=this.save(),t=M[this.selectedMode],n=e.best[this.selectedMode],r=Te(e),i=this.selectedMode===`range`?this.sortedByRarity(re):this.startWeapons();i.some(e=>e.id===this.selectedWeapon)||(this.selectedWeapon=i[0]?.id??`m7`);let a=e.equippedSkin?me[e.equippedSkin]??null:null,o=i.find(e=>e.id===this.selectedWeapon)??i[0],l=ee(this.selectedMode),u=Math.min(l,Math.max(1,e.maxSector));(this.selectedSector>u||this.selectedSector<1)&&(this.selectedSector=u);let d=i.map(e=>{let t=e.id===this.selectedWeapon;return`
          <button class="start-weapon-option ${t?`active`:``}" role="option" aria-selected="${t}" data-action="start-weapon" data-id="${e.id}" style="--c:${le[e.rarity]}" title="${$(e.className)}">
            <span class="start-weapon-option-art">${ip(e,a,`pick`)}</span>
            <span class="start-weapon-option-copy">
              <b>${$(e.name)}</b>
              <small>${$(e.className)} · ${$(e.rarity.toUpperCase())}</small>
            </span>
            <i class="start-weapon-option-check">${t?`ARMED`:`EQUIP`}</i>
          </button>`}).join(``),f=o?`
        <div class="start-weapon-select ${this.weaponMenuOpen?`open`:``}" data-weapon-select style="--c:${le[o.rarity]}">
          <button class="start-weapon-trigger" data-action="weapon-menu" aria-haspopup="listbox" aria-expanded="${this.weaponMenuOpen}">
            <span class="start-weapon-trigger-art">${ip(o,a,`pick`)}</span>
            <span class="start-weapon-trigger-copy">
              <b>${$(o.name)}</b>
              <small>${$(o.className)} · ${o.rarity.toUpperCase()} · ARMED</small>
            </span>
            <span class="start-weapon-chevron" aria-hidden="true">${this.weaponMenuOpen?`▴`:`▾`}</span>
          </button>
          ${this.weaponMenuOpen?`<div class="start-weapon-menu" role="listbox" aria-label="Starting weapons">
                <div class="start-weapon-menu-head"><span>SELECT STARTING ARMAMENT</span><span>${i.length} AVAILABLE</span></div>
                ${d}
              </div>`:``}
        </div>`:``,p=Array.from({length:l},(e,t)=>{let n=t+1,r=n<=u,i=n===this.selectedSector,a=cd(n);return`
        <button class="sector-chip ${i?`active`:``} ${r?``:`locked`}" data-action="sector" data-sector="${n}" ${r?``:`disabled`} title="${r?$(a?.name??``):`Reach this sector to unlock it`}">
          <b>${String(n).padStart(2,`0`)}</b>
          <span>${r?$(a?.subtitle??`UNKNOWN`):`LOCKED`}</span>
        </button>`}).join(``),m=e=>this.selectedMode===`range`?`<div class="sector-strip ${e}"><div class="sector-strip-head"><span>DEPLOYMENT SECTOR</span><span>RANGE ALWAYS DEPLOYS AT 01</span></div></div>`:`<div class="sector-strip ${e}">
            <div class="sector-strip-head"><span>DEPLOYMENT SECTOR</span><span>${u} / ${l} UNLOCKED</span></div>
            <div class="sector-chips">${p}</div>
          </div>`,h=this.selectedMode===`range`?`SANDBOX`:`SECTOR ${String(this.selectedSector).padStart(2,`0`)} · ${$(cd(this.selectedSector).name)}`,g=j.map((t,n)=>{let r=e.best[t.id];return`
        <button class="mode-card ${t.id===this.selectedMode?`selected`:``}" data-action="mode" data-mode="${t.id}" style="--accent:${t.accent}">
          <span class="mode-index">0${n+1}</span>
          <span class="mode-name">${$(t.name)}</span>
          <span class="mode-sub">${$(t.subtitle)}</span>
          <span class="mode-tags">${t.tags.map(e=>`<em>${$(e)}</em>`).join(``)}</span>
          <span class="mode-best">${r?`BEST ${s(r.score)} · S${r.sector}`:t.id===`range`?`ALWAYS OPEN`:`NO RECORD`}</span>
        </button>`}).join(``),_=`
      <div class="screen menu-screen">
        <header class="menu-header">
          <div class="brand">
            <div class="brand-mark"><span>V</span></div>
            <div class="brand-text">
              <h1>VOIDBREAK</h1>
              <p>HIVE PROTOCOL · ITERATION ${Re}</p>
            </div>
          </div>
          <div class="header-right">
            <div class="cores-chip"><span class="cores-icon">◈</span><b>${s(e.cores)}</b><span>CORES</span></div>
            <button class="ghost-btn" data-action="nav" data-view="records">RECORDS</button>
            <button class="ghost-btn" data-action="nav" data-view="settings">SETTINGS</button>
          </div>
        </header>

        <main class="menu-main">
          <section class="hero">
            <p class="eyebrow">A FIRST-PERSON ROGUELITE SURVIVAL SHOOTER</p>
            <h2>THE HIVE HAS<br><span class="gradient-text">${Re} SHAPES.</span><br>YOU HAVE ${ae} ANSWERS.</h2>
            <p class="hero-copy">Twenty arenas rotate beneath the hive, and every sector mutates. Crack the Core Vault for permanent guns, chase thirty gun finishes, and start from any sector you have already reached.</p>
            <div class="hero-stats">
              <div><b>${Re}</b><span>MONSTER VARIANTS</span></div>
              <div><b>${ae}</b><span>WEAPONS</span></div>
              <div><b>${Le.length}</b><span>NAMED BOSSES</span></div>
              <div><b>${he}</b><span>GUN FINISHES</span></div>
            </div>

            <div class="start-loadout">
              <div class="start-loadout-head">
                <span>STARTING ARMAMENT</span>
                <div class="loadout-head-tools">
                  <span>${i.length} AVAILABLE</span>
                </div>
              </div>
              ${f}
              ${o?`
              <div class="start-preview" style="--c:${le[o.rarity]}">
                <div class="start-preview-art">${ip(o,a,`hero`)}</div>
                <div class="start-preview-copy">
                  <b>${$(o.name)}</b>
                  <span>${$(o.className)} · ${$(o.rarity.toUpperCase())}</span>
                  <p>${$(o.mechanic)}</p>
                </div>
              </div>`:``}
            </div>

            ${m(`hero-sector`)}

            <div class="deploy-row">
              <div class="deploy-readout">
                <span>DEPLOYMENT</span>
                <b>${h}</b>
                <small>${$(t.subtitle)}</small>
              </div>
              <button class="deploy-btn" data-action="deploy">
                <span>DEPLOY</span>
                <small>ENTER THE HIVE</small>
              </button>
            </div>
            ${n?`<div class="hero-best">PERSONAL BEST · ${s(n.score)} PTS · SECTOR ${n.sector}${n.victory?` · CLEARED`:``}</div>`:``}
            <div class="mode-brief" style="--accent:${t.accent}">
              <div class="mode-brief-head"><span>SELECTED PROTOCOL</span><span>${$(t.subtitle)}</span></div>
              <p>${$(t.desc)}</p>
              <ul>${t.rules.map(e=>`<li>${$(e)}</li>`).join(``)}</ul>
            </div>
          </section>

          <section class="modes-panel">
            <div class="section-head"><span>SELECT PROTOCOL</span><span>${j.length.toString().padStart(2,`0`)} AVAILABLE</span></div>
            <div class="mode-grid">${g}</div>
            ${m(`panel-sector`)}
            <div class="menu-links menu-links-primary">
              <button data-action="nav" data-view="arsenal" style="--c:#ff7a3c">
                <span class="menu-link-icon">${lp(`arsenal`)}</span>
                <span class="menu-link-copy">
                  <span class="menu-link-title">ARSENAL</span>
                  <small>${ae} WEAPONS · ${r} OWNED</small>
                </span>
              </button>
              <button data-action="nav" data-view="vault" style="--c:#ffc247">
                <span class="menu-link-icon">${lp(`vault`)}</span>
                <span class="menu-link-copy">
                  <span class="menu-link-title">CORE VAULT</span>
                  <small>OPEN CRATES · 240 CORES EACH</small>
                </span>
              </button>
              <button data-action="nav" data-view="armory" style="--c:#7ff5ff">
                <span class="menu-link-icon">${lp(`armory`)}</span>
                <span class="menu-link-copy">
                  <span class="menu-link-title">ARMORY</span>
                  <small>PERMANENT UPGRADES</small>
                </span>
              </button>
              <button data-action="nav" data-view="bestiary" style="--c:#b28dff">
                <span class="menu-link-icon">${lp(`bestiary`)}</span>
                <span class="menu-link-copy">
                  <span class="menu-link-title">BESTIARY</span>
                  <small>${Object.keys(e.seen).length} / ${Re} REGISTERED</small>
                </span>
              </button>
            </div>
            <div class="menu-links menu-links-minor">
              <button data-action="nav" data-view="achievements">
                <span class="menu-link-label"><span class="menu-link-glyph">${lp(`achievements`)}</span><span class="menu-link-title">ACHIEVEMENTS</span></span>
                <small>${Object.keys(e.achievements).length} / ${L.length} EARNED</small>
              </button>
              <button data-action="nav" data-view="help">
                <span class="menu-link-label"><span class="menu-link-glyph">${lp(`help`)}</span><span class="menu-link-title">HOW TO PLAY</span></span>
                <small>CONTROLS · SYSTEMS</small>
              </button>
              <button data-action="nav" data-view="${this.devUnlocked?`cheats`:`dev`}">
                <span class="menu-link-label"><span class="menu-link-glyph">${lp(`dev`)}</span><span class="menu-link-title">${this.devUnlocked?`DEV CONSOLE`:`DEV ACCESS`}</span></span>
                <small>${this.devUnlocked?`SESSION AUTHORIZED`:`AUTHORIZED OPERATORS ONLY`}</small>
              </button>
            </div>
          </section>
        </main>

        <footer class="menu-footer">
          <div class="ticker"><span>LIVE FEED</span><p>HIVE ACTIVITY: ${e.totals.kills} KILLS LOGGED · ${e.totals.bosses} THRONES BROKEN · ${c(e.totals.playtime)} IN THE DARK</p></div>
          <div class="build-tag">BUILD 1.3.0 // ${ad.length} MAPS // ${ae} WEAPONS // ${he} FINISHES // CORE VAULT ONLINE</div>
        </footer>
      </div>`;this.setView(`menu`,_,`menu`,this.view===`menu`),this.positionWeaponMenu()}showBestiary(){let e=this.save(),t=Fe.filter(t=>e.seen[t.id]).length+Le.filter(t=>e.seen[t.id]).length,n=[{id:`all`,name:`ALL`,css:`#e8eef7`},...Me].map(e=>`
      <button class="chip ${this.bestiaryElement===e.id?`active`:``}" data-action="filter-element" data-element="${e.id}" style="--c:${e.css}">
        ${e.id===`all`?`ALL`:`<span>${up[e.id]}</span>${$(e.name)}`}
      </button>`).join(``),r=Fe.map(t=>{let n=!!e.seen[t.id];return`
        <button class="beast-card ${n?``:`unknown`}" data-beast-card data-name="${n?$(t.name.toLowerCase()):`unregistered`}" data-element="${t.element.id}" data-action="beast" data-id="${t.id}" style="--c:${t.element.css};--c2:${hp(t.element.css)}">
          <span class="beast-portrait">${tp(t.archetype.id,t.element.id,t.element.css,t.element.glow,n)}</span>
          <span class="beast-info">
            <span class="beast-tag">${n?$(t.element.name.toUpperCase()):`UNKNOWN`} · T${t.archetype.tier}</span>
            <span class="beast-name">${n?$(t.name):`UNREGISTERED`}</span>
            <span class="beast-threat">${n?fp(t.threat):`<span class="threat-pips"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>`}</span>
          </span>
          <span class="beast-level">${t.firstLevel<=1?`LV 01+`:`LV ${String(t.firstLevel).padStart(2,`0`)}+`}</span>
        </button>`}).join(``),i=Le.map(t=>{let n=!!e.seen[t.id],r=Ne[t.element];return`
        <button class="beast-card boss-card ${n?``:`unknown`}" data-beast-card data-name="${n?$(t.name.toLowerCase()):`unregistered`}" data-element="${t.element}" data-action="beast" data-id="${t.id}" style="--c:${r.css};--c2:${hp(r.css)}">
          <span class="beast-portrait">${tp(`brute`,t.element,r.css,r.glow,n,t.pattern)}</span>
          <span class="beast-info">
            <span class="beast-tag">THREAT OMEGA · ${n?$(r.name.toUpperCase()):`UNKNOWN`}</span>
            <span class="beast-name">${n?$(t.name):`CLASSIFIED`}</span>
            <span class="beast-threat"><span class="boss-mark">BOSS</span></span>
          </span>
          <span class="beast-level">LV ${String(t.level).padStart(2,`0`)}</span>
        </button>`}).join(``),a=`
      <div class="screen page-screen" style="--accent:#ffc247">
        <header class="subpage-head">
          <button class="back-btn" data-action="back">← COMMAND</button>
          <div class="subpage-title"><p>CODEX / HOSTILE REGISTRY</p><h2>BESTIARY</h2></div>
          <div class="subpage-meta"><b data-bestiary-count>${t}</b><span>/ ${Re} REGISTERED</span></div>
        </header>
        <div class="page-body">
          <div class="filter-bar">
            <input class="search-input" data-search placeholder="SEARCH DESIGNATION / TRAIT" aria-label="Search bestiary">
            <div class="chip-row">${n}</div>
          </div>
          <div class="bestiary-intro">
            <p><span>${Fe.length}</span> elemental archetype variants and <span>${Le.length}</span> named thrones. Every combination fights differently. Encountering a variant registers it permanently.</p>
            <div class="elite-note"><b>ELITE MUTATIONS</b><span>ALPHA · +110% HP, +25% DMG</span><span>APEX · +240% HP, +55% DMG</span></div>
          </div>
          <div class="bestiary-grid">${r}</div>
          <div class="section-rule"><span>THREAT OMEGA</span><span>NAMED ENTITIES</span></div>
          <div class="bestiary-grid boss-grid">${i}</div>
          <div class="bestiary-legend">
            ${Me.map(e=>`<div style="--c:${e.css}"><b>${up[e.id]}</b><span>${$(e.name)}</span><p>${$(e.note)}</p></div>`).join(``)}
          </div>
        </div>
      </div>`;this.setView(`bestiary`,a,`page`)}showArsenal(){let e=this.save(),t=Te(e),n=e.equippedSkin?me[e.equippedSkin]??null:null,r=be(e),i=re.map(t=>{let r=P(e,t),i=e.weaponKills[t.id]??0,a=t.id===`m7`?`ISSUE`:t.id===`debug-stick`?`CAPSTONE`:`CORE VAULT`;return`
        <article class="weapon-card ${r?``:`locked`}" style="--c:${le[t.rarity]};--accent:${mp(t.accent)}">
          <header>
            <div class="weapon-art-frame">${ip(t,n)}</div>
            <div class="weapon-id">
              <span class="weapon-rarity">${$(t.rarity.toUpperCase())}${t.id===`m7`?` · ISSUE`:` · VAULT EXCLUSIVE`}</span>
              <h3>${$(t.name)}</h3>
              <p>${$(t.className)} · ${$(t.tagline)}</p>
            </div>
            <span class="unlock-tag">${r?`OWNED`:a}</span>
          </header>
          <p class="weapon-desc">${$(t.desc)}</p>
          <div class="weapon-stats">
            ${dp(`IMPACT`,t.stats.impact)}
            ${dp(`RATE`,t.stats.rate)}
            ${dp(`RANGE`,t.stats.range)}
            ${dp(`HANDLING`,t.stats.handling)}
          </div>
          <div class="weapon-numbers">
            <span><b>${s(ce(t))}</b> DAMAGE</span>
            <span><b>${t.rpm}</b> RPM</span>
            <span><b>${t.mag}</b> MAG</span>
            <span><b>${r?`${s(i)} KILLS`:a}</b></span>
          </div>
          <div class="weapon-mechanic"><span>MECHANIC</span><p>${$(t.mechanic)}</p></div>
          ${r?``:`<div class="lock-veil"><span>${t.id===`debug-stick`?`ARSENAL CAPSTONE`:`CORE VAULT EXCLUSIVE`}</span><b>${t.id===`debug-stick`?`OWN EVERY OTHER GUN`:`OPEN A CORE VAULT`}</b></div>`}
        </article>`}).join(``),a=`
      <div class="screen page-screen" style="--accent:#5fb8ff">
        <header class="subpage-head">
          <button class="back-btn" data-action="back">← COMMAND</button>
          <div class="subpage-title"><p>ARMORY / FIELD CATALOGUE</p><h2>ARSENAL</h2></div>
          <div class="subpage-meta"><b>${t}</b><span>/ ${ae} ACQUIRED</span></div>
        </header>
        <div class="page-body">
          <p class="page-lede">Only the M7 is issued; every other gun is a permanent Core Vault claim. Duplicate weapons roll one of thirty gun finishes. Own every other gun and the Debug Stick is guaranteed on the next pull.</p>
          <div class="skin-shelf">
            <div class="section-rule"><span>GUN FINISHES</span><span>${r} / ${he} COLLECTED · ${n?$(n.name.toUpperCase()):`FACTORY`} ACTIVE</span></div>
            <div class="skin-grid">
              <button class="skin-card ${e.equippedSkin?``:`active`} factory" data-action="equip-skin" data-id="">
                <span class="skin-swatch" style="--base:#1b1e25;--accent2:#7ff5ff"></span>
                <b>FACTORY</b>
                <small>DEFAULT FINISH</small>
                <i>${e.equippedSkin?`EQUIP`:`ACTIVE`}</i>
              </button>
              ${de.map(t=>this.skinCard(t,e,n)).join(``)}
            </div>
          </div>
          <div class="section-rule"><span>WEAPON CATALOGUE</span><span>${t} / ${ae} ACQUIRED</span></div>
          <div class="weapon-grid">${i}</div>
        </div>
      </div>`;this.setView(`arsenal`,a,`page`,this.view===`arsenal`)}beginCrateSpin(e){e.weapon?this.spinning||(this.batchResult=null,this.spinning=!0,this.reelResult=e,this.reelEntries=I(e.weapon,38,De(this.save())?`debug-stick`:void 0),this.crateResult=null,this.showVault(),requestAnimationFrame(()=>{this.startReelMotion(),this.focusVaultResult()})):(this.crateResult=e,this.batchResult=null,this.showVault())}startReelMotion(){if(!this.spinning||this.view!==`vault`)return;let e=this.root.querySelector(`[data-reel-track]`),t=this.root.querySelector(`[data-reel-viewport]`),n=e?.querySelectorAll(`[data-reel-item]`),r=n?.[n.length-1];if(!e||!t||!r){this.finishCrateSpin();return}let i=r.offsetLeft+r.offsetWidth/2,a=t.clientWidth/2-i,o=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1;e.style.transition=o?`none`:`transform 3.35s cubic-bezier(0.08, 0.72, 0.03, 1)`,e.style.transform=`translate3d(${a}px, 0, 0)`,e.classList.add(`spinning`),o?this.finishCrateSpin():(window.clearTimeout(this.reelTimer),this.reelTimer=window.setTimeout(()=>this.finishCrateSpin(),3850))}finishCrateSpin(){window.clearTimeout(this.reelTimer),this.spinning&&(this.spinning=!1,this.reelEntries=null,this.crateResult=this.reelResult,this.reelResult=null,this.view===`vault`&&(this.showVault(),requestAnimationFrame(()=>this.focusVaultResult())))}focusVaultResult(){let e=this.root.querySelector(`.vault-result-panel`);e&&e.getBoundingClientRect().top>window.innerHeight*.55&&e.scrollIntoView({behavior:`smooth`,block:`center`})}cancelCrateSpin(){window.clearTimeout(this.reelTimer),this.spinning&&this.reelResult&&(this.crateResult=this.reelResult),this.spinning=!1,this.reelEntries=null,this.reelResult=null}skinCard(e,t,n){let r=ye(t,e),i=n?.id===e.id,a=fe(e);return`
      <button class="skin-card ${r?``:`locked`} ${i?`active`:``} ${a}" data-action="equip-skin" data-id="${r?e.id:``}" ${r?``:`disabled`} style="--c:${_e[e.rarity]};--base:${ve(e.base)};--accent2:${ve(e.accent)}" title="${$(e.finish)}">
        <span class="skin-swatch"></span>
        ${e.fx?`<em class="skin-anim-tag">ANIMATED</em>`:``}
        <b>${$(e.name)}</b>
        <small>${$(e.rarity.toUpperCase())} · ${$(e.finish)}</small>
        <i>${i?`ACTIVE`:r?`EQUIP`:`LOCKED · VAULT FINISH`}</i>
      </button>`}renderCrateBatch(e,t){if(e.pulls.length===0)return`
        <div class="vault-reveal vault-denied">
          <span class="vault-reveal-kicker">BATCH DENIED</span>
          <h3>NOT ENOUGH CORES</h3>
          <p>That batch needs more cores than the vault can see. Lower the batch size or clear another sector.</p>
        </div>`;let n=e.pulls.slice(0,14),r=e.pulls.length-n.length,i=n.map((e,n)=>{let r=e.weapon,i=e.skin,a=`SALVAGE`,o=e.color;return r&&!e.duplicate?a=`NEW GUN`:i&&!e.skinDuplicate?(a=`NEW FINISH`,o=_e[i.rarity]):i&&e.skinDuplicate?(a=`DUP FINISH +◈ ${s(e.salvage)}`,o=_e[i.rarity]):e.duplicate&&(a=`SALVAGE +◈ ${s(e.salvage)}`),`
          <div class="vault-batch-row" style="--c:${o}">
            <span class="batch-index">${String(n+1).padStart(2,`0`)}</span>
            <span class="batch-art">${r?ip(r,i??t,`rail`):``}</span>
            <span class="batch-copy">
              <b>${r?$(r.name):`UNKNOWN ARMAMENT`}</b>
              <small>${r?$(r.rarity.toUpperCase()):`—`}${i?` · ${$(i.name)}`:``}</small>
            </span>
            <em>${a}</em>
          </div>`}).join(``),a=[...e.newWeapons.map(e=>e.name),...e.newSkins.map(e=>e.name)],o=a.length>0?`${a.length} NEW ${a.length===1?`UNLOCK`:`UNLOCKS`}`:`SALVAGE RUN`;return`
      <div class="vault-reveal vault-batch-reveal">
        <span class="vault-reveal-kicker">BATCH DECRYPTION · ${e.count} ${e.count===1?`SHELL`:`SHELLS`}</span>
        <h3>${o}</h3>
        <p class="vault-batch-lede">${a.length>0?$(a.slice(0,5).join(` · `)):`No new hardware this time. The duplicate shells paid out as cores.`}</p>
        <div class="vault-batch-stats">
          <span><b>${e.newWeapons.length}</b>NEW GUNS</span>
          <span><b>${e.newSkins.length}</b>NEW FINISHES</span>
          <span><b>${e.duplicateSkins.length}</b>DUP FINISHES</span>
          <span><b>+◈ ${s(e.coresSalvaged)}</b>SALVAGE</span>
        </div>
        <div class="vault-batch-list">${i}</div>
        ${r>0?`<p class="vault-batch-more">+ ${r} more shells decrypted · every result is already in your collection.</p>`:``}
        <div class="vault-reveal-foot"><span>SPENT ◈ ${s(e.coresSpent)}</span><b>◈ ${s(e.newBalance)} REMAINING</b></div>
      </div>`}showVault(){let e=this.save(),t=Te(e),n=be(e),r=e.cores>=240,i=De(e),a=this.crateResult,o=this.batchResult,c=e.equippedSkin?me[e.equippedSkin]??null:null,l=this.reelEntries,u=this.spinning&&!!l,d=Ce.map(e=>`
        <div class="vault-odds-row" style="--c:${e.color}">
          <span>${$(e.rarity.toUpperCase())}</span>
          <i><b style="width:${Math.min(100,e.percent*1.6)}%"></b></i>
          <em>${e.percent.toFixed(1)}%</em>
        </div>`).join(``),f=``;if(u&&l)f=`
        <div class="vault-reel-panel">
          <span class="vault-reveal-kicker">SHELL DECRYPTING · ODDS-WEIGHTED REEL</span>
          <div class="crate-reel-window" data-reel-viewport>
            <div class="crate-reel-track" data-reel-track>
              ${l.map((e,t)=>`
                <div class="reel-item ${t===l.length-1?`target`:``}" data-reel-item style="--c:${le[e.rarity]}">
                  ${ip(e,c,`reel`)}
                  <b>${$(e.name)}</b>
                  <small>${$(e.rarity.toUpperCase())}</small>
                </div>`).join(``)}
            </div>
            <div class="crate-reel-marker"></div>
          </div>
          <p class="crate-reel-note">Every tile is sampled from the real rarity table. The reel slows to the pull this shell actually holds.</p>
        </div>`;else if(o)f=this.renderCrateBatch(o,c);else if(a){if(!a.ok)f=`
          <div class="vault-reveal vault-denied">
            <span class="vault-reveal-kicker">VAULT LOCKED</span>
            <h3>NOT ENOUGH CORES</h3>
            <p>A pull costs <b>◈ 240</b>. You have <b>◈ ${s(e.cores)}</b>. Clear sectors, claim bounties and return.</p>
            <div class="vault-reveal-foot"><span>SHORT BY ◈ ${s(Math.max(0,240-e.cores))}</span></div>
          </div>`;else if(a.weapon&&a.duplicate&&a.skin){let t=a.weapon,r=a.skin,i=a.skinDuplicate,o=fe(r);f=`
          <article class="vault-reveal ${i?`vault-salvage`:`vault-won vault-skin-won`} ${o}" style="--c:${_e[r.rarity]};--base:${ve(r.base)};--accent2:${ve(r.accent)};--skin-base:${ve(r.base)};--skin-accent:${ve(r.accent)}">
            <span class="vault-reveal-kicker">DUPLICATE ${$(t.rarity.toUpperCase())} ARMAMENT · ${i?`DUPLICATE FINISH`:`NEW FINISH`}</span>
            <div class="vault-skin-head">
              <span class="skin-swatch big"></span>
              <div><h3>${$(r.name)}</h3><p>${$(r.rarity.toUpperCase())} · ${$(r.finish)} FINISH${r.fx?` · ANIMATED`:``}</p></div>
            </div>
            <p>You already own the <b>${$(t.name)}</b>. The vault rolled the duplicate into this finish. ${i?`You already own it too, so the shell pays salvage instead.`:`It is equipped on every weapon immediately. Further copies of this finish will salvage for cores.`}</p>
            <div class="weapon-mechanic"><span>FINISH</span><p>${$(r.name)} — ${$(r.finish)}. ${n} of ${he} finishes collected.</p></div>
            ${i?`<div class="vault-salvage-payout">+ ◈ ${s(a.salvage)}</div>`:``}
            <div class="vault-reveal-foot"><span>${i?`DUPLICATE FINISH · SALVAGE CONVERTED`:`AUTO-EQUIPPED`}</span><b>◈ ${s(e.cores)} REMAINING</b></div>
          </article>`}else if(a.weapon&&a.duplicate)f=`
          <article class="vault-reveal vault-salvage" style="--c:${a.color}">
            <span class="vault-reveal-kicker">${$(a.rarity?.toUpperCase()??`UNKNOWN`)} DUPLICATE · SALVAGE</span>
            <h3>DUPLICATE ARMAMENT</h3>
            <p>You already own this armament, so the vault breaks the duplicate shell down into raw cores instead.</p>
            <div class="vault-salvage-payout">+ ◈ ${s(a.salvage)}</div>
            <div class="vault-reveal-foot"><span>SALVAGE CONVERTED</span><b>◈ ${s(e.cores)} REMAINING</b></div>
          </article>`;else if(a.weapon){let t=a.weapon;f=`
          <article class="vault-reveal vault-won" style="--c:${a.color}">
            <span class="vault-reveal-kicker">${$(a.rarity?.toUpperCase()??`UNKNOWN`)} ARMAMENT · NEW CLAIM</span>
            <div class="vault-weapon-head">
              <div class="weapon-art-frame large">${ip(t,c,`large`)}</div>
              <div><h3>${$(t.name)}</h3><p>${$(t.className)}${t.id===`m7`?``:` · VAULT EXCLUSIVE`}</p></div>
            </div>
            <p class="vault-weapon-desc">${$(t.desc)}</p>
            <div class="weapon-stats">
              ${dp(`IMPACT`,t.stats.impact)}
              ${dp(`RATE`,t.stats.rate)}
              ${dp(`RANGE`,t.stats.range)}
              ${dp(`HANDLING`,t.stats.handling)}
            </div>
            <div class="vault-weapon-numbers">
              <span><b>${s(ce(t))}</b> DAMAGE</span>
              <span><b>${t.rpm}</b> RPM</span>
              <span><b>${t.mag}</b> MAG</span>
              <span><b>${$(t.rarity.toUpperCase())}</b> TIER</span>
            </div>
            <div class="weapon-mechanic"><span>MECHANIC</span><p>${$(t.mechanic)}</p></div>
            <div class="vault-reveal-foot"><span>ADDED TO ARSENAL · USABLE AS A STARTING WEAPON</span><b>◈ ${s(e.cores)} REMAINING</b></div>
          </article>`}else f=`
          <article class="vault-reveal vault-salvage" style="--c:${a.color}">
            <span class="vault-reveal-kicker">${$(a.rarity?.toUpperCase()??`UNKNOWN`)} SIGNAL · SALVAGE</span>
            <h3>ARSENAL COMPLETE</h3>
            <p>Every armament and every finish is already collected. The vault breaks the shell down into usable cores instead.</p>
            <div class="vault-salvage-payout">+ ◈ ${s(a.salvage)}</div>
            <div class="vault-reveal-foot"><span>SALVAGE CONVERTED</span><b>◈ ${s(e.cores)} REMAINING</b></div>
          </article>`}else f=`
        <div class="vault-reveal vault-sealed">
          <div class="vault-seal">◈</div>
          <span class="vault-reveal-kicker">CORE VAULT / READY</span>
          <h3>WHAT SLEEPS INSIDE?</h3>
          <p>One pull rolls a rarity, then a weapon from that tier. Duplicates roll a gun finish. Bulk decrypt opens five to one hundred shells at once.</p>
          <div class="vault-reveal-foot"><span>${t} / ${ae} ARMAMENTS · ${n} / ${he} FINISHES</span><b>${e.crateOpens} PULLS LOGGED</b></div>
        </div>`;let p=`
      <div class="screen page-screen vault-screen" style="--accent:#ffd15c">
        <header class="subpage-head">
          <button class="back-btn" data-action="back">← COMMAND</button>
          <div class="subpage-title"><p>SALVAGE / CONTROLLED LUCK</p><h2>CORE VAULT</h2></div>
          <div class="subpage-meta"><b>◈ ${s(e.cores)}</b><span>CORES AVAILABLE</span></div>
        </header>
        <div class="page-body">
          <p class="page-lede">Sealed shells, a published rarity table, and a very small chance something mythic is listening. Duplicates unlock one of ${he} gun finishes; the three mythic finishes are the rarest things in the game.</p>
          <div class="vault-layout">
            <section class="vault-machine">
              <div class="vault-crate ${u?`spinning`:``}" aria-hidden="true">
                <div class="vault-crate-ring ring-a"></div>
                <div class="vault-crate-ring ring-b"></div>
                <div class="vault-crate-core"><span>◈</span></div>
                <div class="vault-crate-base"></div>
              </div>
              <div class="vault-price"><span>ONE PULL</span><b>◈ 240</b><em>CORES</em></div>
              <button class="primary-btn vault-open-btn" data-action="open-crate" ${r&&!u?``:`disabled`}>
                ${u?`DECRYPTING…`:r?i?`CLAIM THE DEBUG STICK`:`OPEN A CRATE`:`NOT ENOUGH CORES`}
                <small>${u?`REEL IN MOTION`:r?i?`◈ 240 · GUARANTEED MYTHIC BOW`:`◈ 240 · ONE WEAPON OR FINISH`:`NEED ◈ ${240-e.cores} MORE`}</small>
              </button>
              <div class="vault-batch">
                <div class="vault-batch-head"><span>BULK DECRYPT</span><span>ONE PRESS · MULTIPLE PULLS</span></div>
                <div class="vault-batch-grid">
                  ${[5,10,50,100].map(t=>{let n=t*240,r=e.cores>=n&&!u;return`<button data-action="open-crate-batch" data-count="${t}" ${r?``:`disabled`}>
                        <b>${t}×</b><small>${r?`◈ ${s(n)}`:`NEED ◈ ${s(n)}`}</small>
                      </button>`}).join(``)}
                </div>
              </div>
              ${i?`<div class="vault-capstone"><span>ARSENAL CAPSTONE</span><b>DEBUG STICK</b><p>The next pull is a guaranteed Mythic bow. No rarity roll, no duplicate. Cost: ◈ 240.</p></div>`:`<div class="vault-odds">
                    <div class="section-rule"><span>RARITY TABLE</span><span>INITIAL ROLL</span></div>
                    ${d}
                  </div>`}
              <div class="vault-collection">
                <span><b>${t}</b> / ${ae} GUNS</span>
                <span><b>${n}</b> / ${he} FINISHES</span>
                <span><b>${e.crateOpens}</b> PULLS</span>
              </div>
            </section>
            <section class="vault-result-panel">
              <div class="section-rule"><span>VAULT RESPONSE</span><span>${u?`LIVE REEL`:a?`LAST PULL`:`VAULT STATUS`}</span></div>
              ${f}
              <div class="vault-actions">
                <button class="primary-btn" data-action="open-crate" ${r&&!u?``:`disabled`}>${a?r?`OPEN ANOTHER`:`NOT ENOUGH CORES`:u?`DECRYPTING…`:`OPEN CRATE`} <small>${r?`◈ 240`:`NEED ◈ ${s(Math.max(0,240-e.cores))} MORE`}</small></button>
                <button class="ghost-wide" data-action="nav" data-view="arsenal">VIEW ARSENAL + FINISHES</button>
              </div>
            </section>
          </div>
        </div>
      </div>`;this.setView(`vault`,p,`page`,this.view===`vault`)}showArmory(){let e=this.save(),t=f.map((t,n)=>{let r=e.meta[t.id],i=r>=t.costs.length,a=i?0:m(t,r),o=e.cores>=a,c=Array.from({length:t.costs.length}).map((e,t)=>`<i class="${t<r?`on`:``}"></i>`).join(``);return`
        <div class="upgrade-card ${i?`maxed`:``}">
          <div class="upgrade-index">0${n+1}</div>
          <div class="upgrade-main">
            <div class="upgrade-head"><h3>${$(t.name)}</h3><span>${r} / ${t.costs.length}</span></div>
            <p class="upgrade-desc">${$(t.desc)}</p>
            <p class="upgrade-detail">${$(t.detail)}</p>
            <div class="pips">${c}</div>
          </div>
          <div class="upgrade-buy">
            ${i?`<span class="maxed-tag">MAX</span>`:`<span class="cost">◈ ${s(a)}</span><button data-action="buy" data-id="${t.id}" ${o?``:`disabled`}>INSTALL</button>`}
          </div>
        </div>`}).join(``),n=`
      <div class="screen page-screen" style="--accent:#b28dff">
        <header class="subpage-head">
          <button class="back-btn" data-action="back">← COMMAND</button>
          <div class="subpage-title"><p>PERMANENT / SALVAGE ECONOMY</p><h2>ARMORY</h2></div>
          <div class="subpage-meta"><b>◈ ${s(e.cores)}</b><span>CORES AVAILABLE</span></div>
        </header>
        <div class="page-body">
          <p class="page-lede">Cores survive death. Spend them here and every future run starts a little less doomed. Five ranks per track; everything stacks.</p>
          <div class="upgrade-list">${t}</div>
          <div class="service-record">
            <div class="section-rule"><span>SERVICE RECORD</span><span>ALL TIME</span></div>
            <div class="record-grid">
              <div><b>${s(e.totals.runs)}</b><span>RUNS</span></div>
              <div><b>${s(e.totals.kills)}</b><span>KILLS</span></div>
              <div><b>${s(e.totals.bosses)}</b><span>BOSSES</span></div>
              <div><b>${c(e.totals.playtime)}</b><span>SURVIVED</span></div>
              <div><b>${Object.keys(e.seen).length}</b><span>REGISTERED</span></div>
              <div><b>${e.totals.bestCombo}</b><span>BEST STREAK</span></div>
            </div>
          </div>
        </div>
      </div>`;this.setView(`armory`,n,`page`)}showRecords(){let e=this.save(),t=j.filter(e=>e.id!==`range`).map(t=>{let n=e.best[t.id];return`
          <div class="record-mode" style="--accent:${t.accent}">
            <div class="record-mode-head"><span>${$(t.name)}</span><small>${$(t.subtitle)}</small></div>
            ${n?`<div class="record-score">${s(n.score)}<span>PTS</span></div><div class="record-sub">SECTOR ${n.sector} · ${c(n.time)}${n.victory?` · CLEARED`:``}</div>`:`<div class="record-empty">NO RUNS LOGGED</div>`}
          </div>`}).join(``),n=e.runs.length?e.runs.slice(0,12).map(e=>`
        <div class="run-row">
          <span class="run-mode" style="--accent:${M[e.mode].accent}">${$(M[e.mode].name)}</span>
          <span class="run-score">${s(e.score)}</span>
          <span>S${e.sector}</span>
          <span>${e.kills} KILLS</span>
          <span>${c(e.time)}</span>
          <span class="${e.victory?`victory`:``}">${e.victory?`CLEARED`:`LOST`}</span>
        </div>`).join(``):`<div class="empty-state">No runs on record. The hive is waiting.</div>`,r=`
      <div class="screen page-screen" style="--accent:#7ff5ff">
        <header class="subpage-head">
          <button class="back-btn" data-action="back">← COMMAND</button>
          <div class="subpage-title"><p>PERSONAL / COMBAT LOG</p><h2>RECORDS</h2></div>
          <div class="subpage-meta"><b>${s(e.totals.kills)}</b><span>TOTAL KILLS</span></div>
        </header>
        <div class="page-body">
          <div class="record-modes">${t}</div>
          <div class="section-rule"><span>RECENT RUNS</span><span>${e.runs.length} LOGGED</span></div>
          <div class="run-table">${n}</div>
        </div>
      </div>`;this.setView(`records`,r,`page`)}showAchievements(){this.setView(`achievements`,ap(this.save()),`page`)}showDevGate(){this.setView(`dev-gate`,op(),`page`)}showCheats(){if(!this.devUnlocked){this.showDevGate();return}let e=this.devReturn===`pause`?`← PAUSE`:`← COMMAND`;this.setView(`cheats`,sp(this.actions.getCheats(),e),`page`)}tryDevCode(){let e=this.root.querySelector(`[data-dev-code]`),t=this.root.querySelector(`[data-dev-error]`);e&&(e.value.trim()===`900221`?(this.devUnlocked=!0,this.showCheats()):(t&&(t.textContent=`ACCESS DENIED — INVALID AUTHORIZATION CODE`),e.value=``,e.focus()))}showHelp(){this.helpReturn=this.view===`pause`||this.view===`settings`&&this.returnView===`pause`?`pause`:`menu`;let e=`
      <div class="screen page-screen" style="--accent:#ffc247">
        <header class="subpage-head">
          <button class="back-btn" data-action="back">${this.helpReturn===`pause`?`← PAUSE`:`← COMMAND`}</button>
          <div class="subpage-title"><p>FIELD MANUAL / OPERATOR BRIEF</p><h2>HOW TO PLAY</h2></div>
          <div class="subpage-meta"><b>${Re}</b><span>THINGS THAT WANT YOU DEAD</span></div>
        </header>
        <div class="page-body help-layout">
          <section class="help-controls">
            <h3>CONTROLS</h3>
            ${[[`W A S D`,`Move`],[`MOUSE`,`Look`],[`LEFT CLICK`,`Fire (hold for automatic)`],[`RIGHT CLICK`,`Aim scope / alternate fire`],[`F`,`Alternate fire on scoped weapons`],[`R`,`Reload`],[`SHIFT`,`Phase dash (brief i-frames)`],[`SPACE`,`Jump / double jump with Aerial Rig`],[`G`,`Frag grenade`],[`Q / E / WHEEL`,`Cycle weapons`],[`HOLD E`,`Claim a glowing relic`],[`1–9`,`Quick-select weapon`],[`TAB`,`Open arsenal (pauses)`],[`ESC`,`Pause`]].map(([e,t])=>`<div class="control-row"><kbd>${$(e)}</kbd><span>${$(t)}</span></div>`).join(``)}
            <p class="help-note">Desktop + mouse required. Click the arena to capture the mouse; ESC releases it and pauses.</p>
          </section>
          <section class="help-systems">
            <article><span>01</span><h3>BREAK SECTORS</h3><p>In Onslaught each sector is three waves. Clear all hostiles to draft an augment, then push deeper. Every fifth sector ends with a named boss. Reaching a sector unlocks it as a starting point on the command screen.</p></article>
            <article><span>02</span><h3>DRAFT AUGMENTS</h3><p>After every wave choose one of three upgrades. Stack damage, turn dashes into time dilation, raise drones, or build a glass cannon. Augments persist for the run.</p></article>
            <article><span>03</span><h3>EXPLOIT ELEMENTS</h3><p>Ember burns, Cryo slows and freezes, Volt chains, Toxic poisons, Void blinks, Solar enrages, Psi shields itself, Ferrite armors up. Read the bestiary before you commit.</p></article>
            <article><span>04</span><h3>CRACK THE VAULT</h3><p>Only the M7 is issued. Every other gun is a permanent Core Vault claim, and sectors never unlock weapons. Crates roll a rarity table where mythics are the chase. Duplicate guns roll one of thirty gun finishes; a new finish equips immediately, and a duplicate finish pays salvage. Collect every other gun and the Debug Stick is guaranteed on the next pull.</p></article>
            <article><span>05</span><h3>CHASE THE COMBO</h3><p>Kills build a streak multiplier. It decays in four seconds. Hostiles now shed cores when they die, and every elite or boss leaves a pile. Score also becomes cores at the end of the run.</p></article>
            <article><span>06</span><h3>DIE BETTER</h3><p>Cores are permanent. Spend them in the Armory on damage, health, shields, reload speed, movement, core fortune and salvage. Every death makes the next run sharper.</p></article>
            <article><span>07</span><h3>SCOPE THE HIVE</h3><p>Scoped weapons aim with right-click. Holo and iron sights tighten spread, precision scopes trade field of view for range, and thermal optics paint enemy heat signatures through the dark. Press F for a scoped weapon's alternate fire; unscoped alternates stay on right-click.</p></article>
            <article><span>08</span><h3>READ THE ROOM</h3><p>Twenty rotating maps: city streets walled by skyscrapers, flooded catacombs lit only by a torch that follows your look, dead forests with abandoned huts, refineries and ruined citadels. Every sector you reach is unlocked on the command screen, so the deep maps are always one deployment away.</p></article>
            <article><span>09</span><h3>CHASE THE SIGNAL</h3><p>A sealed relic sometimes glows somewhere in the sector. Stand close and hold E to claim a unique legendary boon. Once every boon is claimed, the relic pays salvage cores instead. Permanent guns and finishes come from the Core Vault.</p></article>
          </section>
          <section class="help-elements">
            <h3>ELEMENTAL THREAT MATRIX</h3>
            <div class="element-matrix">
              ${Me.map(e=>`<div style="--c:${e.css}"><b>${up[e.id]} ${$(e.traitName.toUpperCase())}</b><span>${$(e.name)}</span><p>${$(e.note)}</p></div>`).join(``)}
            </div>
          </section>
        </div>
      </div>`;this.setView(`help`,e,`page`)}showSettings(e=`menu`){this.settings={...this.save().settings},this.returnView=e,this.resetArmed=!1;let t=`
      <div class="screen page-screen" style="--accent:#7ff5ff">
        <header class="subpage-head">
          <button class="back-btn" data-action="back">← ${e===`pause`?`PAUSE`:`COMMAND`}</button>
          <div class="subpage-title"><p>OPERATOR / CALIBRATION</p><h2>SETTINGS</h2></div>
          <div class="subpage-meta"><b>LOCAL</b><span>PROFILE .VB1</span></div>
        </header>
        <div class="page-body settings-layout">
          <section class="settings-group">
            <h3>INPUT</h3>
            <label class="range-field">
              <span>Look sensitivity <b data-value="sensitivity">${this.settings.sensitivity.toFixed(2)}</b></span>
              <input type="range" min="0.2" max="2.6" step="0.05" value="${this.settings.sensitivity}" data-setting="sensitivity">
            </label>
            <label class="range-field">
              <span>Field of view <b data-value="fov">${this.settings.fov}</b></span>
              <input type="range" min="70" max="110" step="1" value="${this.settings.fov}" data-setting="fov">
            </label>
            <label class="toggle-field"><span>Invert vertical look</span><input type="checkbox" data-setting="invertY" ${this.settings.invertY?`checked`:``}><i></i></label>
            <label class="toggle-field"><span>Crosshair color</span><input type="color" value="${this.settings.crosshair}" data-setting="crosshair"></label>
          </section>
          <section class="settings-group">
            <h3>SYSTEMS</h3>
            <label class="range-field">
              <span>Master volume <b data-value="volume">${Math.round(this.settings.volume*100)}</b></span>
              <input type="range" min="0" max="1" step="0.05" value="${this.settings.volume}" data-setting="volume">
            </label>
            <label class="select-field"><span>Render quality</span>
              <select data-setting="quality">
                <option value="low" ${this.settings.quality===`low`?`selected`:``}>LOW</option>
                <option value="medium" ${this.settings.quality===`medium`?`selected`:``}>MEDIUM</option>
                <option value="high" ${this.settings.quality===`high`?`selected`:``}>HIGH</option>
              </select>
            </label>
            <label class="toggle-field"><span>Mute all audio</span><input type="checkbox" data-setting="muted" ${this.settings.muted?`checked`:``}><i></i></label>
            <label class="toggle-field"><span>Camera shake</span><input type="checkbox" data-setting="shake" ${this.settings.shake?`checked`:``}><i></i></label>
            <label class="toggle-field"><span>Damage numbers</span><input type="checkbox" data-setting="damageNumbers" ${this.settings.damageNumbers?`checked`:``}><i></i></label>
          </section>
          <section class="settings-group danger-zone">
            <h3>PROFILE</h3>
            <p>Progress, bestiary discoveries, cores and permanent upgrades are stored locally in this browser.</p>
            <div class="profile-stats"><span>${Object.keys(this.save().seen).length} / ${Re} DISCOVERED</span><span>${s(this.save().totals.kills)} KILLS</span></div>
            <button class="danger-btn" data-action="reset-save">${this.resetArmed?`CONFIRM WIPE — CLICK AGAIN`:`RESET ALL PROGRESS`}</button>
            <p class="settings-foot">VOIDBREAK · build 1.3.0 · procedural everything</p>
          </section>
        </div>
      </div>`;this.setView(`settings`,t,`page`)}showPause(e){this.pauseInfo=e;let t=e.perks.length?e.perks.map(e=>`<div class="pause-perk" style="--c:${O[e.rarity]??`#9fb0c4`}"><span>${$(e.name)}</span><b>×${e.stacks}</b></div>`).join(``):`<div class="pause-empty">No augments installed yet.</div>`,n=`
      <div class="screen pause-screen" style="--accent:${M[e.mode].accent}">
        <div class="pause-panel">
          <p class="eyebrow">RUN SUSPENDED</p>
          <h2>PAUSED</h2>
          <div class="pause-meta">
            <div><span>PROTOCOL</span><b>${$(M[e.mode].name)}</b></div>
            <div><span>SECTOR</span><b>${String(e.sector).padStart(2,`0`)}.${e.wave}</b></div>
            <div><span>SCORE</span><b>${s(e.score)}</b></div>
            <div><span>ARENA</span><b>${$(e.theme)}</b></div>
          </div>
          <div class="pause-layout">
            <div class="pause-main">
              <button class="primary-btn" data-action="resume">RESUME <small>ESC</small></button>
              <div class="pause-buttons">
                <button data-action="open-arsenal">ARSENAL</button>
                <button data-action="pause-settings">SETTINGS</button>
                <button data-action="help">HOW TO PLAY</button>
                ${this.devUnlocked?`<button data-action="nav" data-view="cheats">DEV CONSOLE</button>`:``}
                <button class="danger" data-action="abandon">ABANDON RUN</button>
              </div>
              <p class="pause-hint">RESUME re-captures the mouse.</p>
            </div>
            <div class="pause-side">
              <div class="section-head small"><span>ACTIVE AUGMENTS</span><span>${e.perks.length}</span></div>
              <div class="pause-perks">${t}</div>
              ${e.relics.length?`<div class="pause-relics"><span>RELIC BOONS</span>${e.relics.map(e=>`<div class="pause-perk" style="--c:${e.color}"><i>${e.glyph}</i><span>${$(e.name)}</span></div>`).join(``)}</div>`:``}
              <div class="pause-weapon"><span>CURRENT WEAPON</span><b>${$(e.weapon)}</b></div>
            </div>
          </div>
        </div>
      </div>`;this.setView(`pause`,n,`pause`)}showCards(e,t){this.cardChoices=e,this.cardsInfo=t;let n=`
      <div class="screen cards-screen" style="--accent:${t.boss?`#ff4d6d`:`#ffc247`}">
        <div class="cards-wrap">
          <p class="eyebrow">${t.boss?`THREAT NEUTRALIZED`:`WAVE CLEARED`} · SECTOR ${String(t.sector).padStart(2,`0`)}${t.modifier?` · ${$(t.modifier)}`:``}</p>
          <h2>CHOOSE AN AUGMENT</h2>
          <p class="cards-sub">+${s(t.bonus)} score · +${t.cores} cores · one permanent install for this run.</p>
          <div class="card-grid">
            ${e.map((e,n)=>{let r=t.stacks[e.id]??0;return`
                <button class="augment-card" data-action="choose-perk" data-id="${e.id}" style="--c:${O[e.rarity]}">
                  <div class="augment-key">${n+1}</div>
                  <div class="augment-rarity">${$(e.rarity.toUpperCase())}</div>
                  <h3>${$(e.name)}</h3>
                  <p>${$(e.desc)}</p>
                  <blockquote>${$(e.flavor)}</blockquote>
                  <div class="augment-footer"><span>${r>0?`${r} STACK${r===1?``:`S`} INSTALLED`:`NEW SYSTEM`}</span><b>INSTALL →</b></div>
                </button>`}).join(``)}
          </div>
          <div class="cards-foot">
            <button class="skip-btn" data-action="skip-perk">SKIP AUGMENT <span>+30 CORES</span></button>
            <span>Press 1–3 to install</span>
          </div>
        </div>
      </div>`;this.setView(`cards`,n,`cards`)}showResults(e){this.resultInfo=e;let t=Math.floor(e.time/60),n=Math.floor(e.time%60),r=e.killsByWeapon.slice(0,3),i=e.achievements,a=`
      <div class="screen results-screen" style="--accent:${e.victory?`#6ee7a8`:`#ff4d6d`}">
        <div class="results-panel">
          <p class="eyebrow">${e.victory?`PROTOCOL COMPLETE`:`SIGNAL LOST`} · ${$(M[e.mode].name)}</p>
          <h2>${e.victory?`THE HIVE BENDS`:`YOU DIED`}</h2>
          <p class="results-sub">${e.victory?`You walked out. Nobody does that.`:`It kept the body. You kept the cores.`}</p>
          <div class="results-score">
            <span>RUN SCORE</span>
            <b>${s(e.score)}</b>
            <small>${e.score>=e.bestScore&&e.score>0?`NEW PERSONAL BEST`:`BEST ${s(e.bestScore)}`}</small>
          </div>
          <div class="results-grid">
            <div><b>${String(e.sector).padStart(2,`0`)}</b><span>SECTOR</span></div>
            <div><b>${s(e.kills)}</b><span>KILLS</span></div>
            <div><b>${e.bosses}</b><span>BOSSES</span></div>
            <div><b>${e.accuracy.toFixed(0)}%</b><span>ACCURACY</span></div>
            <div><b>${e.maxCombo}</b><span>BEST STREAK</span></div>
            <div><b>${e.maxCombo>0?`${Math.round(e.maxCombo/Math.max(1,e.kills)*100)}%`:`0%`}</b><span>STREAK RATIO</span></div>
            <div><b>${t}:${n.toString().padStart(2,`0`)}</b><span>TIME</span></div>
            <div><b>${e.discoveries}</b><span>NEW SPECIES</span></div>
          </div>
          ${i.length?`<div class="results-achievements">
            <span class="results-label">ACHIEVEMENTS UNLOCKED</span>
            <div class="results-achievement-grid">
              ${i.map(e=>`<div class="results-achievement tier-${e.tier}"><span>${e.glyph}</span><div><b>${$(e.name)}</b><small>${$(e.desc)}</small></div></div>`).join(``)}
            </div>
          </div>`:``}
          <div class="results-lower">
            <div class="results-build">
              <span class="results-label">TOP WEAPONS</span>
              ${r.length?r.map((e,t)=>`<div class="result-weapon"><span>0${t+1}</span><b>${$(e.name)}</b><em>${e.kills} KILLS</em></div>`).join(``):`<p class="muted">No weapon telemetry.</p>`}
            </div>
            <div class="results-cores">
              <span class="results-label">SALVAGE</span>
              <b>◈ ${s(e.cores)}</b>
              <p>CORES BANKED</p>
              <button class="primary-btn" data-action="restart">REDEPLOY</button>
              <button class="ghost-wide" data-action="menu">RETURN TO COMMAND</button>
            </div>
          </div>
        </div>
      </div>`;this.setView(`results`,a,`results`)}showArsenalOverlay(e,t){this.arsenalReturn=this.pauseInfo&&this.view===`pause`?`pause`:`game`;let n=`
      <div class="screen overlay-screen" style="--accent:#5fb8ff">
        <div class="overlay-panel">
          <header class="overlay-head">
            <div><p class="eyebrow">FIELD LOADOUT</p><h2>ARSENAL</h2></div>
            <button class="back-btn" data-action="close-arsenal">← ${this.arsenalReturn===`pause`?`PAUSE`:`RESUME`}</button>
          </header>
          <p class="overlay-lede">Select any unlocked weapon. The hive is paused.</p>
          <div class="pick-grid">
            ${e.map((e,n)=>{let r=re.find(t=>t.id===e.id),i=this.save().equippedSkin?me[this.save().equippedSkin]??null:null;return`
              <button class="pick-card ${e.id===t?`active`:``}" data-action="equip" data-id="${e.id}" style="--c:${e.color}">
                ${r?`<span class="pick-art">${ip(r,i,`pick`)}</span>`:``}
                <span class="pick-index">${n+1<=9?n+1:`·`}</span>
                <span class="pick-name">${$(e.name)}</span>
                <span class="pick-class">${$(e.className)} · ${$(e.rarity.toUpperCase())}</span>
                <span class="pick-mechanic">${$(e.mechanic)}</span>
                <span class="pick-state">${e.id===t?`EQUIPPED`:`EQUIP`}</span>
              </button>`}).join(``)}
          </div>
        </div>
      </div>`;this.setView(`arsenal-overlay`,n,`overlay`)}openBeastDetail(e){let t=this.save(),n=Fe.find(t=>t.id===e),r=Le.find(t=>t.id===e),i=!!t.seen[e],a=``,o=``;if(n){o=`<span>${i?$(n.element.name.toUpperCase()):`UNKNOWN`} · TIER ${n.archetype.tier}</span><h3>${i?$(n.name):`UNREGISTERED SIGNATURE`}</h3><p>${i?$(n.archetype.role.toUpperCase()):`NO TELEMETRY`}</p>`;let e=tp(n.archetype.id,n.element.id,n.element.css,n.element.glow,i);a=i?`<div class="modal-portrait">${e}</div><p class="modal-desc">${$(n.blurb)}</p>
           <div class="modal-stats">
             <div><span>HEALTH</span><b>${n.hp}</b></div>
             <div><span>SPEED</span><b>${n.speed.toFixed(1)}</b></div>
             <div><span>DAMAGE</span><b>${n.damage}</b></div>
             <div><span>THREAT</span><b>${n.threat}/10</b></div>
           </div>
           <div class="modal-note"><span>TACTICAL</span><p>${$(n.tell)}</p></div>
           <div class="modal-note"><span>FIRST CONTACT</span><p>Sector ${n.firstLevel} and deeper. ${$(n.element.blurb)}</p></div>
           <div class="modal-elite">Elite mutations: <b>ALPHA</b> (+110% HP, +25% damage) and <b>APEX</b> (+240% HP, +55% damage, aura).</div>`:`<p class="modal-desc">This signature has not been registered. Encounter it in the hive to unlock its telemetry.</p>`}else if(r){let e=Ne[r.element],t=tp(`brute`,r.element,e.css,e.glow,i,r.pattern);o=`<span>THREAT OMEGA · ${i?$(e.name.toUpperCase()):`CLASSIFIED`}</span><h3>${i?$(r.name):`NAMED ENTITY`}</h3><p>${i?$(r.title):`NO TELEMETRY`}</p>`,a=i?`<div class="modal-portrait">${t}</div><p class="modal-desc">${$(r.desc)}</p>
           <div class="modal-stats">
             <div><span>FIRST THRONE</span><b>S${r.level}</b></div>
             <div><span>ELEMENT</span><b>${$(e.name)}</b></div>
             <div><span>THREAT</span><b>OMEGA</b></div>
             <div><span>HP MULT</span><b>×${r.hpMult.toFixed(2)}</b></div>
           </div>
           <div class="modal-note"><span>GIMMICK</span><p>${$(r.gimmick)}</p></div>
           <div class="modal-elite">Boss kills guarantee a full resupply.</div>`:`<p class="modal-desc">This named entity is still out there. Survive until its sector and it will introduce itself.</p>`}let s=document.createElement(`div`);s.className=`modal-layer`,s.setAttribute(`role`,`dialog`),s.setAttribute(`aria-modal`,`true`),s.innerHTML=`
      <div class="modal-backdrop" data-action="close-modal"></div>
      <div class="modal" style="--c:${i?n?.element.css??Ne[r?.element??`ferrite`].css:`#6b7b8e`}">
        <button class="modal-close" data-action="close-modal" aria-label="Close entry">✕</button>
        <div class="modal-head">${o}</div>
        <div class="modal-body">${a}</div>
      </div>`,this.root.appendChild(s)}handleClick=e=>{let t=e.target.closest(`[data-action]`);if(!t)return;let n=t.dataset.action;if(n)switch(n!==`weapon-menu`&&n!==`start-weapon`&&(this.weaponMenuOpen=!1),n){case`weapon-menu`:this.weaponMenuOpen=!this.weaponMenuOpen,this.showMenu();break;case`mode`:{let e=t.dataset.mode;e&&M[e]&&(this.selectedMode=e,this.showMenu());break}case`deploy`:this.actions.start(this.selectedMode,this.validStartWeapon(),this.selectedMode===`range`?1:this.selectedSector);break;case`nav`:{let e=t.dataset.view;this.navigate(e);break}case`back`:this.back();break;case`beast`:{let e=t.dataset.id;e&&this.openBeastDetail(e);break}case`close-modal`:this.root.querySelector(`.modal-layer`)?.remove();break;case`filter-element`:{let e=t.dataset.element;if(e){this.bestiaryElement=e;for(let e of this.root.querySelectorAll(`.chip`))e.classList.remove(`active`);t.classList.add(`active`),this.applyBestiaryFilter()}break}case`buy`:{let e=t.dataset.id;e&&(this.actions.buyUpgrade(e),this.showArmory());break}case`resume`:this.actions.resume();break;case`restart`:this.actions.restart();break;case`menu`:this.actions.toMenu();break;case`choose-perk`:{let e=t.dataset.id,n=this.cardChoices.find(t=>t.id===e);n&&this.actions.choosePerk(n);break}case`skip-perk`:this.actions.skipPerk();break;case`open-arsenal`:this.pauseInfo&&this.showArsenalOverlay(this.actions.getWeapons(),this.getEquipped());break;case`pause-settings`:this.showSettings(`pause`);break;case`help`:this.showHelp();break;case`close-arsenal`:this.closeArsenal();break;case`equip`:{let e=t.dataset.id;if(e){if(this.actions.equipWeapon(e),this.pauseInfo){let t=this.actions.getWeapons().find(t=>t.id===e);t&&(this.pauseInfo.weapon=t.name,this.pauseInfo.weaponId=e)}for(let e of this.root.querySelectorAll(`.pick-card`)){e.classList.remove(`active`);let t=e.querySelector(`.pick-state`);t&&(t.textContent=`EQUIP`)}t.classList.add(`active`);let n=t.querySelector(`.pick-state`);n&&(n.textContent=`EQUIPPED`)}break}case`reset-save`:this.resetArmed?(this.resetArmed=!1,this.actions.resetProgress(),this.showMenu()):(this.resetArmed=!0,t.textContent=`CONFIRM WIPE — CLICK AGAIN`);break;case`abandon`:this.actions.toMenu();break;case`start-weapon`:{let e=t.dataset.id;e&&(this.selectedWeapon=e,this.weaponMenuOpen=!1,this.showMenu());break}case`sector`:{let e=Number(t.dataset.sector),n=Math.min(ee(this.selectedMode),Math.max(1,this.save().maxSector));Number.isFinite(e)&&e>=1&&e<=n&&(this.selectedSector=e,this.showMenu());break}case`equip-skin`:{let e=t.dataset.id??``;this.actions.equipSkin(e),this.showArsenal();break}case`cheat`:{let e=t.dataset.id;e&&(this.actions.cheat(e),this.showCheats());break}case`open-crate`:{if(this.spinning)break;let e=this.actions.openCrate();if(!e.ok){this.crateResult=e,this.batchResult=null,this.showVault();break}this.beginCrateSpin(e);break}case`open-crate-batch`:{if(this.spinning)break;let e=Number(t.dataset.count);if(!Number.isFinite(e)||e<=1)break;this.batchResult=this.actions.openCrates(e),this.crateResult=null,this.showVault(),requestAnimationFrame(()=>this.focusVaultResult());break}case`dev-lock`:this.actions.clearCheats(),this.devUnlocked=!1,this.devReturn===`pause`&&this.pauseInfo?this.showPause(this.pauseInfo):this.showMenu()}};closeArsenal(){this.arsenalReturn===`pause`&&this.pauseInfo?this.showPause(this.pauseInfo):this.actions.resume()}back(){let e=this.root.querySelector(`.modal-layer`);e?e.remove():this.view===`pause`?this.actions.resume():this.view===`cheats`&&this.devReturn===`pause`&&this.pauseInfo||this.view===`settings`&&this.returnView===`pause`&&this.pauseInfo||this.view===`help`&&this.helpReturn===`pause`&&this.pauseInfo?this.showPause(this.pauseInfo):this.view===`arsenal-overlay`?this.closeArsenal():this.showMenu()}navigate(e){e===`bestiary`?this.showBestiary():e===`arsenal`?this.showArsenal():e===`armory`?this.showArmory():e===`help`?this.showHelp():e===`settings`?this.showSettings(`menu`):e===`records`?this.showRecords():e===`achievements`?this.showAchievements():e===`vault`?(this.cancelCrateSpin(),this.showVault()):e===`dev`?(this.devReturn=`menu`,this.showDevGate()):e===`cheats`?(this.devReturn=this.view===`pause`?`pause`:`menu`,this.showCheats()):this.showMenu()}handleSubmit=e=>{e.target.matches(`[data-dev-form]`)&&(e.preventDefault(),this.tryDevCode())};handleHover=e=>{let t=e.target.closest(`button, .mode-card`);t&&t.classList.add(`hovered`)};handleInput=e=>{let t=e.target;t.matches(`[data-search]`)?this.applyBestiaryFilter():t.matches(`[data-setting]`)&&this.updateSetting(t)};handleChange=e=>{let t=e.target;t.matches(`[data-setting]`)&&this.updateSetting(t)};updateSetting(e){let t=e.dataset.setting;if(!t)return;let n={...this.save().settings};t===`sensitivity`?n.sensitivity=Number(e.value):t===`fov`?n.fov=Number(e.value):t===`volume`?n.volume=Number(e.value):t===`quality`?n.quality=e.value:t===`invertY`?n.invertY=e.checked:t===`muted`?n.muted=e.checked:t===`shake`?n.shake=e.checked:t===`damageNumbers`?n.damageNumbers=e.checked:t===`crosshair`&&(n.crosshair=e.value),this.settings=n,this.actions.saveSettings(n);let r=this.root.querySelector(`[data-value="${t}"]`);r&&(r.textContent=t===`volume`?String(Math.round(n.volume*100)):t===`sensitivity`?n.sensitivity.toFixed(2):String(n.fov))}applyBestiaryFilter(){let e=(this.root.querySelector(`[data-search]`)?.value??``).trim().toLowerCase(),t=0;for(let n of this.root.querySelectorAll(`[data-beast-card]`)){let r=n.dataset.element,i=n.dataset.name??``,a=this.bestiaryElement===`all`||r===this.bestiaryElement,o=e.length===0||i.includes(e),s=!a||!o;n.classList.toggle(`hidden`,s),s||(t+=1)}}handleKey(e){if(this.view===`menu`&&this.weaponMenuOpen&&e.code===`Escape`)e.stopPropagation(),this.closeWeaponMenu();else if(this.view===`cards`){if(e.code===`Digit1`||e.code===`Digit2`||e.code===`Digit3`){let t=Number(e.code.slice(-1))-1,n=this.cardChoices[t];n&&this.actions.choosePerk(n)}else e.code===`KeyX`&&this.actions.skipPerk()}else(this.view===`bestiary`||this.view===`arsenal`||this.view===`armory`||this.view===`records`||this.view===`vault`||this.view===`help`||this.view===`settings`)&&e.code===`Escape`&&(e.stopPropagation(),this.back())}};function mp(e){return`#${e.toString(16).padStart(6,`0`)}`}function hp(e){return e}var gp=class{save;audio=new u;input;hud;screens;engine;director;state=`menu`;perkStacks={};lastMode=`onslaught`;lastWeapon=`m7`;lastSector=1;lastFrame=performance.now();deathTimer=0;achievementCheckTimer=0;achievementBaseline=new Set;cheatNotice=``;constructor(e,t){this.save=b(),this.input=new d(e),this.input.bind(),this.hud=new Kf(t);let n=document.createElement(`div`);n.className=`overlay`,document.body.appendChild(n),this.screens=new pp(n,{start:(e,t,n)=>this.startRun(e,t,n),resume:()=>this.resume(),restart:()=>this.startRun(this.lastMode,this.lastWeapon,this.lastSector),toMenu:()=>this.toMenu(),choosePerk:e=>this.choosePerk(e),skipPerk:()=>this.skipPerk(),equipWeapon:e=>this.equipWeapon(e),buyUpgrade:e=>this.buyUpgrade(e),openCrate:()=>this.openCrate(),openCrates:e=>this.openCrates(e),equipSkin:e=>this.equipSkin(e),saveSettings:e=>this.saveSettings(e),resetProgress:()=>this.resetProgress(),cheat:e=>this.applyCheat(e),clearCheats:()=>this.clearCheats(),getCheats:()=>this.cheatState(),getWeapons:()=>this.weaponChoices()},()=>this.save,()=>this.engine.currentWeapon?.id??`m7`);let r={damageNumber:(e,t,n)=>{this.save.settings.damageNumbers&&this.hud.damageNumber(e,t,n)},hitmarker:(e,t)=>this.hud.hitmarker(e,t),killFeed:(e,t)=>this.hud.killFeed(e,t),toast:(e,t)=>this.hud.toast(e,t),banner:(e,t,n)=>this.hud.banner(e,t,n),playerDeath:()=>this.onPlayerDeath(),bossSpawn:()=>void 0,bossDefeat:()=>void 0,discovery:e=>this.hud.toast(e,`discovery`),pickup:(e,t)=>this.hud.toast(e,`pickup`),damageFlash:e=>this.hud.damageFlash(e),strikeFlash:()=>this.hud.strikeFlash()};this.engine=new Wf(e,this.audio,this.input,this.save,this.save.settings,r),this.director=new We(this.engine,{onWaveClear:e=>this.onWaveClear(e),onSectorStart:()=>void 0,onBossWave:()=>void 0,onRunComplete:()=>this.finishRun(!0)}),this.input.onLockChange=e=>{!e&&this.state===`playing`&&this.pause()},this.input.onKeyDown=e=>this.handleKey(e),this.audio.setVolume(this.save.settings.volume),this.audio.setMuted(this.save.settings.muted),this.hud.setCrosshairColor(this.save.settings.crosshair),this.screens.showMenu(),this.hud.hide(),document.getElementById(`boot`)?.classList.add(`boot-done`),window.setTimeout(()=>document.getElementById(`boot`)?.remove(),500),window.addEventListener(`visibilitychange`,()=>{document.hidden&&this.state===`playing`&&this.pause()}),requestAnimationFrame(this.loop)}loop=e=>{requestAnimationFrame(this.loop);let t=Math.min(.05,Math.max(0,(e-this.lastFrame)/1e3));this.lastFrame=e,this.state===`playing`||this.state===`dying`?(this.engine.update(t),this.state===`playing`&&this.director.update(t)):this.engine.update(t),this.state!==`menu`&&this.state!==`results`&&this.hud.update(this.engine,this.director,t),(this.state===`playing`||this.state===`dying`)&&(this.achievementCheckTimer-=t,this.achievementCheckTimer<=0&&(this.achievementCheckTimer=.5,this.checkAchievements())),this.state===`dying`&&this.deathTimer>0&&(this.deathTimer-=t,this.deathTimer<=0&&this.finishRun(!1)),this.input.endFrame()};startRun(e,t,n=1){this.achievementBaseline=new Set(Object.keys(this.save.achievements)),this.audio.init(),this.save.settings={...this.save.settings},this.audio.setVolume(this.save.settings.volume),this.audio.setMuted(this.save.settings.muted),this.lastMode=e,this.lastWeapon=t;let r=ee(e),i=Math.min(r,Math.max(1,Math.floor(n))),a=Math.min(r,Math.max(1,this.save.maxSector));this.lastSector=e===`range`?1:Math.min(i,a),this.perkStacks={};let o=A(this.perkStacks,this.save.meta);this.engine.mods=o,this.screens.hide(),this.hud.reset(),this.hud.show(),this.hud.setCrosshairColor(this.save.settings.crosshair),this.engine.applySettings(this.save.settings),this.engine.beginRun(e,o,t,this.save),this.engine.player.perks=this.perkStacks,this.engine.setPaused(!1),this.director.start(e,this.lastSector),this.state=`playing`,this.deathTimer=0,this.input.clear(),this.input.lockEnabled=!0,this.input.requestLock()}applyPerkStacks(){let e=A(this.perkStacks,this.save.meta);this.engine.mods=e,this.engine.player.applyMods(e),this.engine.player.perks=this.perkStacks,e.guardian&&this.engine.ensureGuardian()}onWaveClear(e){if(e.wave>=e.wavesPerSector&&this.engine.sectorDamageTaken<=0&&this.engine.player.dotDamage<=0&&this.unlockAchievement(`flawless-sector`),this.checkAchievements(),e.isFinal){this.finishRun(!0);return}this.state=`cards`,this.engine.clearTransientCombat(),this.engine.setPaused(!0),this.input.lockEnabled=!1,this.input.exitLock(),this.audio.card(),x(this.save);let t=k(this.perkStacks),n={sector:e.sector,wave:e.wave,boss:e.boss,bonus:e.bonus,isFinal:e.isFinal,modifier:e.modifier?.name??null,stacks:{...this.perkStacks},cores:e.cores};this.screens.showCards(t,n)}choosePerk(e){this.state===`cards`&&(this.perkStacks[e.id]=(this.perkStacks[e.id]??0)+1,this.applyPerkStacks(),this.hud.toast(`AUGMENT INSTALLED — ${e.name.toUpperCase()}`,`perk`),this.audio.levelUp(),this.leaveCards())}skipPerk(){this.state===`cards`&&(this.engine.runCores+=30,this.hud.toast(`AUGMENT SKIPPED — +30 CORES`,`perk`),this.leaveCards())}leaveCards(){this.screens.hide(),this.engine.setPaused(!1),this.state=`playing`,this.director.advance(),this.state===`playing`&&(this.input.lockEnabled=!0,this.input.requestLock())}pause(){this.state===`playing`&&(this.state=`paused`,this.engine.setPaused(!0),this.input.lockEnabled=!1,this.input.exitLock(),this.audio.ui(`back`),x(this.save),this.screens.showPause(this.pauseInfo()))}pauseInfo(){let e=E.filter(e=>(this.perkStacks[e.id]??0)>0).map(e=>({name:e.name,rarity:e.rarity,stacks:this.perkStacks[e.id]??0})),t=this.engine.currentWeapon;return{mode:this.engine.mode,sector:this.director.sector,wave:this.director.wave,theme:this.engine.themeName,score:this.engine.score,perks:e,relics:this.engine.activeRelicLabels,weapon:t?.name??`M7 SIDEARM`,weaponId:t?.id??`m7`}}resume(){(this.state===`paused`||this.state===`arsenal`)&&(this.audio.init(),this.screens.hide(),this.engine.setPaused(!1),this.state=`playing`,this.input.lockEnabled=!0,this.input.clear(),this.input.requestLock())}openArsenal(){this.state===`playing`&&(this.state=`arsenal`,this.engine.setPaused(!0),this.input.lockEnabled=!1,this.input.exitLock(),this.screens.showArsenalOverlay(this.weaponChoices(),this.engine.currentWeapon?.id??`m7`))}equipWeapon(e){this.engine.player.equip(e),this.audio.ui(`click`)}weaponChoices(){return this.engine.player.weapons.map(e=>({id:e.def.id,name:e.def.name,className:e.def.className,rarity:e.def.rarity,mechanic:e.def.mechanic,color:`#${e.def.accent.toString(16).padStart(6,`0`)}`}))}onPlayerDeath(){this.state===`playing`&&(this.state=`dying`,this.deathTimer=1.4,this.input.lockEnabled=!1,this.input.exitLock(),this.hud.banner(`SIGNAL LOST`,`THE HIVE KEEPS THE BODY`,`boss`))}finishRun(e){if(this.state===`results`)return;let t=this.achievementBaseline;this.deathTimer=0,this.director.stop(),this.state=`results`,this.engine.setPaused(!0),this.input.lockEnabled=!1,this.input.exitLock(),this.audio.setPaused(!1);let n=this.engine.mode,r=N(n),i=this.save.best[n]?.score??0,a=this.engine.shotsFired>0?this.engine.hits/this.engine.shotsFired*100:0,o=Math.max(0,Math.round((this.engine.runCores+(e?300:0)+this.engine.score*.012)*r.creditMult)),s=Math.round(o*w(this.save));this.rememberLastSelection(),this.save.totals.bestCombo=Math.max(this.save.totals.bestCombo,this.engine.maxCombo),T(this.save,{mode:n,score:Math.round(this.engine.score),sector:this.engine.sector,wave:this.director.wave,kills:this.engine.kills,headshots:this.engine.headshotKills,bosses:this.engine.bossKills,time:this.engine.runTime,date:Date.now(),victory:e,discoveries:this.engine.discoveries},o),e&&this.unlockAchievement(`hive-breaker`),this.checkAchievements();let c=Object.keys(this.save.achievements).filter(e=>!t.has(e)).map(e=>ke[e]).filter(e=>!!e).map(e=>({name:e.name,desc:e.desc,tier:e.tier,glyph:e.glyph})),l=Object.entries(this.engine.runWeaponKills).map(([e,t])=>({name:ie[e]?.name??e,kills:t})).sort((e,t)=>t.kills-e.kills),u={victory:e,mode:n,score:Math.round(this.engine.score),sector:this.engine.sector,wave:this.director.wave,kills:this.engine.kills,headshots:this.engine.headshotKills,bosses:this.engine.bossKills,time:this.engine.runTime,discoveries:this.engine.discoveries,maxCombo:this.engine.maxCombo,accuracy:a,cores:s,bestScore:i,killsByWeapon:l,achievements:c};this.hud.hide(),this.screens.showResults(u),e&&this.audio.levelUp(),x(this.save)}toMenu(){this.director.stop(),this.screens.hide(),this.hud.hide(),this.engine.setPaused(!1),this.engine.startAttract(),this.state=`menu`,this.input.lockEnabled=!1,this.input.exitLock(),this.lastMode=this.engine.mode,this.rememberLastSelection(),this.screens.showMenu(),x(this.save)}rememberLastSelection(){let e=this.engine.currentWeapon?.id;if(e&&(this.save.lastWeapon=e,this.screens.selectedWeapon=e),this.engine.mode!==`range`){let e=Math.max(1,Math.floor(this.engine.sector));this.save.lastSector=e,this.screens.selectedSector=e}}cheatState(){return{god:this.engine.cheatGod,infiniteAmmo:this.engine.cheatInfiniteAmmo,oneHit:this.engine.cheatOneHit,inRun:this.state===`playing`||this.state===`paused`||this.state===`arsenal`||this.state===`cards`,notice:this.cheatNotice}}clearCheats(){this.engine.cheatGod=!1,this.engine.cheatInfiniteAmmo=!1,this.engine.cheatOneHit=!1,this.cheatNotice=``}applyCheat(e){switch(this.audio.ui(`click`),this.cheatNotice=``,e){case`god`:this.engine.cheatGod=!this.engine.cheatGod,this.cheatNotice=`GOD MODE ${this.engine.cheatGod?`ENABLED`:`DISABLED`}`;break;case`infinite-ammo`:this.engine.cheatInfiniteAmmo=!this.engine.cheatInfiniteAmmo,this.engine.cheatInfiniteAmmo&&this.engine.cheatFillAmmo(),this.cheatNotice=`INFINITE AMMO ${this.engine.cheatInfiniteAmmo?`ENABLED`:`DISABLED`}`;break;case`one-hit`:this.engine.cheatOneHit=!this.engine.cheatOneHit,this.cheatNotice=`ONE-HIT KILL ${this.engine.cheatOneHit?`ENABLED`:`DISABLED`}`;break;case`give-weapons`:if(!this.cheatState().inRun)return;this.engine.cheatGrantAllWeapons(),this.cheatNotice=`FULL ARSENAL GRANTED`;break;case`refill-ammo`:if(!this.cheatState().inRun)return;this.engine.cheatFillAmmo(),this.hud.toast(`ALL AMMUNITION RESTORED`,`pickup`),this.cheatNotice=`FULL RESUPPLY APPLIED`;break;case`heal`:if(!this.cheatState().inRun)return;this.engine.cheatHeal(),this.hud.toast(`OPERATOR RESTORED`,`pickup`),this.cheatNotice=`OPERATOR RESTORED`;break;case`kill-all`:if(!this.cheatState().inRun)return;this.engine.cheatKillAll(),this.hud.toast(`HOSTILES PURGED`,`kill`),this.cheatNotice=`HOSTILES PURGED`;break;case`max-armory`:for(let e of f)this.save.meta[e.id]=e.costs.length;this.cheatState().inRun&&this.applyPerkStacks(),x(this.save),this.cheatNotice=`ARMORY MAXED`;break;case`unlock-bestiary`:for(let e of[...Fe,...Le])C(this.save,e.id);x(this.save),this.cheatNotice=`BESTIARY COMPLETE`;break;case`add-cores`:this.save.cores+=1e4,x(this.save),this.cheatNotice=`10,000 CORES GRANTED`}}checkAchievements(){let e=this.engine,t=this.save,n=Object.keys(t.seen).length,r=Te(t),i={"first-blood":e.kills>=1,"hundred-club":e.kills>=100,headhunter:e.headshotKills>=25,"chain-reaction":e.maxCombo>=25,"scope-creep":e.scopedKills>=10,"throne-breaker":e.bossKills>=1,"throne-audit":e.bossKills>=10,"endless-answer":e.mode===`onslaught`&&e.sector>=15,"descent-1":e.sector>=5,"descent-2":e.sector>=10,"descent-3":e.sector>=15,"field-notes":n>=25,xenographer:n>=75,"complete-archive":n>=Re,"armory-raid":r>=10,"full-loadout":r>=re.length,"core-protocol":t.cores>=1e3,"ten-lives":t.totals.runs>=10};for(let[e,t]of Object.entries(i))t&&this.unlockAchievement(e)}unlockAchievement(e){if(this.save.achievements[e])return;let t=ke[e];t&&(this.save.achievements[e]=Date.now(),x(this.save),this.hud.banner(`ACHIEVEMENT UNLOCKED`,t.name,`achievement`),this.hud.toast(`ACHIEVEMENT — ${t.name}`,`achievement`),this.audio.levelUp())}buyUpgrade(e){let t=p(e),n=this.save.meta[e];if(n>=t.costs.length)return;let r=t.costs[n]??0;this.save.cores<r||(this.save.cores-=r,this.save.meta[e]=n+1,this.audio.levelUp(),x(this.save))}commitCrate(e,t,n,r){this.save.cores=e.newBalance,this.save.crateOpens=e.crateOpens,e.weapon&&!e.duplicate&&(this.save.weaponDrops[e.weapon.id]=!0,t.push(e.weapon)),e.skin&&(e.skinDuplicate?r.push(e.skin):(this.save.skins[e.skin.id]=!0,this.save.equippedSkin=e.skin.id,this.engine.applySkin(e.skin.id),n.push(e.skin)))}openCrate(){this.audio.init();let e=Oe(this.save);if(!e.ok)return this.audio.ui(`back`),e;let t=[],n=[];return this.commitCrate(e,t,n,[]),x(this.save),t.length>0||n.length>0?this.audio.levelUp():this.audio.pickup(),this.checkAchievements(),{...e,newBalance:this.save.cores,crateOpens:this.save.crateOpens}}openCrates(e){this.audio.init();let t=[],n=[],r=[],i=[],a=Math.max(1,Math.min(100,Math.floor(e)));if(this.save.cores<240*a)return{count:a,pulls:t,coresSpent:0,coresSalvaged:0,newWeapons:n,newSkins:r,duplicateSkins:i,newBalance:this.save.cores,crateOpens:this.save.crateOpens};for(let e=0;e<a;e+=1){let e=Oe(this.save);if(!e.ok)break;this.commitCrate(e,n,r,i),t.push(e)}return x(this.save),n.length>0||r.length>0?this.audio.levelUp():this.audio.pickup(),this.checkAchievements(),{count:t.length,pulls:t,coresSpent:t.length*240,coresSalvaged:t.reduce((e,t)=>e+t.salvage,0),newWeapons:n,newSkins:r,duplicateSkins:i,newBalance:this.save.cores,crateOpens:this.save.crateOpens}}equipSkin(e){this.save.equippedSkin=e&&me[e]?e:``,this.engine.applySkin(this.save.equippedSkin),x(this.save),this.audio.ui(`click`)}saveSettings(e){this.save.settings={...e},this.engine.applySettings(this.save.settings),this.audio.setVolume(e.volume),this.audio.setMuted(e.muted),this.hud.setCrosshairColor(e.crosshair),x(this.save)}resetProgress(){this.save=S(),this.engine.save=this.save,this.engine.applySettings(this.save.settings),this.audio.setVolume(this.save.settings.volume),this.audio.setMuted(this.save.settings.muted),this.director.stop(),this.engine.startAttract(),this.state=`menu`,this.screens.clearCrateState(),this.screens.showMenu(),this.hud.hide(),this.input.lockEnabled=!1,this.input.exitLock()}handleKey(e){e===`Tab`?this.state===`playing`?this.openArsenal():this.state===`arsenal`?this.resume():this.state===`paused`&&this.screens.view===`arsenal-overlay`&&this.screens.back():e===`Escape`&&(this.state===`playing`?this.pause():this.state===`arsenal`?this.resume():this.state===`paused`&&(this.screens.view===`pause`?this.resume():this.screens.back()))}};function _p(){let e=document.getElementById(`stage`),t=document.getElementById(`app`);if(e&&t)try{new gp(e,t)}catch(e){let t=document.getElementById(`boot`);t&&(t.innerHTML=`
        <div class="boot-error">
          <h1>VOIDBREAK</h1>
          <p>The arena failed to initialise. WebGL may be unavailable in this browser.</p>
          <code>${String(e)}</code>
        </div>`),console.error(e)}}_p();