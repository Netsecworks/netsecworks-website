const menuButton=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰"});document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");if(menuButton)menuButton.textContent="☰"}));document.getElementById("year").textContent=new Date().getFullYear();const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));const form=document.getElementById("enquiry-form");form?.addEventListener("submit",async e=>{e.preventDefault();const status=document.getElementById("form-status");const button=form.querySelector('button[type="submit"]');status.textContent="Sending your enquiry…";button.disabled=true;try{const response=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});const responseText = await response.text();

let data;
try {
  data = JSON.parse(responseText);
} catch {
  throw new Error(
    `Server returned non-JSON response. HTTP ${response.status}. Response: ${responseText.slice(0, 250)}`
  );
}

if (!response.ok) {
  throw new Error(data.error || `HTTP ${response.status}`);
}form.reset();status.textContent="Thank you. Your enquiry has been sent successfully.";status.style.color="#56d9b5"}catch(err){status.textContent=err.message+" Please email contact@netsecworks.com directly.";status.style.color="#ffb18a"}finally{button.disabled=false}});
