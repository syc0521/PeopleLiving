const $ = sel => document.querySelector(sel);
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const games = [
  {id:'town', title:'にんげんの街', lines:['にんげん','の街'], tag:'50年前の「ふつう」を、遊ぼう。', alt:'街を駆ける子どもたちと柴犬'},
  {id:'forest',title:'みどりの惑星',lines:['みどりの','惑星'],tag:'小さな森から、未来を育てよう。',alt:'森の川に集まる子鹿とウサギ、空を飛ぶカワセミ'},
  {id:'pond',title:'いきもの物語',lines:['いきもの','物語'],tag:'カエルの目で、夏を見てみよう。',alt:'夕暮れの池でホタルに出会うアマガエル'}
];
const topics = [
  {id:'town',date:'2076.12.17',alt:games[0].alt,
   title:'新作ゲーム『にんげんの街』が2070年に発売。50年前の街を舞台に、人間だけのまちづくりを楽しもう！'},
  {id:'sumika',date:'2076.12.10',alt:'Mintendo HOME みんなのすみかで家探し',
   title:'間取りも、日当たりも、先住生物との相性も。『みんなのすみか』を活用した住まい探しの新サービスを発表。民天堂が不動産事業に初参入。'},
  {id:'myco',date:'2076.11.28',alt:'MYCO WORLD 無料アップデート配信開始',
   title:'酵母菌「カンジダ・アルビカンス」がついにプレイアブルキャラクターに。『MYCO WORLD』の無料アップデートを配信開始。'}
];
const extra = {online:'Mintendo Online',interview:'開発者に訊きました',field:'いきもの図鑑'};
const news = [
 ['2076.12.17','ゲームソフト','『にんげんの街』のメインビジュアルを公開しました。','town'],
 ['2076.12.12','読みもの','「開発者に訊きました」第1回は『にんげんの街』を特集予定です。','interview'],
 ['2076.12.10','お知らせ','『みどりの惑星』の住宅設計プロジェクトを発表しました。','forest'],
 ['2076.11.28','サービス','『いきもの物語』の「いきもの図鑑」を準備中です。','field']
];
const image = (g,cls='')=>'<img class="'+cls+'" src="assets/'+g.id+'.webp" alt="'+g.alt+'">';
$('#tabs').innerHTML=games.map(g=>'<button aria-label="'+g.title+'">'+image(g)+'<span>'+g.title+'</span></button>').join('');
const articles = new Map(topics.map(t=>[t.id,t.id+'.html']));
function entry(id, cls, content) {
  if (articles.has(id)) {
    return `<a class="${cls}" href="${articles.get(id)}" target="_blank" rel="noopener" title="新しいタブで記事を開く">${content}</a>`;
  }
  return `<button class="${cls}" data-open="${id}">${content}</button>`;
}
$('#stories').innerHTML=topics.map((t,i)=>entry(t.id,'story',
  '<span class="thumb">'+image(t)+(i?'':'<span class="new">NEW</span>')+'</span><strong>'+t.title+'</strong><span class="date"><time>'+t.date+'</time><i>›</i></span>'
)).join('');
$('#newsList').innerHTML=news.map(([date,type,text,id])=>entry(id,'row',
  '<time>'+date+'</time><small>'+type+'</small><span>'+text+'</span>'+arrow
)).join('');
let current=0;
function select(n){
  current=(n+games.length)%games.length;
  const g=games[current];
  $('#hero').className='hero '+g.id;
  $('#keyart').src='assets/'+g.id+'.webp';
  $('#keyart').alt=g.alt;
  $('.cover').setAttribute('aria-label',g.title+'の詳細');
  $('.cover').dataset.open=$('.pitch .cta').dataset.open=g.id;
  $('#logo').innerHTML=g.lines.map(line=>'<span>'+[...line].map(c=>'<b>'+c+'</b>').join('')+'</span>').join('');
  $('#logo').setAttribute('aria-label',g.title);
  const [first, second] = g.tag.split('、');
  $('#tag').innerHTML = '<span>'+first+'、</span><span>'+second+'</span>';
  [...$('#tabs').children].forEach((b,i)=>b.setAttribute('aria-current',i===current));
}
[...$('#tabs').children].forEach((b,i)=>b.onclick=()=>select(i));
$('#prev').onclick=()=>select(current-1);
$('#next').onclick=()=>select(current+1);
select(0);
let touchX;
$('.cover').ontouchstart=e=>touchX=e.touches[0].clientX;
$('.cover').ontouchend=e=>{const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>50) select(current-Math.sign(dx))};
const dialog=$('#sheet'), body=$('#body');
const link=(id,title,art='')=>entry(id,'',art+title+arrow);
const list=(s)=>'<div class="links">'+s+'</div>';
const heading=t=>'<h2 id="panelTitle">'+t+'</h2>';
const gameList=games.map(g=>link(g.id,g.title,image(g))).join('');
const services=Object.entries(extra).map(([id,name])=>link(id,name)).join('');
const textPages={
  games:heading('ゲームソフト')+list(gameList),
  menu:heading('メニュー')+list(link('games','ゲームソフト')+['サービス','トピックス','更新情報'].map((x,i)=>'<a href="#'+['services','topics','updates'][i]+'">'+x+arrow+'</a>').join('')+link('search','サイト内検索')+services),
  search:heading('サイト内検索')+'<input id="query" type="search" aria-label="キーワード" placeholder="ゲーム名やキーワードを入力"><div class="links" id="results" aria-live="polite"></div>',
};
$('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog || e.target.closest('a'))dialog.close()};
function openPage(id){
  if(articles.has(id)){location.assign(articles.get(id));return}
  const g=games.find(x=>x.id===id);
  const pic=id==='interview'?games[0]:id==='field'?games[2]:g;
  const content=textPages[id] || heading(g?.title || extra[id])+
    (g?'<h3>'+g.tag+'</h3>':'')+'<p>現在、特設ページを準備中です。</p>';
  body.innerHTML=(pic?image(pic,'panel-art'):'')+'<div class="copy">'+content+'</div>';
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('#dismiss').focus({preventScroll:true});
  if(id==='search'){
    const input=$('#query');
    input.oninput=()=>{
      const q=input.value.trim().normalize('NFKC').toLowerCase();
      const matches=text=>text.normalize('NFKC').toLowerCase().includes(q);
      const foundGames=games.filter(g=>matches(g.title+g.tag));
      const foundTopics=topics.filter(t=>matches(t.title+t.alt)&&!foundGames.some(g=>g.id===t.id));
      const results=[...foundGames,...foundTopics].map(item=>link(item.id,item.title,image(item))).join('')+
        Object.entries(extra).filter(([k,t])=>t.toLowerCase().includes(q)).map(([k,t])=>link(k,t)).join('')+
        (q?news.filter(n=>n.slice(0,3).join('').includes(q)).map(n=>link(n[3],n[2])).join(''):'');
      $('#results').innerHTML=results||'<p>一致する記事がありません。別の言葉でお試しください。</p>';
    };
    input.oninput();input.focus();
  }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openPage(b.dataset.open)});
