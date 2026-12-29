const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
const form=document.querySelector("#contact-form");
const note=document.querySelector("#form-note");
const submit=form.querySelector('button[type="submit"]');
form.addEventListener("submit",async e=>{
 e.preventDefault();
 if(!form.reportValidity()) return;
 submit.disabled=true;
 submit.textContent="Sending enquiry…";
 note.textContent="Please wait while your enquiry is sent securely.";
 try{
  const response=await fetch("https://formsubmit.co/ajax/fleyteam52@gmail.com",{
   method:"POST",
   headers:{"Content-Type":"application/json","Accept":"application/json"},
   body:JSON.stringify(Object.fromEntries(new FormData(form)))
  });
  const result=await response.json();
  if(!response.ok||result.success!== "true" && result.success!==true) throw new Error(result.message||"Submission failed");
  form.reset();
  note.textContent="Thank you. Your enquiry has been sent. We’ll be in touch soon.";
  submit.textContent="Enquiry sent ✓";
 }catch(error){
  note.textContent="We couldn’t send your enquiry automatically. Please email fleyteam52@gmail.com directly.";
  submit.disabled=false;
  submit.textContent="Try again ↗";
 }
});