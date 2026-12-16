/* Runs the page outside claude.ai: saving files + AI powered by Google Gemini (your own free API key, kept only on this device). */
(function(){if(window.claude)return;
function save(o){return new Promise(function(res,rej){try{
var b=o.data instanceof Blob?o.data:new Blob([o.data]),C=window.Capacitor,P=C&&C.Plugins;
if(P&&P.Filesystem&&P.Share&&C.isNativePlatform&&C.isNativePlatform()){var fr=new FileReader();fr.onload=function(){
P.Filesystem.writeFile({path:o.filename,data:String(fr.result).split(",")[1],directory:"CACHE"}).then(function(r){return P.Share.share({title:o.filename,url:r.uri})}).then(res,function(e){/cancel/i.test((e&&e.message)||"")?res():rej(e)})};fr.readAsDataURL(b);return}
var u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=o.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);res()}catch(e){rej(e)}})}
function mime(n){var e=(n.split(".").pop()||"").toLowerCase();return({pdf:"application/pdf",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",txt:"text/plain",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",ppt:"application/vnd.ms-powerpoint",pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation",xls:"application/vnd.ms-excel",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",zip:"application/zip"})[e]||"application/octet-stream"}
function openFile(name,blob){return new Promise(function(res,rej){
var C=window.Capacitor,P=C&&C.Plugins,ty=blob.type||mime(name);
if(window.desk&&window.desk.open){blob.arrayBuffer().then(function(b){return window.desk.open(name,b)}).then(function(r){r?rej({message:r}):res()},rej);return}
if(P&&P.Filesystem&&C.isNativePlatform&&C.isNativePlatform()){var fr=new FileReader();fr.onload=function(){
P.Filesystem.writeFile({path:name,data:String(fr.result).split(",")[1],directory:"CACHE"}).then(function(r){
function sh(){return P.Share?P.Share.share({title:name,url:r.uri}):Promise.reject({message:"Share unavailable"})}
return P.FileOpener?P.FileOpener.open({filePath:r.uri,contentType:ty,openWithDefault:false}).catch(sh):sh()}).then(res,function(e){/cancel/i.test((e&&e.message)||"")?res():rej(e)})};fr.readAsDataURL(blob);return}
try{if(/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)){var f=new File([blob],name,{type:ty});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:name}).then(res,function(e){e&&e.name==="AbortError"?res():rej(e)});return}}}catch(e){}
var u=URL.createObjectURL(blob),w=window.open(u,"_blank");if(!w){var a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove()}
setTimeout(function(){URL.revokeObjectURL(u)},60000);res()})}
function LN(){var C=window.Capacitor,P=C&&C.Plugins;return C&&C.isNativePlatform&&C.isNativePlatform()&&P&&P.LocalNotifications?P.LocalNotifications:null}
var alarm={set:function(at,title,body){var N=LN();if(!N)return false;N.requestPermissions().then(function(){return N.cancel({notifications:[{id:7}]})}).catch(function(){}).then(function(){return N.schedule({notifications:[{id:7,title:title,body:body,schedule:{at:new Date(at),allowWhileIdle:true}}]})}).catch(function(){});return true},cancel:function(){var N=LN();if(N)N.cancel({notifications:[{id:7}]}).catch(function(){})}};
function askKey(){return new Promise(function(res){var o=document.createElement("div");
o.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px";
o.innerHTML='<div style="background:#fff;color:#222;border-radius:16px;padding:18px;max-width:440px;width:100%;font:14px system-ui,sans-serif"><p style="margin:0 0 6px;font-weight:700">Gemini API key</p><p style="margin:0 0 10px;color:#555">Get a free key at aistudio.google.com/apikey and paste it here. It stays on this device only.</p><input id="kk" dir="ltr" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:10px;box-sizing:border-box"><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button id="kc" style="padding:8px 14px">Cancel</button><button id="ko" style="padding:8px 14px">OK</button></div></div>';
document.body.appendChild(o);var i=o.querySelector("#kk");i.focus();
function d(v){o.remove();res(v)}
o.querySelector("#ko").onclick=function(){d(i.value.trim())};o.querySelector("#kc").onclick=function(){d("")};
i.onkeydown=function(e){if(e.key==="Enter")d(i.value.trim())}})}
function gmodel(){return localStorage.getItem("sc_gmodel")||"gemini-flash-lite-latest"}
function gcfg(m){return /lite/.test(m)?[{thinkingBudget:0},{thinkingLevel:"minimal"},null]:[{thinkingLevel:"low"},{thinkingBudget:0},null]}
function readSSE(r,onText){var out="";function eat(l){if(l.indexOf("data:")!==0)return;try{var j=JSON.parse(l.slice(5)),c=j.candidates&&j.candidates[0],p=c&&c.content&&c.content.parts;if(p){p.forEach(function(q){if(q.text&&!q.thought)out+=q.text});if(onText)onText({text:out})}}catch(e){}}
if(!r.body||!r.body.getReader)return r.text().then(function(tx){tx.split("\n").forEach(function(l){eat(l.trim())});return out});
var rd=r.body.getReader(),dec=new TextDecoder(),buf="";
function pump(){return rd.read().then(function(x){if(x.done){if(buf)eat(buf.trim());return out}buf+=dec.decode(x.value,{stream:true});var ls=buf.split("\n");buf=ls.pop();ls.forEach(function(l){eat(l.trim())});return pump()})}return pump()}
function gstream(model,key,ct,onText,i){var cs=gcfg(model),gc={maxOutputTokens:1500};if(cs[i])gc.thinkingConfig=cs[i];
return fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":streamGenerateContent?alt=sse",{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":key},body:JSON.stringify({contents:ct,generationConfig:gc})}).then(function(r){
if(!r.ok)return r.text().then(function(tx){var m="";try{var j=JSON.parse(tx);j=Array.isArray(j)?j[0]:j;m=(j&&j.error&&j.error.message)||""}catch(e){m=tx.slice(0,200)}
if(/think/i.test(m)&&i<cs.length-1)return gstream(model,key,ct,onText,i+1);
if(/API key/i.test(m)||r.status===403)localStorage.removeItem("sc_gkey");throw{message:m||("Error "+r.status)}});
return readSSE(r,onText)})}
function sample(input,opts){
var k=localStorage.getItem("sc_gkey"),p=k?Promise.resolve(k):askKey().then(function(v){if(!v)throw{code:"not_granted"};localStorage.setItem("sc_gkey",v);return v});
var m=typeof input==="string"?[{role:"user",content:input}]:input,
ct=m.map(function(x){return{role:x.role==="assistant"?"model":"user",parts:[{text:x.content}]}});
return p.then(function(key){return gstream(gmodel(),key,ct,opts&&opts.onText,0)}).then(function(t){if(!t)throw{message:"No answer returned"};return{text:t}})}
window.claude={engine:"gemini",setModel:function(m){localStorage.setItem("sc_gmodel",m)},model:gmodel,openFile:openFile,alarm:alarm,resetKey:function(){localStorage.removeItem("sc_gkey")},use:function(n){return Promise.resolve(n==="downloads"?{save:save}:n==="sample"?sample:null)}}})();
