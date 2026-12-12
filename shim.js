/* Lets the same page run outside claude.ai: file saving + optional AI (your own Anthropic API key, kept on this device only). */
(function(){if(window.claude)return;
function save(o){return new Promise(function(res,rej){try{
var b=o.data instanceof Blob?o.data:new Blob([o.data]),C=window.Capacitor,P=C&&C.Plugins;
if(P&&P.Filesystem&&P.Share&&C.isNativePlatform&&C.isNativePlatform()){var fr=new FileReader();fr.onload=function(){
P.Filesystem.writeFile({path:o.filename,data:String(fr.result).split(",")[1],directory:"CACHE"}).then(function(r){return P.Share.share({title:o.filename,url:r.uri})}).then(res,function(e){/cancel/i.test((e&&e.message)||"")?res():rej(e)})};fr.readAsDataURL(b);return}
var u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=o.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);res()}catch(e){rej(e)}})}
function askKey(){return new Promise(function(res){var o=document.createElement("div");
o.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px";
o.innerHTML='<div style="background:#fff;color:#222;border-radius:16px;padding:18px;max-width:420px;width:100%;font:14px system-ui,sans-serif"><p style="margin:0 0 10px">Paste your Anthropic API key (kept only on this device)</p><input id="kk" dir="ltr" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:10px;box-sizing:border-box"><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button id="kc" style="padding:8px 14px">Cancel</button><button id="ko" style="padding:8px 14px">OK</button></div></div>';
document.body.appendChild(o);var i=o.querySelector("#kk");i.focus();
function d(v){o.remove();res(v)}
o.querySelector("#ko").onclick=function(){d(i.value.trim())};o.querySelector("#kc").onclick=function(){d("")};
i.onkeydown=function(e){if(e.key==="Enter")d(i.value.trim())}})}
function sample(input,opts){
var k=localStorage.getItem("sc_key"),p=k?Promise.resolve(k):askKey().then(function(v){if(!v)throw{code:"not_granted"};localStorage.setItem("sc_key",v);return v});
var m=typeof input==="string"?[{role:"user",content:input}]:input;
return p.then(function(key){return fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:"claude-sonnet-5-5",max_tokens:1500,messages:m})})})
.then(function(r){return r.json()}).then(function(j){if(j.error){if(j.error.type==="authentication_error")localStorage.removeItem("sc_key");throw{message:j.error.message}}
var t=(j.content||[]).map(function(c){return c.text||""}).join("");if(opts&&opts.onText)opts.onText({text:t});return{text:t}})}
window.claude={use:function(n){return Promise.resolve(n==="downloads"?{save:save}:n==="sample"?sample:null)}}})();
