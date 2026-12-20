const db = supabase.createClient('https://rirqudhswjxdqjxlyrky.supabase.co','sb_publishable_rLjFHPMjjShjx1aT88ETAA_FIZbIRWP');
const form=document.getElementById('fbForm'),msg=document.getElementById('fbMsg'),list=document.getElementById('fbList'),sum=document.getElementById('fbSum');
let rating=0;const btns=[...document.querySelectorAll('.stars button')];
function paint(n){btns.forEach((b,i)=>b.classList.toggle('on',i<n));}
btns.forEach((b,i)=>{b.onclick=()=>{rating=i+1;paint(rating);};b.onmouseenter=()=>paint(i+1);b.onmouseleave=()=>paint(rating);});
const mask=n=>n.trim().split(/\s+/).map(w=>w[0]+'*'.repeat(Math.max(2,w.length-1))).join(' ');
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
try{form.name.value=localStorage.getItem('pf_name')||'';}catch(e){}
async function load(){
  const {data,error}=await db.from('feedback').select('name,rating,message,created_at').order('created_at',{ascending:false}).limit(30);
  list.textContent='';
  if(error){list.textContent='Could not load feedback: '+error.message;return;}
  if(!data.length){list.textContent='No feedback yet. Be the first to rate.';sum.textContent='';return;}
  const avg=data.reduce((s,r)=>s+r.rating,0)/data.length;
  sum.innerHTML='<b></b><div><div class="star-row"></div><small></small></div>';
  sum.querySelector('b').textContent=avg.toFixed(1);
  sum.querySelector('.star-row').textContent=stars(Math.round(avg));
  sum.querySelector('small').textContent=data.length+' review'+(data.length>1?'s':'');
  data.forEach(r=>{const d=document.createElement('div');d.className='fb';
    d.innerHTML='<strong></strong><span class="star-row"></span><p></p>';
    d.querySelector('strong').textContent=r.name;d.querySelector('.star-row').textContent=stars(r.rating);d.querySelector('p').textContent=r.message;list.appendChild(d);});
}
form.addEventListener('submit',async e=>{e.preventDefault();
  if(!rating){msg.textContent='Pick a star rating first.';return;}
  const btn=form.querySelector('button[type=submit]');btn.disabled=true;msg.textContent='Sending...';
  const {error}=await db.from('feedback').insert([{name:mask(form.name.value),rating,message:form.message.value.trim()}]);
  btn.disabled=false;
  if(error){console.error(error);msg.textContent='Could not send: '+error.message;return;}
  msg.textContent='Thanks for your feedback!';form.message.value='';rating=0;paint(0);load();});
load();
