/* Builds only the public galleries; existing map/navigation remain available. */
function openCraftGallery(i){
 const data=window.ITOBIYORI_GALLERIES?.[i]; if(!data)return false;
 const parent=document.getElementById('actions'); parent.replaceChildren();
 const element=(tag,cls,text,container)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;if(container)container.append(node);return node};
 const gallery=element('article','craft-gallery '+data.accent,'',parent);
 const header=element('header','craft-head','',gallery);
 element('p','craft-kicker','糸日和制作部　作品展示室',header);
 const heading=element('h3','craft-title',data.title,header);heading.tabIndex=-1;
 element('p','craft-subtitle',data.subtitle,header);
 element('p','craft-intro',data.intro,gallery);
 const grid=element('div','craft-grid','',gallery);
 for(const entry of data.entries){
  const card=element('section','craft-card'+(entry.views?' craft-has-views':''),'',grid);
  const visual=entry.views?element('div','craft-visual','',card):card;
  const zoom=element('a','craft-photo-link','',visual);zoom.href=entry.image;zoom.target='_blank';zoom.rel='noopener noreferrer';zoom.setAttribute('aria-label',entry.title+'の写真を拡大（新しいタブ）');
  const photo=element('img','craft-photo','',zoom);photo.src=entry.image;photo.alt=entry.alt;photo.loading='lazy';photo.decoding='async';photo.width=972;photo.height=1296;
  if(entry.views){
   const modes=[{key:'museum',label:'美術館風',src:entry.views.museum},{key:'home',label:'暮らし風',src:entry.views.home},{key:'original',label:'元の写真',src:entry.image}];
   const options=element('div','craft-views','',visual);options.setAttribute('role','group');options.setAttribute('aria-label',entry.title+'の写真の種類');
   const caption=element('p','craft-view-caption','',visual);caption.setAttribute('aria-live','polite');
   const controls=[];
   const show=(mode)=>{
    photo.src=mode.src;zoom.href=mode.src;photo.alt=entry.alt+'（'+mode.label+'）';
    zoom.setAttribute('aria-label',entry.title+'・'+mode.label+'を拡大（新しいタブ）');
    for(const [button,key] of controls)button.setAttribute('aria-pressed',String(mode.key===key));
    caption.textContent=mode.key==='original'?'ブログ掲載時の展示写真':('実物作品の写真をAI背景に合成した演出版。'+(entry.viewNote||''));
   };
   for(const mode of modes){const button=element('button','craft-view-button',mode.label,options);button.type='button';controls.push([button,mode.key]);button.onclick=()=>show(mode);}
   show(modes[0]);
  }
  const details=element('div','craft-details','',card);
  element('span','craft-status',entry.status,details);element('h4','craft-name',entry.title,details);
  element('p','craft-description',entry.description,details);
  element('p','craft-date','ブログ掲載：'+entry.date,details);
  const blog=element('a','craft-blog','制作日記を読む ↗',details);blog.href=entry.blog;blog.target='_blank';blog.rel='noopener noreferrer';blog.setAttribute('aria-label',entry.title+'の制作日記を読む（新しいタブ）');
 }
 const note=element('p','craft-note',data.entries.some(e=>e.views)?'写真の下のボタンで美術館風・暮らし風・元の写真を切り替えられます。写真はタップすると拡大できます。':'写真はタップすると拡大できます。',gallery);
 element('br','',null,note);
 element('span','','図案の販売については、minneの糸日和商店をご覧ください。',note);
 element('br','',null,note);
 const shop=element('a','craft-blog','糸日和商店へ（minne）↗',note);
 shop.href='https://minne.com/@itobiyori-s';
 shop.target='_blank';shop.rel='noopener noreferrer';
 shop.setAttribute('aria-label','糸日和商店をminneで見る（新しいタブ）');
 const back=element('button','choice','地図へ戻る',parent);back.type='button';back.onclick=()=>{visit(4);const map=document.getElementById('map');map.tabIndex=-1;map.focus()};
 heading.focus({preventScroll:true});gallery.scrollIntoView({block:'nearest',behavior:'auto'});return true;
}
