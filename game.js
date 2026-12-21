const $=id=>document.getElementById(id);
const YEAR_MS=600000; // 게임 속 1년 = 현실 10분
const jo=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c%28?a:b};
const ro=w=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c%28&&c%28!==8?"으로":"로"};
const FAM={
 common:{n:"평범한 집안",s:{hp:65,mp:20,money:35,fame:10,network:20},d:"작은 마을의 평범한 가정에서 태어났습니다.",i:"⚜"},
 noble:{n:"귀족 집안",s:{hp:55,mp:45,money:75,fame:45,network:55},d:"오래된 가문의 성에서 태어났습니다. 기대와 의무가 함께 주어졌습니다.",i:"♛"},
 poor:{n:"가난한 집안",s:{hp:75,mp:15,money:10,fame:5,network:10},d:"먹고살기 빠듯한 변두리 마을에서 태어났습니다.",i:"⚒"},
 orphan:{n:"고아",s:{hp:60,mp:30,money:15,fame:0,network:5},d:"왕국의 보호소 앞에서 발견되었습니다. 당신의 과거는 아무도 모릅니다.",i:"✦"}
};
const META={hp:["체력","♥"],mp:["마력","✧"],money:["돈","◈"],fame:["명성","♛"],network:["인맥","♧"]};
const NAMES=["리안","카이든","세라핀","볼튼","이솔데","그레이"];
const PATH={
 guild:{r:["길드 직원","길드 접수원","부 길드장","길드장"],w:[3,6,12,20],i:"✎",b:80,d:"잡일부터 시작해 접수원, 부 길드장, 길드장까지."},
 adv:{r:["E급 모험가","D급 모험가","C급 모험가","B급 모험가","A급 모험가","S급 모험가","X급 모험가"],w:[2,5,9,15,25,40,70],i:"⚔",b:100,d:"E급부터 X급까지, 실력으로 증명하는 길."},
 gang:{r:["뒷골목 조직원","뒷골목 간부","뒷골목 부대장","뒷골목 대장"],w:[3,7,14,25],i:"☠",b:75,d:"어둠 속에서 간부, 부대장, 대장으로 오른다."},
 knight:{r:["왕국 기사단 병사","왕국 기사단 부사관","왕국 기사단 부대장","왕국 기사단 대장"],w:[4,8,15,26],i:"♜",b:55,d:"병사에서 부사관, 부대장, 기사단 대장으로."}
};
// 자잘한 선택: [라벨, 설명, 증감]
const m=(a,t,x,c,p)=>({a,t,x,c,p});
const MIN=[
 m([3,8],"골목의 고양이","담벼락 아래에서 야윈 고양이가 당신을 빤히 쳐다봅니다.",[["먹이를 나눠준다","빵 한 조각을 건넨다.",{network:4,money:-2}],["쫓아낸다","내 것은 내가 지킨다.",{hp:1}],["가만히 지켜본다","눈빛이 이상하게 깊다.",{mp:3}]]),
 m([4,12],"장터 구경","시끌벅적한 장터에서 눈길을 끄는 것이 많습니다.",[["군것질을 한다","달콤한 꿀빵을 산다.",{hp:3,money:-3}],["짐 나르는 일을 돕는다","푼돈이라도 번다.",{money:4,hp:-2}],["이야기꾼의 말을 듣는다","먼 나라의 전설에 빠진다.",{mp:4,fame:1}]]),
 m([6,13],"친구와의 다툼","사소한 일로 친구와 말다툼이 벌어졌습니다.",[["먼저 사과한다","마음이 풀린다.",{network:5}],["맞서 싸운다","주먹이 오간다.",{hp:-4,fame:2}],["모른 척한다","서먹해진다.",{network:-3}]]),
 m([8,16],"비 오는 날","하루 종일 비가 쏟아집니다.",[["낡은 책을 읽는다","조용히 집중한다.",{mp:4}],["빗속을 달린다","온몸이 젖지만 개운하다.",{hp:4}],["지붕 수리를 돕는다","집안일을 거든다.",{money:3,hp:-1}]]),
 m([13,19],"축제의 밤","마을 축제가 열렸습니다.",[["수련 시합에 나선다","실력을 뽐낸다.",{fame:5,hp:-4}],["노점 일을 거든다","용돈을 번다.",{money:6}],["친구들과 춤춘다","웃음이 끊이지 않는다.",{network:6}]]),
 m([13,19],"수상한 상인","낯선 상인이 낡은 물건을 내밉니다.",[["물건을 산다","기묘한 기운이 느껴진다.",{money:-8,mp:6}],["흥정한다","값을 깎아 본다.",{money:3,network:-2}],["무시한다","그냥 지나친다.",{}]]),
 m([20,55],"술집의 소문","주점에서 흥미로운 소문이 들려옵니다.",[["소문을 수집한다","귀를 기울인다.",{network:5,money:-3}],["한 잔 돌린다","분위기를 띄운다.",{network:3,money:-4,fame:2}],["일찍 귀가한다","푹 쉰다.",{hp:4}]]),
 m([20,55],"낯선 의뢰인","낯선 이가 부탁을 해 옵니다.",[["수락한다","보수가 짭짤하다.",{money:9,hp:-3}],["정중히 거절한다","괜한 위험은 피한다.",{network:1}],["다른 사람을 소개한다","인연을 이어 준다.",{network:5,money:2}]]),
 m([22,60],"마을 축제 준비","축제 준비에 일손이 부족합니다.",[["기부한다","이름이 널리 알려진다.",{money:-8,fame:6}],["일손을 돕는다","땀을 흘리며 사람을 사귄다.",{hp:-2,network:6}],["불참한다","내 일이 먼저다.",{money:2}]]),
 m([25,70],"몸이 무거운 아침","하루가 시작되었지만 몸이 말을 듣지 않습니다.",[["푹 쉰다","하루를 통째로 쉰다.",{hp:6,money:-2}],["약초를 사 먹는다","쌉싸름한 약초차.",{hp:4,money:-4}],["참고 일한다","일은 해야 한다.",{money:6,hp:-5}]]),
 m([20,60],"오래된 책방","먼지 쌓인 책방에서 낡은 책 몇 권이 눈에 띕니다.",[["마도서를 산다","어려운 주문이 가득하다.",{mp:7,money:-6}],["역사서를 산다","옛 영웅의 이야기.",{fame:3,mp:2,money:-3}],["구경만 한다","책 냄새가 좋다.",{}]]),
 m([55,100],"손주뻘 아이들","동네 아이들이 몰려와 이야기를 졸라 댑니다.",[["옛이야기를 들려준다","아이들의 눈이 반짝인다.",{fame:3,network:4}],["용돈을 쥐여 준다","환호성이 터진다.",{money:-5,network:4}],["낮잠을 청한다","오늘은 쉬고 싶다.",{hp:3}]]),
 m([60,100],"무릎이 시린 날","날이 궂으니 옛 상처가 쑤십니다.",[["약을 달여 마신다","속이 편안해진다.",{hp:4,money:-4}],["가벼운 산책을 한다","천천히 걷는다.",{hp:2,mp:1}],["술 한잔 하며 회상한다","젊은 날이 스친다.",{fame:2,hp:-3}]]),
 m([63,72],"황혼의 선택","이제 무엇을 남길지 생각할 때가 되었습니다.",[["후대에게 지식을 전한다","경험을 다음 세대에 남긴다.",{mp:10,fame:20,network:15}],["고향에서 평온하게 지낸다","평범한 하루를 누린다.",{hp:12,network:10}],["마지막 여정을 떠난다","끝까지 새로운 세상으로.",{hp:-10,fame:25,money:-10}]]),
 m([18,100],"서류 더미","책상 위에 일이 산더미입니다.",[["밤새 정리한다","피곤하지만 인정받는다.",{hp:-3,fame:3,money:3}],["동료에게 나눈다","함께 처리한다.",{network:4,fame:-1}],["접수 줄을 줄인다","효율적으로 일한다.",{network:3}]],"guild"),
 m([18,100],"퀘스트 게시판","게시판에 새 의뢰가 붙었습니다.",[["고난도에 도전한다","위험하지만 보상이 크다.",{hp:-8,money:12,fame:6}],["안전한 채집을 한다","착실하게 번다.",{money:6,hp:-1}],["파티원을 모집한다","동료가 늘어난다.",{network:7}]],"adv"),
 m([18,100],"상납금 문제","윗선에서 상납금을 요구합니다.",[["상납한다","눈 밖에 나지 않는다.",{money:-8,network:4}],["일부를 빼돌린다","들키면 끝장이다.",{money:10,network:-6}],["약자를 지켜 준다","의리를 택한다.",{fame:4,money:-3,hp:-3}]],"gang"),
 m([18,100],"순찰 근무","성문 앞 순찰 당번입니다.",[["성실히 순찰한다","보는 눈이 많다.",{fame:3,hp:-2}],["몰래 쉰다","잠깐 눈을 붙인다.",{hp:3,fame:-2}],["민원을 해결해 준다","주민들이 고마워한다.",{network:4,fame:2}]],"knight")
];
// 중요한 선택(시간 정지): [라벨, 설명, 증감, 성공확률, 기록문, 콜백]
const FIX=[
 {id:"hero",age:15,hero:1,t:"A HERO'S MARK",h:"용사의 검이 울다",x:"당신의 손등에 증표가 빛납니다. 사람들은 마왕군에 맞설 용사를 기다려 왔습니다. 하지만 이 길을 걸어야 할 의무는 없습니다.",i:"⚔",c:[["용사의 사명을 받아들인다","마왕군과 맞서는 위험한 길.",{fame:35,mp:12,hp:-12},50,"용사의 사명을 받아들여 마왕군의 장군을 쓰러뜨렸고"],["평범한 삶을 택한다","검을 내려놓고 내 삶을 산다.",{network:8,hp:5},100,"용사의 증표를 봉인하고 자신의 삶을 택했고"]]},
 {id:"acad",age:16,t:"A TURNING POINT",h:"갈림길에 선 날",x:"왕도에서 온 전령이 재능 있는 젊은이를 찾고 있습니다. 지원에는 위험이 따릅니다.",i:"♜",c:[["왕립 마법학교에 도전한다","합격하면 인생이 크게 달라진다.",{mp:20,fame:18,money:-12},70,"왕립 마법학교에 합격하였고"],["마을에 남아 가족을 돕는다","안정적인 삶을 선택한다.",{hp:8,money:12,network:8},100,"고향에 남아 가족을 도왔고"]]},
 {id:"seal",age:27,t:"A RARE CHANCE",h:"숲속의 봉인",x:"숲에서 고대 유적을 발견했습니다. 강력한 마력이 느껴지지만 봉인을 건드리는 것은 위험합니다.",i:"☽",c:[["봉인을 풀어 탐사한다","큰 보물을 얻을 수도, 크게 다칠 수도 있다.",{mp:15,money:35,fame:15,hp:-12},55,"숲의 봉인을 풀고 고대 유적을 탐사하였고"],["발견을 길드에 알린다","위험을 나누고 보상 일부를 받는다.",{money:18,network:15,fame:8},100,"유적의 발견을 길드에 알렸고"]]},
 {id:"war",age:48,t:"THE KINGDOM",h:"왕국을 뒤흔든 소문",x:"왕국에 큰 혼란이 찾아왔습니다. 사람들은 당신의 경험과 힘을 필요로 합니다.",i:"♛",c:[["사람들을 모아 마을을 지킨다","위험을 감수하고 앞장선다.",{hp:-15,fame:25,network:18},60,"왕국의 혼란 속에서 마을을 지켜냈고"],["왕도에서 해결을 돕는다","정치와 외교의 무대에 선다.",{money:-10,fame:20,network:15},75,"왕도에서 혼란 수습을 도왔고"],["가족과 피신한다","소중한 사람들의 안전을 택한다.",{hp:10,network:5,fame:-5},100,"가족과 함께 혼란을 피했고"]]}
];
let S=null,last=performance.now();
const rec=t=>S.rec.push(Math.floor(S.age)+"세 "+t);
const label=()=>S.path?PATH[S.path].r[S.rank]:S.age<18?"성장기":"자유로운 몸";
const stage=a=>a<13?"유년기":a<18?"청소년기":a<35?"청년기":a<60?"장년기":"노년기";

$("beginBtn").onclick=startGame;
$("playerName").addEventListener("keydown",e=>{if(e.key==="Enter")startGame()});
$("pauseBtn").onclick=()=>{if(!S||S.major||S.ended)return;S.paused=!S.paused;setStatus()};
$("restartBtn").onclick=()=>{if(confirm("현재 인생을 끝내고 타이틀로 돌아갈까요?"))toTitle()};
$("speed").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(!S)return;S.speed=+b.dataset.sp;$("speed").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));setStatus()});
setInterval(tick,100);

function toTitle(){S=null;$("game").classList.add("hidden");$("intro").classList.remove("hidden");$("playerName").value="";$("playerName").placeholder="새로운 인생의 이름을 입력하세요";$("playerName").focus();$("changeLog").innerHTML='<p class="muted">아직 기록이 없습니다.</p>'}
function startGame(){
 const name=$("playerName").value.trim();
 if(!name){$("playerName").focus();$("playerName").placeholder="이름을 먼저 입력해 주세요";return}
 const keys=Object.keys(FAM),fam=keys[Math.floor(Math.random()*keys.length)],hero=Math.random()<0.01,s={...FAM[fam].s};
 if(hero){s.mp+=25;s.hp+=10;s.fame+=15}
 S={name,fam,hero,stats:s,age:0,speed:1,paused:false,major:true,ended:false,path:null,rank:0,merit:0,tried:[],postponed:false,done:{},rec:[],logs:[],minor:null,nextMinor:3,last:"",gaveS:false};
 last=performance.now();
 $("intro").classList.add("hidden");$("game").classList.remove("hidden");$("changeLog").innerHTML='<p class="muted">아직 기록이 없습니다.</p>';
 $("heroName").textContent=name;$("heroOrigin").textContent=FAM[fam].n+(hero?" · 용사":"");$("portrait").textContent=hero?"⚔":FAM[fam].i;
 $("speed").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.sp==="1"));
 render({});head();setStatus();
 show({type:hero?"A HERO IS BORN":"THE FIRST PAGE",title:`당신은 ${FAM[fam].n}에서 태어났습니다.`,text:FAM[fam].d+(hero?" 갓난아이의 손등에는 용사의 증표가 희미하게 빛납니다. 그러나 어떤 삶을 살지는 오롯이 당신의 몫입니다.":""),icon:hero?"⚔":FAM[fam].i,choices:[{l:"첫 울음을 터뜨린다 →",f:resume}]});
}
function show(o){
 $("eventType").textContent=o.type;$("eventTitle").textContent=o.title;$("eventText").textContent=o.text||"";
 $("scene").innerHTML=`<span>${o.icon||"✧"}</span>`;
 $("pauseNote").classList.toggle("hidden",!o.note);$("pauseNote").textContent=o.note||"";
 const box=$("choices");box.innerHTML="";
 (o.choices||[]).forEach(c=>{const b=document.createElement("button");b.className="choice"+(o.major?" important":"");
  b.innerHTML=`<b>${c.l}</b><small>${c.d||""}</small>${c.p!=null&&o.major?`<span class="chance">성공 ${c.p}% · 실패 ${100-c.p}%</span>`:""}`;
  b.onclick=c.f;box.appendChild(b)});
}
function setStatus(){
 if(!S)return;const st=$("status"),pb=$("pauseBtn");
 pb.disabled=S.major||S.ended;pb.textContent=S.paused&&!S.major?"▶ 계속하기":"Ⅱ 일시정지";
 st.textContent=S.ended?"● 인생 종료":S.major?"Ⅱ 시간 정지 · 선택 대기":S.paused?"Ⅱ 일시정지":`● ${S.speed}배속 진행 중`;
 st.classList.toggle("paused",S.major||S.paused);
}
function head(){
 const a=Math.floor(S.age);$("age").textContent=a+"세";$("yearFill").style.width=(S.age-a)*100+"%";
 $("career").textContent=label();$("chapter").textContent=stage(a);$("turnCount").textContent=`기록 ${S.rec.length}`;
}
function apply(d,title,res){
 const real={};
 for(const k in d){const cap=k==="money"?999:100,o=S.stats[k],n=Math.max(0,Math.min(cap,o+d[k]));S.stats[k]=n;real[k]=n-o}
 render(real);
 const ch=Object.entries(real).filter(([,v])=>v).map(([k,v])=>`${META[k][0]} <span class="${v>0?"plus":"minus"}">${v>0?"+":""}${v}</span>`).join(" · ");
 S.logs.unshift(`<p class="log-entry"><b>${title}</b>${res?` · ${res}`:""}<br>${ch||"변화 없음"}</p>`);
 $("changeLog").innerHTML=S.logs.slice(0,5).join("");
}
function render(delta){
 $("stats").innerHTML="";
 Object.keys(META).forEach(k=>{const v=S.stats[k],d=delta[k]||0,el=document.createElement("div");el.className="stat";
  el.innerHTML=`<div class="stat-head"><span>${META[k][1]} ${META[k][0]}</span><b>${v}${k==="money"?" G":""} <small class="${d>0?"plus":d<0?"minus":""}">${d>0?"+":""}${d||"—"}</small></b></div><div class="track"><div class="fill" style="width:${Math.min(100,k==="money"?v/10:v)}%"></div></div>`;
  $("stats").appendChild(el)});
}
function tick(){
 const now=performance.now(),dt=Math.min(now-last,500);last=now;
 if(!S||S.ended||S.paused||S.major)return;
 const before=Math.floor(S.age);S.age+=dt/YEAR_MS*S.speed;
 for(let y=before+1;y<=Math.floor(S.age);y++){yearEnd(y);if(S.ended)return}
 head();flow();
}
function yearEnd(a){
 const P=S.path&&PATH[S.path],d={hp:a<40?2:-(1+Math.floor((a-40)/12))};
 if(P){d.money=P.w[S.rank];S.merit+=1+(S.stats.fame+S.stats.network>90?1:0);if(S.path!=="guild")d.hp-=1}else if(a>=18)d.money=1;
 apply(d,`${a}세 한 해`,"연말 정산");
 if(checkHp())return;
 if(a>=100||(a>=70&&Math.random()<(a-69)*0.03))die("노화");
}
function checkHp(){
 if(S.ended||S.stats.hp>0)return S.ended;
 const p=S.path;die(p==="adv"||p==="knight"?"전투 중 입은 치명상":p==="gang"?"뒷골목 항쟁":"병환");return true;
}
function flow(){
 if(S.major)return;const a=S.age;
 for(const ev of FIX){if(S.done[ev.id]||a<ev.age||(ev.hero&&!S.hero))continue;S.done[ev.id]=1;return openMajor(ev)}
 if(!S.path&&((a>=18&&!S.postponed)||a>=20))return openCareer();
 if(checkPromo())return;
 if(!S.minor&&a>=S.nextMinor)openMinor();
}
function openMajor(ev){
 S.major=true;S.minor=null;setStatus();
 show({type:ev.t,title:ev.h,text:ev.x,icon:ev.i,major:1,note:"시간이 멈췄습니다. 이 선택은 당신의 인생을 크게 바꿀 수 있습니다.",choices:ev.c.map(c=>({l:c[0],d:c[1],p:c[3],f:()=>resolve(c)}))});
}
function resolve(c){
 const ok=Math.random()*100<c[3];let d={...c[2]};
 if(!ok){d={};for(const k in c[2])d[k]=Math.round(-Math.abs(c[2][k])*.45)}
 apply(d,c[0],ok?"성공":"실패");
 if(ok&&c[4])rec(c[4]);
 if(c[5])c[5](ok);
 result(ok,ok?"성공했습니다":"뜻대로 되지 않았습니다",ok?"새로운 길이 열렸습니다.":"그래도 인생은 계속됩니다.",resume);
}
function result(ok,title,text,next){show({type:"RESULT",title,text,icon:ok?"✦":"☽",choices:[{l:"다음으로 →",f:next}]})}
function resume(){S.major=false;S.minor=null;if(checkHp())return;head();setStatus();idle()}
function idle(){
 const P=S.path&&PATH[S.path];
 show({type:"TIME FLOWS",title:"흘러가는 시간",text:(S.last?`지난 선택: ${S.last}. `:"")+"시간은 멈추지 않습니다. 다음 사건을 기다립니다.",icon:P?P.i:"✧"});
}
function openCareer(){
 S.major=true;S.minor=null;setStatus();
 const ch=Object.keys(PATH).filter(k=>!S.tried.includes(k)).map(k=>{
  const P=PATH[k],f=S.fam;let p=P.b;
  if(k!=="adv"){if(f==="noble"&&(k==="guild"||k==="knight"))p+=k==="knight"?20:10;if((f==="poor"||f==="orphan")&&k==="gang")p+=10;if(S.hero)p+=10;p=Math.min(p,95)}
  return{l:P.r[0],d:P.d,p,f:()=>pick(k,p)}});
 if(S.age<20)ch.push({l:"아직 정하지 못했다",d:"20세까지 시간을 번다. 그때는 반드시 정해야 한다.",f:()=>{S.postponed=true;resume()}});
 show({type:"A CROSSROADS",title:S.age>=20?"더는 미룰 수 없는 날":"자신의 길을 고를 때",text:"어엿한 성인이 되었습니다. 앞으로 어떤 삶을 살아가시겠습니까?",icon:"⚔",major:1,note:"시간이 멈췄습니다. 늦어도 20세에는 자신의 길을 정해야 합니다.",choices:ch});
}
function pick(k,p){
 const P=PATH[k],n=P.r[0];
 if(Math.random()*100<p){
  S.path=k;S.rank=0;S.merit=0;rec(`${n}${ro(n)} 첫발을 내디뎠고`);apply({fame:3,network:4},n+" 입문","성공");
  result(true,`${n}의 길이 열렸습니다`,"새로운 삶이 시작됩니다.",resume);
 }else{
  S.tried.push(k);apply({fame:-2,money:-3},n+" 입문","실패");
  result(false,"문이 열리지 않았습니다","이번에는 인연이 닿지 않았습니다. 다른 길을 찾아봅시다.",openCareer);
 }
}
function checkPromo(){
 const P=S.path&&PATH[S.path];
 if(!P||S.rank>=P.r.length-1||S.merit<6+S.rank*3)return false;
 const nx=P.r[S.rank+1],p=Math.max(20,Math.min(90,Math.round(45+(S.stats.fame+S.stats.network)/6+(S.path==="adv"?(S.stats.mp+S.stats.hp)/8:0)-S.rank*5)));
 openMajor({t:"PROMOTION",h:"승급 심사",x:`${nx}${ro(nx)} 오를 기회가 찾아왔습니다. 지금 도전하시겠습니까?`,i:"♛",c:[
  [nx+" 심사에 도전한다","실패하면 쌓은 공적이 줄어든다.",{fame:8,network:4,money:-3},p,null,ok=>{if(ok){S.rank++;S.merit=0;rec(`${nx}${ro(nx)} 승급하였고`)}else S.merit=Math.floor(S.merit/2)}],
  ["공적을 더 쌓는다","몇 해 뒤 다시 기회가 온다.",{mp:2,hp:-1},100,null,()=>{S.merit-=3}]]});
 return true;
}
function openMinor(){
 let ev;
 if(S.path==="guild"&&S.rank>=2&&!S.gaveS){
  S.gaveS=true;const n=NAMES[Math.floor(Math.random()*NAMES.length)];
  ev={t:"빛나는 신인",x:`${n}${jo(n,"이라는","라는")} 신인 모험가가 시험을 통과했습니다. 압도적인 재능에 심사관들이 술렁이고, 등급 부여는 당신의 몫입니다.`,c:[["S등급을 부여한다","전례 없는 파격이다.",{fame:10,network:5,money:-3},`처음으로 ${n}에게 S등급을 부여하였고`],["B등급으로 시작시킨다","신중하게 키운다.",{network:6,fame:2}]]};
 }else{
  let pool=MIN.filter(e=>S.age>=e.a[0]&&S.age<=e.a[1]&&(!e.p||e.p===S.path));
  pool=[...pool,...pool.filter(e=>e.p)];
  if(!pool.length){S.nextMinor=S.age+1;return}
  ev=pool[Math.floor(Math.random()*pool.length)];
 }
 S.minor=ev;
 show({type:"SMALL CHOICE",title:ev.t,text:ev.x,icon:"✧",choices:ev.c.map(c=>({l:c[0],d:c[1],f:()=>minorPick(c)}))});
}
function minorPick(c){
 S.minor=null;S.nextMinor=S.age+.7+Math.random();S.last=c[0];
 apply(c[2],c[0],"선택");if(c[3])rec(c[3]);
 if(!checkHp())idle();
}
function die(c){
 S.ended=true;S.major=true;head();setStatus();
 const a=Math.floor(S.age),w=S.name;
 const text=`${w}${jo(w,"은","는")} ${S.hero?"용사의 증표를 타고난 ":""}${FAM[S.fam].n}에서 태어나${S.rec.length?" "+S.rec.join(", ")+",":""} ${a}세에 ${c}${ro(c)} 죽었다.`;
 show({type:"THE END",title:`${a}세, 이야기의 끝`,text,icon:"✦",note:`사망 나이 ${a}세 · 사망 사유 ${c} · 마지막 신분 ${label()}`,choices:[{l:"새로운 인생 →",f:toTitle}]});
}
