/* Lets the same page run outside claude.ai: file saving + optional AI (your own Anthropic API key, kept on this device only). */
(function(){if(window.claude)return;
function save(o){return new Promise(function(res,rej){try{
var b=o.data instanceof Blob?o.data:new Blob([o.data]),C=window.Capacitor,P=C&&C.Plugins;
if(P&&P.Filesystem&&P.Share&&C.isNativePlatform&&C.isNativePlatform()){var fr=new FileReader();fr.onload=function(){
P.Filesystem.writeFile({path:o.filename,data:String(fr.result).split(",")[1],directory:"CACHE"}).then(function(r){return P.Share.share({title:o.filename,url:r.uri})}).then(res,function(e){/cancel/i.test((e&&e.message)||"")?res():rej(e)})};fr.readAsDataURL(b);return}
var u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=o.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);res()}catch(e){rej(e)}})}
function sample(input,opts){var k=localStorage.getItem("sc_key");
if(!k){k=window.prompt("Paste your Anthropic API key (kept only on this device)");if(!k)return Promise.reject({code:"not_granted"});k=k.trim();localStorage.setItem("sc_key",k)}
var m=typeof input==="string"?[{role:"user",content:input}]:input;
return fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":k,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:"claude-sonnet-5-5",max_tokens:1500,messages:m})})
.then(function(r){return r.json()}).then(function(j){if(j.error){if(j.error.type==="authentication_error")localStorage.removeItem("sc_key");throw{message:j.error.message}}
var t=(j.content||[]).map(function(c){return c.text||""}).join("");if(opts&&opts.onText)opts.onText({text:t});return{text:t}})}
window.claude={use:function(n){return Promise.resolve(n==="downloads"?{save:save}:n==="sample"?sample:null)}}})();
