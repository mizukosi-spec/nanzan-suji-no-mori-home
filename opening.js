/* Ver.1.2.5: opening screen only. Existing game state, saves and controls untouched. */
(() => {
'use strict';
if(document.getElementById('forest-opening'))return;
const script=document.currentScript;
const asset=new URL('opening-art.png',script.src||location.href).href;
const shell=document.getElementById('nanzanLessonApp')||document.body;
const style=document.createElement('style');
style.textContent=`
#forest-opening{position:fixed;inset:0;z-index:900;background:#103b30;overflow:auto;display:grid;place-items:center;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);overscroll-behavior:contain;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#forest-opening[hidden]{display:none!important}
html.forest-opening-active,html.forest-opening-active body{overflow:hidden!important}
#forest-opening .cover{position:relative;width:min(100%,calc((100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom))*941/1672));aspect-ratio:941/1672;max-width:941px;margin:auto}
#forest-opening .artwork{display:block;width:100%;height:100%;overflow:hidden}
#forest-opening .artwork img{display:block;width:100%;height:auto;pointer-events:none}
#forest-opening .menu{display:contents}
#forest-opening .hit{position:absolute;display:block;border:0;box-shadow:none;background:transparent!important;border-radius:6px;min-height:0;cursor:pointer;touch-action:manipulation;transform:none!important;outline-offset:-5px;color:transparent;font-size:0;padding:0}
#forest-opening .hit:hover{background:#fff3!important}
#forest-opening .hit:focus-visible{outline:3px solid #fff;box-shadow:inset 0 0 0 6px #183b2d}
#forest-opening .hit:active{background:#182d3c35!important}
#forest-opening .opening-version{position:absolute;bottom:1.3%;left:0;right:0;text-align:center;color:#fff7d5;font-weight:900;font-size:clamp(10px,2.8vh,15px);line-height:1.2;text-shadow:1px 1px #092d24;pointer-events:none}
#forest-opening .fallback{display:none;padding:18px;background:#fff7e5;color:#183840;text-align:center;max-width:400px;margin:auto;border:4px solid #d4a747;border-radius:16px}
#forest-opening .fallback button{display:block;width:100%;min-height:44px;margin:8px 0;color:#123629;background:#fff8e8;border:1px solid #a68b42}
#forest-opening.bad-image .cover{display:none}#forest-opening.bad-image .fallback{display:block}
@media(max-width:650px) and (orientation:portrait){#forest-opening .cover{min-width:min(100%,320px)}}
@media(orientation:landscape) and (min-width:480px){
 #forest-opening .cover{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(195px,.85fr);gap:clamp(14px,3vw,36px);align-items:center;width:min(94vw,calc((100dvh - 32px)*1.45),1120px);max-width:none;aspect-ratio:auto;padding:12px}
 #forest-opening .artwork{aspect-ratio:941/1052;height:auto;border:3px solid #dfb74f;border-radius:5px}
 #forest-opening .artwork img{width:100%;height:auto}
 #forest-opening .menu{display:grid;grid-template-columns:1fr 1fr;gap:clamp(6px,1.35vh,12px);align-items:stretch}
 #forest-opening .hit{position:static!important;width:100%!important;height:auto!important;min-height:clamp(44px,9.4vh,72px);grid-column:span 2;padding:5px 10px;font-size:clamp(18px,3.1vw,32px);font-weight:1000;line-height:1.18;color:#111b16;background:linear-gradient(#fffcf5,#f2dfb5)!important;border:3px solid #201f1a;border-radius:8px;box-shadow:inset 0 0 0 2px #fdf1ce,inset 0 0 0 4px #c89b54,0 3px 0 #090f0d;white-space:nowrap;}
 #forest-opening .hit[data-opening-action="start"]{background:linear-gradient(#fff0a1,#f9cf42,#d79b13)!important;box-shadow:inset 0 0 0 2px #fff4a6,inset 0 0 0 4px #af6f14,0 3px 0 #090f0d}
 #forest-opening .hit[data-opening-action="guide"],#forest-opening .hit[data-opening-action="settings"]{grid-column:span 1;font-size:clamp(16px,2.3vw,25px)}
 #forest-opening .hit:hover{filter:brightness(1.06)}
 #forest-opening .hit:focus-visible{outline:3px solid #fff;outline-offset:2px}
 #forest-opening .opening-version{position:static;grid-column:span 2;padding-top:5px;font-size:13px}
}
#forest-opening-guide{margin:auto;width:min(92vw,460px);max-height:85dvh;overflow:auto;background:#fff8e8;color:#183840;border:3px solid #c99d39;border-radius:18px;padding:20px;line-height:1.6;box-shadow:0 12px 36px #0008}
#forest-opening-guide::backdrop{background:#123d31bb}
#forest-opening-guide button{width:100%;min-height:44px;border:0;background:#17645b;color:white;padding:10px;border-radius:10px;font-weight:bold}
`;
document.head.append(style);
const root=document.createElement('section');
root.id='forest-opening';root.setAttribute('aria-label','南山 すうじの森 オープニング');root.setAttribute('role','region');
const cover=document.createElement('div');cover.className='cover';
const artWrap=document.createElement('div');artWrap.className='artwork';
const img=document.createElement('img');img.src=asset;img.alt='南山 すうじの森。計算の力で、森を育てよう！ みなみちゃんとやまちゃんが森を冒険している。';img.draggable=false;
img.addEventListener('error',()=>root.classList.add('bad-image'));artWrap.append(img);cover.append(artWrap);
const menuWrap=document.createElement('div');menuWrap.className='menu';cover.append(menuWrap);
const guide=document.createElement('dialog');guide.id='forest-opening-guide';guide.setAttribute('aria-labelledby','forest-opening-guide-title');
guide.innerHTML='<h2 id="forest-opening-guide-title">遊び方</h2><ol><li>たし算・ひき算・かけ算から選ぼう。</li><li>10・25・50・100マスから自分に合うコースを選ぼう。</li><li>数字キーまたは画面の数字ボタンで答えよう。Backspaceで訂正できるよ。</li><li>学習条件を達成するとモンスター・カード・施設を手に入れられるよ。仲間は正解1問につき1 XPで進化するよ。</li></ol><p>途中の練習は「つづきから」で再開できます。</p><button type="button">もどる</button>';
guide.querySelector('button').addEventListener('click',()=>guide.close());
guide.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Backspace'){e.preventDefault();guide.close()}});
const allowed=()=>!document.documentElement.dataset.schoolHolidayGate && (typeof window.nanzanLessonAllowed!=='function'||window.nanzanLessonAllowed())&&(typeof window.SchoolUpdateAllowed!=='function'||window.SchoolUpdateAllowed());
const previous=new Map();
function lock(){for(const el of shell.children){if(el===root||el===guide||el.tagName==='SCRIPT'||el.tagName==='DIALOG')continue;if('inert' in el&&!previous.has(el)){previous.set(el,el.inert);el.inert=true;}}}
function unlock(){for(const [el,old] of previous){el.inert=old;}previous.clear()}
function openGame(action){if(!allowed())return;try{if(action==='guide'){if(!guide.open)guide.showModal();return;}const fn={start:()=>home(),continue:()=>state.pending?resume():home(),load:()=>saveFilesPage(),settings:()=>settings()}[action];if(!fn)return;root.hidden=true;document.documentElement.classList.remove('forest-opening-active');unlock();fn();}catch(err){root.hidden=false;document.documentElement.classList.add('forest-opening-active');lock();console.error('Opening action:',err);}}
const menu=[['start','はじめから',6.9,63,86,7.7],['continue','つづきから',6.9,71.7,86,6.8],['load','記録を読みこむ',6.9,79.3,86,6.8],['guide','遊び方',7.5,86.8,42,7.2],['settings','設定',50.7,86.8,41.4,7.2]];
const fallback=document.createElement('div');fallback.className='fallback';fallback.innerHTML='<h2>南山 すうじの森</h2><p>計算の力で、森を育てよう！</p>';
for(const [action,label,x,y,w,h] of menu){const b=document.createElement('button');b.type='button';b.className='hit';b.textContent=label;b.setAttribute('aria-label',label);b.dataset.openingAction=action;b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';b.addEventListener('click',()=>openGame(action));menuWrap.append(b);const alt=document.createElement('button');alt.type='button';alt.textContent=label;alt.dataset.openingAction=action;alt.addEventListener('click',()=>openGame(action));fallback.append(alt);}
const version=document.createElement('div');version.className='opening-version';version.textContent='Ver.'+VERSION;menuWrap.append(version);
root.append(cover,fallback);shell.append(root,guide);document.documentElement.classList.add('forest-opening-active');lock();
if(shell!==document.body){const observer=new MutationObserver(()=>{if((shell.hidden||document.documentElement.dataset.schoolHolidayGate)&&guide.open)guide.close()});observer.observe(shell,{attributes:true,attributeFilter:['hidden','inert']});observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-school-holiday-gate']})}
window.addEventListener('keydown',e=>{if(root.hidden||!allowed()||guide.open)return;if(e.key==='Enter'&&(!e.target.closest?.('button')||!root.contains(e.target))){e.preventDefault();e.stopImmediatePropagation();openGame('start');return;}if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();const buttons=Array.from(root.querySelectorAll(root.classList.contains('bad-image')?'.fallback button':'.hit'));let i=buttons.indexOf(document.activeElement);const delta=e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1;buttons[(i<0?0:(i+delta+buttons.length)%buttons.length)]?.focus({preventScroll:true});return}if(/^\d$/.test(e.key)||e.key==='Backspace'||e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();}},true);
})();
