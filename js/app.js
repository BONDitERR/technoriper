const data={
  laptop:[
    {name:"Офисный / ультрабук",price:[1400,1800],discount:[150,250],hint:"ASUS VivoBook, Acer Aspire, Lenovo IdeaPad, HP 250/255, MateBook"},
    {name:"Сложный разбор / старый",price:[2300,2900],discount:[250,400],hint:"Разбор через клавиатуру, скрытые крепления, моноблоки, трансформеры"},
    {name:"Игровой · средний сегмент",price:[3000,4000],discount:[300,500],hint:"MSI Katana, Acer Nitro, ASUS TUF, Lenovo LOQ, HP Victus"},
    {name:"Топовый игровой / рабочий",price:[5000,7000],discount:[500,900],hint:"ASUS ROG, Lenovo Legion Pro, MSI Raider, Predator Helios"}
  ],
  gpu:[
    {name:"Бюджетная / офисная",price:[1200,1600],discount:[100,200],hint:"GT 710–1030, GTX 750 Ti / 1050 / 1650, RX 460 / 550 / 560 / 6400"},
    {name:"Средний игровой сегмент",price:[3000,4000],discount:[200,350],hint:"GTX 1060 / 1660, RTX 2060 / 3050 / 3060 / 4060, RX 580 / 6600 / 7600"},
    {name:"Горячий сегмент",price:[4500,6000],discount:[350,600],hint:"RTX 3070 / 3070 Ti / 4070, RTX 3080, RX 6700 XT / 6800 / 7800 XT"},
    {name:"Флагманы",price:[7000,9500],discount:[500,900],hint:"RTX 3090 / 4080 / 4090 / 5080, RX 7900 XT / XTX, сложные системы охлаждения"},
    {name:"Ультра-флагман / особо сложная",price:[9500,12000],discount:[700,1200],hint:"RTX 5090, нестандартные кулеры, сложная разборка и большой объём работ"}
  ],
  pc:[
    {name:"Офисный / домашний ПК",price:[1300,1700],discount:[100,200],hint:"Core i3/i5, Ryzen 3/5, штатный или башенный кулер, базовая конфигурация"},
    {name:"Игровой ПК · башня + GPU",price:[3500,5000],discount:[300,500],hint:"Ryzen 5/7, Core i5/i7, башенный кулер и обслуживание видеокарты среднего уровня"},
    {name:"Топ-ПК · СЖО / флагманы",price:[8000,11000],discount:[700,1200],hint:"Core i7/i9, Ryzen 7/9 X3D, СЖО 240–420 мм, RTX 3080–5090 / RX 7900 XTX"}
  ]
};
const names={laptop:"Ноутбук",gpu:"Видеокарта",pc:"Системный блок"};
const gpuModels=[
  "NVIDIA GeForce GT 710","NVIDIA GeForce GT 730","NVIDIA GeForce GT 1030",
  "NVIDIA GeForce GTX 750 Ti","NVIDIA GeForce GTX 950","NVIDIA GeForce GTX 960","NVIDIA GeForce GTX 970","NVIDIA GeForce GTX 980","NVIDIA GeForce GTX 1050","NVIDIA GeForce GTX 1050 Ti","NVIDIA GeForce GTX 1060 3GB","NVIDIA GeForce GTX 1060 6GB","NVIDIA GeForce GTX 1070","NVIDIA GeForce GTX 1070 Ti","NVIDIA GeForce GTX 1080","NVIDIA GeForce GTX 1080 Ti",
  "NVIDIA GeForce GTX 1650","NVIDIA GeForce GTX 1650 Super","NVIDIA GeForce GTX 1660","NVIDIA GeForce GTX 1660 Super","NVIDIA GeForce GTX 1660 Ti",
  "NVIDIA GeForce RTX 2060","NVIDIA GeForce RTX 2060 Super","NVIDIA GeForce RTX 2070","NVIDIA GeForce RTX 2070 Super","NVIDIA GeForce RTX 2080","NVIDIA GeForce RTX 2080 Super","NVIDIA GeForce RTX 2080 Ti",
  "NVIDIA GeForce RTX 3050","NVIDIA GeForce RTX 3060 8GB","NVIDIA GeForce RTX 3060 12GB","NVIDIA GeForce RTX 3060 Ti","NVIDIA GeForce RTX 3070","NVIDIA GeForce RTX 3070 Ti","NVIDIA GeForce RTX 3080 10GB","NVIDIA GeForce RTX 3080 12GB","NVIDIA GeForce RTX 3080 Ti","NVIDIA GeForce RTX 3090","NVIDIA GeForce RTX 3090 Ti",
  "NVIDIA GeForce RTX 4060","NVIDIA GeForce RTX 4060 Ti 8GB","NVIDIA GeForce RTX 4060 Ti 16GB","NVIDIA GeForce RTX 4070","NVIDIA GeForce RTX 4070 Super","NVIDIA GeForce RTX 4070 Ti","NVIDIA GeForce RTX 4070 Ti Super","NVIDIA GeForce RTX 4080","NVIDIA GeForce RTX 4080 Super","NVIDIA GeForce RTX 4090",
  "NVIDIA GeForce RTX 5050","NVIDIA GeForce RTX 5060","NVIDIA GeForce RTX 5060 Ti","NVIDIA GeForce RTX 5070","NVIDIA GeForce RTX 5070 Ti","NVIDIA GeForce RTX 5080","NVIDIA GeForce RTX 5090",
  "AMD Radeon RX Vega 56","AMD Radeon RX Vega 64","AMD Radeon RX 5500 XT","AMD Radeon RX 5600 XT","AMD Radeon RX 5700","AMD Radeon RX 5700 XT",
  "AMD Radeon RX 6400","AMD Radeon RX 6500 XT","AMD Radeon RX 6600","AMD Radeon RX 6600 XT","AMD Radeon RX 6650 XT","AMD Radeon RX 6700 XT","AMD Radeon RX 6750 XT","AMD Radeon RX 6800","AMD Radeon RX 6800 XT","AMD Radeon RX 6900 XT","AMD Radeon RX 6950 XT",
  "AMD Radeon RX 7600","AMD Radeon RX 7600 XT","AMD Radeon RX 7700 XT","AMD Radeon RX 7800 XT","AMD Radeon RX 7900 GRE","AMD Radeon RX 7900 XT","AMD Radeon RX 7900 XTX","AMD Radeon RX 9060 XT","AMD Radeon RX 9070","AMD Radeon RX 9070 XT",
  "Intel Arc A380","Intel Arc A580","Intel Arc A750","Intel Arc A770","Intel Arc B570","Intel Arc B580",
  "Не знаю / встроенная графика","Другая модель — укажу мастеру"
];
const cpuModels=[
  "Intel Core i3-6100","Intel Core i5-6400","Intel Core i7-6700K","Intel Core i5-7400","Intel Core i7-7700K",
  "Intel Core i3-8100","Intel Core i5-8400","Intel Core i7-8700K","Intel Core i5-9400F","Intel Core i7-9700K","Intel Core i9-9900K",
  "Intel Core i3-10100","Intel Core i5-10400F","Intel Core i7-10700K","Intel Core i9-10900K",
  "Intel Core i5-11400F","Intel Core i7-11700K","Intel Core i9-11900K",
  "Intel Core i3-12100F","Intel Core i5-12400F","Intel Core i5-12600K","Intel Core i7-12700K","Intel Core i9-12900K",
  "Intel Core i5-13400F","Intel Core i5-13600K","Intel Core i7-13700K","Intel Core i9-13900K",
  "Intel Core i5-14400F","Intel Core i5-14600K","Intel Core i7-14700K","Intel Core i9-14900K",
  "Intel Core Ultra 5 225","Intel Core Ultra 5 245K","Intel Core Ultra 7 265K","Intel Core Ultra 9 285K",
  "AMD Ryzen 3 1200","AMD Ryzen 5 1600","AMD Ryzen 5 2600","AMD Ryzen 7 2700X",
  "AMD Ryzen 3 3100","AMD Ryzen 5 3600","AMD Ryzen 5 3600X","AMD Ryzen 7 3700X","AMD Ryzen 9 3900X","AMD Ryzen 9 3950X",
  "AMD Ryzen 3 4100","AMD Ryzen 5 4500","AMD Ryzen 5 5500","AMD Ryzen 5 5600","AMD Ryzen 5 5600X","AMD Ryzen 7 5700X","AMD Ryzen 7 5700X3D","AMD Ryzen 7 5800X","AMD Ryzen 7 5800X3D","AMD Ryzen 9 5900X","AMD Ryzen 9 5950X",
  "AMD Ryzen 5 7500F","AMD Ryzen 5 7600","AMD Ryzen 5 7600X","AMD Ryzen 7 7700","AMD Ryzen 7 7700X","AMD Ryzen 7 7800X3D","AMD Ryzen 9 7900","AMD Ryzen 9 7900X","AMD Ryzen 9 7900X3D","AMD Ryzen 9 7950X","AMD Ryzen 9 7950X3D",
  "AMD Ryzen 5 8400F","AMD Ryzen 5 8500G","AMD Ryzen 5 8600G","AMD Ryzen 7 8700G",
  "AMD Ryzen 5 9600X","AMD Ryzen 7 9700X","AMD Ryzen 7 9800X3D","AMD Ryzen 9 9900X","AMD Ryzen 9 9900X3D","AMD Ryzen 9 9950X","AMD Ryzen 9 9950X3D",
  "AMD Threadripper 3960X","AMD Threadripper 3970X","AMD Threadripper 3990X","AMD Threadripper 7960X","AMD Threadripper 7970X","AMD Threadripper 7980X",
  "Не знаю","Другая модель — укажу мастеру"
];
let device="laptop",tier=0;
function fillList(id,items){document.getElementById(id).innerHTML=items.map(x=>`<option value="${x.replace(/&/g,"&amp;").replace(/"/g,"&quot;")}"></option>`).join("")}
fillList("gpuList",gpuModels);fillList("cpuList",cpuModels);
function gpuClass(v){v=v.toLowerCase();
  if(/rtx 5090/.test(v))return 4;
  if(/rtx 5080|rtx 4090|rx 7900 xtx|rx 9070 xt|rx 7900 xt|rx 6900|rx 6950|rtx 3090|rtx 3090 ti|rtx 4080/.test(v))return 3;
  if(/rtx 4070|rtx 3080|rtx 3070|rx 7800|rx 7700|rx 6800|rx 6700|rx 6750|rtx 5070|rtx 5060 ti|rx 7900 gre/.test(v))return 2;
  if(/rtx 2060|rtx 3060|rtx 4060|rtx 5060|gtx 1660|gtx 1080|gtx 1070|rx 6600|rx 7600|rx 5700|arc a750|arc a770|arc b580/.test(v))return 1;
  return 0}
function cpuClass(v){v=v.toLowerCase();
  if(/threadripper|ultra 9|core i9-(12|13|14|15)|ryzen 9 (79|99|59|39)/.test(v))return 3;
  if(/ultra 7|core i7-(12|13|14|15)|ryzen 7 (7800x3d|9800x3d|5800x3d|5700x3d|7700|9700)|ryzen 9 (7900|7950|5900|5950)|core i9-(10|11)|ryzen 7 3700/.test(v))return 2;
  if(/core i[357]-|ultra 5|ryzen [3579] /.test(v))return 1;
  return 0}
function autoClassify(){const g=document.getElementById("gpuSelect").value,c=document.getElementById("cpuSelect").value,cool=Number(document.getElementById("cooling").value);let level=0;if(g&&!/не знаю|другая модель/i.test(g))level=Math.max(level,gpuClass(g));if(c&&!/не знаю|другая модель/i.test(c))level=Math.max(level,cpuClass(c));if(device==="pc")level=Math.max(level,cool);if(device==="pc")tier=Math.min(2,level);else if(device==="laptop")tier=Math.min(3,level);else if(device==="gpu"&&g)tier=Math.min(4,gpuClass(g));renderTiers();calculate()}
const fmt=n=>Math.round(n).toLocaleString("ru-RU");
function renderTiers(){const box=document.getElementById("tierChoices");box.innerHTML="";data[device].forEach((t,i)=>{const b=document.createElement("button");b.type="button";b.className="choice"+(i===tier?" active":"");b.setAttribute("aria-pressed",i===tier);b.innerHTML=`${i+1}. ${t.name}<small>${fmt(t.price[0])}–${fmt(t.price[1])} ₽</small>`;b.onclick=()=>{tier=i;renderTiers();calculate()};box.appendChild(b)});document.getElementById("tierHint").textContent=data[device][tier].hint}
function calculate(){
  const t=data[device][tier],h=document.getElementById("honey").checked,f=document.getElementById("fan").checked,o=document.getElementById("own").checked;
  let lo=t.price[0],hi=t.price[1];const items=[{name:"Обслуживание: "+t.name,lo,hi}];
  if(h){lo+=500;hi+=800;items.push({name:"Honeywell PTM7950 (доплата за материал и работу)",lo:500,hi:800})}
  if(f){lo+=400;hi+=600;items.push({name:"Профилактика вентилятора",lo:400,hi:600})}
  const w=document.getElementById("windows").checked;
  if(w){lo+=1500;hi+=2500;items.push({name:"Windows + драйверы + базовое ПО",lo:1500,hi:2500})}
  if(o){lo-=t.discount[1];hi-=t.discount[0];items.push({name:"Скидка за материалы клиента",lo:-t.discount[1],hi:-t.discount[0]})}
  document.getElementById("total").innerHTML=`${fmt(lo)}–${fmt(hi)} <small>₽</small>`;
  document.getElementById("baseLabel").textContent=names[device]+" · "+t.name;
  document.getElementById("summary").innerHTML=items.map(x=>`<div><span>${x.name}</span><span>${x.lo<0?"−":"+"}${fmt(Math.abs(x.lo))}–${fmt(Math.abs(x.hi))} ₽</span></div>`).join("");
  orderMessage=`Здравствуйте! Хочу уточнить обслуживание в ТехноРипер.
Устройство: ${names[device]}
Класс: ${t.name}
Модель: ${model||"не указана"}
Видеокарта: ${gpu||"не указана"}
Процессор: ${cpu||"не указан"}
Охлаждение: ${cool}
Доп. опции: ${[h?"Honeywell PTM7950":"",f?"профилактика вентилятора":"",w?"Windows + драйверы":"",o?"свои расходники":""].filter(Boolean).join(", ")||"нет"}
Предварительная стоимость: ${fmt(lo)}–${fmt(hi)} ₽.`;

  document.getElementById("orderLink").href="https://vk.me/technoriper?ref=calculator";
Устройство: ${names[device]}
Класс: ${t.name}
Модель: ${model||"не указана"}
Видеокарта: ${gpu||"не указана"}
Процессор: ${cpu||"не указан"}
Охлаждение: ${cool}
Доп. опции: ${[h?"Honeywell PTM7950":"",f?"профилактика вентилятора":"",w?"Windows + драйверы":"",o?"свои расходники":""].filter(Boolean).join(", ")||"нет"}
Предварительная стоимость: ${fmt(lo)}–${fmt(hi)} ₽.`;

  const orderLink=document.getElementById("orderLink");
  orderLink.href="https://vk.me/technoriper";

  let copyButton=document.getElementById("copyOrderButton");
  if(!copyButton){
    copyButton=document.createElement("button");
    copyButton.id="copyOrderButton";
    copyButton.type="button";
    copyButton.className="btn btn-ghost";
    copyButton.textContent="Скопировать заявку";
    orderLink.insertAdjacentElement("afterend",copyButton);
  }

  copyButton.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(msg);
      copyButton.textContent="Заявка скопирована ✓";
    }catch(error){
      copyButton.textContent="Не удалось скопировать";
    }
  };
}
document.querySelectorAll("[data-device]").forEach(b=>{
  b.setAttribute("aria-pressed",b.classList.contains("active"));
  b.addEventListener("click",()=>{device=b.dataset.device;tier=0;document.querySelectorAll("[data-device]").forEach(x=>{const on=x===b;x.classList.toggle("active",on);x.setAttribute("aria-pressed",on)});renderTiers();calculate()})
});
["honey","fan","own","windows"].forEach(id=>document.getElementById(id).addEventListener("change",calculate));
document.getElementById("cooling").addEventListener("change",autoClassify);
document.getElementById("model").addEventListener("input",calculate);
["gpuSelect","cpuSelect"].forEach(id=>document.getElementById(id).addEventListener("change",autoClassify));
renderTiers();calculate();
document.getElementById("orderLink").addEventListener("click",()=>{
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(orderMessage).catch(()=>{});
  }
});
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
function setMenu(open){
  menuToggle.setAttribute("aria-expanded",String(open));
  navLinks.classList.toggle("open",open);
}
menuToggle.addEventListener("click",()=>setMenu(menuToggle.getAttribute("aria-expanded")!=="true"));
navLinks.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
document.addEventListener("click",e=>{if(!e.target.closest(".site-header"))setMenu(false)});
