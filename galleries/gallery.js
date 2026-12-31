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
  const card=element('section','craft-card','',grid);
  const zoom=element('a','craft-photo-link','',card);zoom.href=entry.image;zoom.target='_blank';zoom.rel='noopener noreferrer';zoom.setAttribute('aria-label',entry.title+'の写真を拡大（新しいタブ）');
  const photo=element('img','craft-photo','',zoom);photo.src=entry.image;photo.alt=entry.alt;photo.loading='lazy';photo.decoding='async';photo.width=972;photo.height=1296;
  const details=element('div','craft-details','',card);
  element('span','craft-status',entry.status,details);element('h4','craft-name',entry.title,details);
  element('p','craft-description',entry.description,details);
  element('p','craft-date','ブログ掲載：'+entry.date,details);
  const blog=element('a','craft-blog','制作日記を読む ↗',details);blog.href=entry.blog;blog.target='_blank';blog.rel='noopener noreferrer';blog.setAttribute('aria-label',entry.title+'の制作日記を読む（新しいタブ）');
 }
 const note=element('p','craft-note','写真はタップすると拡大できます。',gallery);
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
