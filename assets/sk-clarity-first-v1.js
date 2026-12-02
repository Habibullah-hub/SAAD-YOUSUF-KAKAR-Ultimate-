/* SYK Cyber Hub — clarity-first navigation labels and orientation */
(()=>{'use strict';
const init=()=>{
 const body=document.body;if(!body||body.dataset.skClarityReady==='1')return;
 body.dataset.skClarityReady='1';body.classList.add('sk-clarity-v1');
 const category=document.getElementById('categoryToggle');
 if(category){category.setAttribute('aria-label','Open all SYK sections');category.title='Browse all SYK sections';const first=category.firstChild;if(first&&first.nodeType===Node.TEXT_NODE)first.textContent='All sections ';}
 const more=document.querySelector('[data-sk-more]');
 if(more){more.setAttribute('aria-label','Find any SYK section');more.title='Search and browse all SYK sections';const label=[...more.childNodes].find(n=>n.nodeType===Node.TEXT_NODE);if(label)label.textContent=' Find a section';}
 const search=document.getElementById('search');
 if(search){search.setAttribute('aria-label','Search all of SYK Cyber Hub');search.placeholder='Search everything in SYK…';}
 const start=document.querySelector('.sk-start-here');
 if(start){const heading=start.querySelector('h2');if(heading)heading.textContent='Start here — choose one thing';const intro=start.querySelector('.sk-start-head p');if(intro)intro.textContent='Not sure where to go? Tap one option. You can always come back to Home.';}
 // Keep the five main destinations visibly consistent with the fixed bottom navigation.
 const bottom=document.querySelector('.sk-bottom-nav');
 if(bottom){bottom.setAttribute('aria-label','Main destinations');bottom.querySelectorAll('a,button').forEach(el=>{if(!el.getAttribute('aria-label')&&el.textContent.trim())el.setAttribute('aria-label',el.textContent.trim().replace(/\s+/g,' '));});}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();