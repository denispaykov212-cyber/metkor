(function(){
var GTM="GTM-KBS2N7V9",KEY="metkor_cc";
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",wait_for_update:500});
gtag("set","ads_data_redaction",true);
(function(w,d,s,l,i){w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i;f.parentNode.insertBefore(j,f)})(window,document,"script","dataLayer",GTM);
gtag("js",new Date());
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function apply(v){var s=v==="yes"?"granted":"denied";gtag("consent","update",{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s})}
var TX={
pl:{t:"Używamy plików cookie do statystyk i reklam, aby sprawdzać, które ogłoszenia przynoszą zgłoszenia. Możesz się zgodzić lub odmówić.",y:"Akceptuję",n:"Odrzucam",c:"Cookies"},
en:{t:"We use cookies for statistics and ads, to see which ads bring enquiries. You can accept or decline.",y:"Accept",n:"Decline",c:"Cookies"},
ru:{t:"Мы используем cookie для статистики и рекламы, чтобы понимать, какие объявления приводят заявки. Вы можете согласиться или отказаться.",y:"Принимаю",n:"Отклонить",c:"Cookie"},
uk:{t:"Ми використовуємо cookie для статистики та реклами, щоб розуміти, які оголошення приводять заявки. Ви можете погодитися або відмовитися.",y:"Приймаю",n:"Відхилити",c:"Cookie"}};
function lang(){var l=document.documentElement.lang||"pl";return TX[l]?l:"pl"}
var box,btn;
var PL={pl:"Polityka prywatności",en:"Privacy policy",ru:"Политика конфиденциальности",uk:"Політика конфіденційності"};
function render(){if(!box)return;var x=TX[lang()];var p=box.querySelector("p");p.innerHTML="";p.appendChild(document.createTextNode(x.t+" "));var a=document.createElement("a");a.href="/polityka-prywatnosci/";a.textContent=PL[lang()];a.style.color="#9ecbff";p.appendChild(a);box.querySelector(".y").textContent=x.y;box.querySelector(".n").textContent=x.n;if(btn)btn.textContent=x.c}
function show(){if(box)return;box=document.createElement("div");box.setAttribute("role","dialog");box.setAttribute("aria-label","Cookies");
box.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;background:#111;color:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 6px 24px rgba(0,0,0,.35);font:14px/1.4 system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap;max-width:760px;margin:auto";
box.innerHTML='<p style="margin:0;flex:1 1 280px"></p><div style="display:flex;gap:8px"><button class="n" style="padding:10px 16px;border-radius:8px;border:1px solid #888;background:transparent;color:#fff;font:inherit;cursor:pointer"></button><button class="y" style="padding:10px 16px;border-radius:8px;border:0;background:#25a244;color:#fff;font:inherit;cursor:pointer"></button></div>';
document.body.appendChild(box);
box.querySelector(".y").onclick=function(){set("yes");apply("yes");hide()};
box.querySelector(".n").onclick=function(){set("no");apply("no");hide()};
render()}
function hide(){if(box){box.remove();box=null}}
function ready(fn){if(document.body)fn();else document.addEventListener("DOMContentLoaded",fn)}
var v=get();if(v)apply(v);
ready(function(){
if(!v)show();
btn=document.createElement("button");btn.type="button";
btn.style.cssText="position:fixed;left:8px;bottom:8px;z-index:2147482000;background:rgba(0,0,0,.55);color:#fff;border:0;border-radius:8px;padding:4px 8px;font:11px system-ui,sans-serif;cursor:pointer;opacity:.7";
btn.onclick=function(){show()};document.body.appendChild(btn);render();
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.href||"";
if(h.indexOf("wa.me")>-1)gtag("event","whatsapp_click");
else if(h.indexOf("t.me")>-1)gtag("event","telegram_click");
else if(h.indexOf("tel:")===0)gtag("event","phone_click")});
});
window.metkorTrack=function(n){gtag("event",n);if(n==="generate_lead")gtag("event","conversion",{send_to:"AW-18653332933/yjboCNygy9QdEMWLzb5F"})};
})();
