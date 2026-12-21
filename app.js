const $ = sel => document.querySelector(sel);
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const games = [
  {id:'town', src:'assets/town-home.png', title:'にんげんの街', lines:['にんげん','の街'], tag:'50年前の「ふつう」を、遊ぼう。', alt:'駅前の交差点と電車が走る街並みを背景にした『にんげんの街』のタイトル画面'},
  {id:'sumika',art:'sumika-hero',title:'みんなのすみか',lines:['みんなの','すみか'],tag:'シミュレーションで、ぴったりの家探し。',alt:'日差しの入るリビングで微生物たちと過ごす女の子'},
  {id:'myco',art:'myco-hero',title:'MYCO WORLD',lines:['MYCO','WORLD'],tag:'無料アップデート、配信開始！',alt:'光る結晶の洞窟を駆けるカンジダ・アルビカンスと仲間たち'}
];
const topics = [
  {id:'town',src:games[0].src,date:'2076.12.17',alt:games[0].alt,
   title:'新作ゲーム『にんげんの街』が2076年に発売。50年前の街を舞台に、人間だけのまちづくりを楽しもう！'},
  {id:'sumika',date:'2076.12.10',alt:'Mintendo HOME みんなのすみかで家探し',
   title:'間取りも、日当たりも、先住生物との相性も。『みんなのすみか』を活用した住まい探しの新サービスを発表。民天堂が不動産事業に初参入。'},
  {id:'myco',date:'2076.11.28',alt:'MYCO WORLD 無料アップデート配信開始',
   title:'酵母菌「カンジダ・アルビカンス」がついにプレイアブルキャラクターに。『MYCO WORLD』の無料アップデートを配信開始。'}
];
const banners = [...document.querySelectorAll('#services .banner')].map(button=>{
  const img=button.querySelector('img');
  return {id:button.dataset.open,title:img.alt,src:img.getAttribute('src'),description:button.dataset.description||''};
});
const news = [
  {id:'president',date:'2076.12.18',type:'企業情報',
   title:'「民天堂のこれから。経営方針・社長メッセージ」を更新しました。'},
  {id:'link-notice',date:'2076.12.15',type:'お知らせ',
   title:'Mintendo Linkにおける一部の共生生物の参加状態の誤認識について（お詫び）'},
  {id:'family-plan',date:'2076.12.10',type:'お知らせ',
   title:'Mintendo Online ファミリープランにおける休眠中のアカウントの取り扱いについて'},
  {id:'town-faq',date:'2076.12.04',type:'お知らせ',
   title:'『にんげんの街』における一部の表現について、よくあるご質問を掲載しました。'},
  {id:'recruit',date:'2076.11.27',type:'採用情報',
   title:'2076年度新卒採用情報を公開しました。「種間インタラクションデザイン」の仕事をご紹介します。'}
];
const artPath = g=>g.src||'assets/'+(g.art||g.id)+'.webp';
const image = g=>'<img src="'+artPath(g)+'" alt="'+g.alt+'">';
$('#tabs').innerHTML=games.map(g=>'<button aria-label="'+g.title+'">'+image(g)+'<span>'+g.title+'</span></button>').join('');
const articles = new Map([...topics,...news].map(({id})=>[id,id+'.html']));
function entry(id, cls, content) {
  if (articles.has(id)) {
    return `<a class="${cls}" href="${articles.get(id)}" target="_blank" rel="noopener" title="新しいタブで記事を開く">${content}</a>`;
  }
  return `<button class="${cls}" data-open="${id}">${content}</button>`;
}
$('#stories').innerHTML=topics.map((t,i)=>entry(t.id,'story',
  '<span class="thumb">'+image(t)+(i?'':'<span class="new">NEW</span>')+'</span><strong>'+t.title+'</strong><span class="date"><time>'+t.date+'</time><i>›</i></span>'
)).join('');
$('#newsList').innerHTML=news.map(({date,type,title,id})=>entry(id,'row',
  '<time datetime="'+date.replaceAll('.','-')+'">'+date+'</time><small>'+type+'</small><span>'+title+'</span>'+arrow
)).join('');
let current=0;
function select(n){
  current=(n+games.length)%games.length;
  const g=games[current];
  $('#hero').className='hero '+g.id;
  $('#keyart').src=artPath(g);
  $('#keyart').alt=g.alt;
  $('.cover').setAttribute('aria-label',g.title+'の詳細');
  $('.cover').href=$('.pitch .cta').href=articles.get(g.id);
  $('#logo').innerHTML=g.lines.map(line=>{
    const text=g.id==='myco'?line:[...line].map(c=>'<b>'+c+'</b>').join('');
    return '<span>'+text+'</span>';
  }).join('');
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
const services=banners.map(({id,title})=>link(id,title)).join('');
const textPages={
  games:heading('ゲームソフト')+list(gameList),
  menu:heading('メニュー')+list(link('games','ゲームソフト')+['サービス','トピックス','更新情報'].map((x,i)=>'<a href="#'+['services','topics','updates'][i]+'">'+x+arrow+'</a>').join('')+link('search','サイト内検索')+services),
  search:heading('サイト内検索')+'<input id="query" type="search" aria-label="キーワード" placeholder="ゲーム名やキーワードを入力"><div class="links" id="results" aria-live="polite"></div>',
};
$('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog || e.target.closest('a'))dialog.close()};
function openPage(id){
  const banner=banners.find(item=>item.id===id);
  let content=textPages[id];
  if(banner){
    content=heading(banner.title)+'<div class="banner banner-'+banner.id+'"><img src="'+banner.src+'" alt=""></div>'+
      (banner.description?'<p>'+banner.description+'</p>':'');
  }
  body.innerHTML='<div class="copy">'+content+'</div>';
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
        banners.filter(b=>matches(b.title+b.description)).map(b=>link(b.id,b.title)).join('')+
        (q?news.filter(n=>matches(n.date+n.type+n.title)).map(n=>link(n.id,n.title)).join(''):'');
      $('#results').innerHTML=results||'<p>一致する記事がありません。別の言葉でお試しください。</p>';
    };
    input.oninput();input.focus();
  }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openPage(b.dataset.open)});
