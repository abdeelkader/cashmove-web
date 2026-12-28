/* shared by waiter.html and owner.html */
const $=id=>document.getElementById(id);
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast("Phone storage is full")}};
let toastT;function toast(m){const e=$("toast");e.textContent=m;e.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("show"),2200)}
/* sign in with the same email and password as the POS (the ☁ button) */
function cloud(onUser){
 const msg=t=>$("lerr").textContent=t;
 const bad=!window.firebase?"Firebase did not load. Check the internet and reload.":!window.FB_CONFIG?"cloud-config.js is missing next to this page.":/^PASTE/.test(FB_CONFIG.apiKey||"PASTE")?"cloud-config.js still has placeholder keys.":"";
 if(bad){$("login").hidden=false;msg(bad);$("lform").hidden=true;return}
 firebase.initializeApp(FB_CONFIG);
 const auth=firebase.auth(),db=firebase.firestore();
 $("lform").onsubmit=e=>{e.preventDefault();msg("Please wait...");auth.signInWithEmailAndPassword($("em").value.trim(),$("pw").value).then(()=>{$("pw").value="";msg("")}).catch(x=>msg(x.code=="auth/invalid-credential"?"Wrong email or password.":x.message))};
 auth.onAuthStateChanged(u=>{$("login").hidden=!!u;$("app").hidden=!u;onUser(u?db.collection("shops").doc(u.uid):null,db)});
 return auth;
}
const LOGIN=title=>`<form class="login" id="lform"><h1>${title}</h1><p class="mut">Use the same email and password as the POS sync (☁).</p><input id="em" type="email" placeholder="Email" autocomplete="username" required><input id="pw" type="password" placeholder="Password" autocomplete="current-password" required><button class="on">Sign in</button></form><p class="err login" id="lerr" style="margin-top:8px"></p>`;
