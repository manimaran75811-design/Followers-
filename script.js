const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('.nav-links');
if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
// Static-site contact form: opens the visitor's email app; no data is stored.
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Instagram growth training enquiry');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nGoal: ${d.get('goal')}\n\n${d.get('message')}`);window.location.href=`mailto:hello@example.com?subject=${subject}&body=${body}`;});}
