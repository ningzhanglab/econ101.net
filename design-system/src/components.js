// Each block runs only when its component is on the page.
// Slider
if (one("#slips")) {
  const S = [21.09,20.6,20.12,19.64,19.17,18.7,18.23,17.76,17.31,16.85,16.4,15.95,15.5,15.06,14.62,14.19,13.75,13.33,12.9,12.48,12.06,11.64];
  const r = one("#slips"), slide = () => {
    const n = +r.value;
    one("#slipn").textContent = n + " of 21";
    one("#slipm").textContent = "$" + S[n].toFixed(2);
    one("#slipt").textContent = "average of " + (246 + n) + " numbers, " + (n ? n + " of them code" + (n > 1 ? "s" : "") : "all of them wages");
    r.style.setProperty("--p", (n / 21) * 100 + "%");
    one("#slide").classList.toggle("bad", n > 0);
  };
  r.oninput = slide; slide();
}
// Three places
if (one("[name=pl]")) {
  const P = [["New line is here", "Shown as a change", "Still the old version"], ["New line is here", "In the history", "Still the old version"], ["New line is here", "In the history", "New line is here"]];
  const on = [[1, 0, 0], [1, 1, 0], [1, 1, 1]];
  const place = () => { const k = +one("[name=pl]:checked").value; all(".three .st").forEach((e, i) => { e.textContent = P[k][i]; e.classList.toggle("on", !!on[k][i]); e.parentElement.classList.toggle("has", !!on[k][i]); }); };
  all("[name=pl]").forEach((e) => (e.onchange = place)); place();
}
// Write and preview
if (one("#md")) {
  // Headings, lists and bold only. Text goes in as text, never as HTML.
  const draw = () => {
    const out = one("#mdout"); out.replaceChildren(); let ul = null;
    for (const line of one("#md").value.split("\n")) {
      const m = /^(#{1,2}|[-*])\s+(.*)$/.exec(line);
      if (!line.trim()) { ul = null; continue; }
      const li = m && !m[1].startsWith("#");
      const el = document.createElement(!m ? "p" : li ? "li" : m[1].length === 1 ? "h4" : "h5");
      (m ? m[2] : line).split(/(\*\*[^*]+\*\*)/).forEach((t) => {
        if (/^\*\*.+\*\*$/.test(t)) { const b = document.createElement("strong"); b.textContent = t.slice(2, -2); el.append(b); } else el.append(t);
      });
      if (li) { if (!ul) out.append((ul = document.createElement("ul"))); ul.append(el); } else { ul = null; out.append(el); }
    }
  };
  one("#md").oninput = draw; draw();
}
// Slider with a chart and text
if (one("#w6")) {
  const r = one("#w6"), x = (v) => 20 + (v / 60) * 560;
  const f = () => {
    const v = +r.value, m = (100 + v) / 6;
    r.style.setProperty("--p", (v / 60) * 100 + "%");
    one("#w6o").textContent = one("#w6a").textContent = "$" + v;
    one("#w6b").textContent = "$" + m.toFixed(2);
    one("#w6t").textContent = "average $" + m.toFixed(2);
    one("#w6d").setAttribute("cx", x(v));
    one("#w6m").setAttribute("transform", `translate(${x(m)} 0)`);
  };
  r.oninput = f; f();
}
// Word cards
{
  all(".gloss").forEach((g) => {
    const t = g.querySelector(".tip"), show = () => {
      g.classList.remove("off");
g.style.setProperty("--dx", "0px");
      requestAnimationFrame(() => {
        const over = t.getBoundingClientRect().right + 16 - document.documentElement.clientWidth;
        if (over > 0) g.style.setProperty("--dx", -over + "px");
      });
    };
    addEventListener("resize", show);
    g.addEventListener("mouseenter", show);
    g.addEventListener("focusin", show);
    g.onkeydown = (e) => { if (e.key === "Escape") g.classList.add("off"); };
  });
}
// Practice components: Watch, Fill in, Move one number, Build, Guess
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(c,x,f)=>{const b=el("button",c,x);b.type="button";b.onclick=f;return b};
// Text only: whatever a reader types is shown as text and never becomes part of the page
const rich=(p,s)=>{String(s).split("`").forEach((x,i)=>p.append(i%2?el("code","",x):x));return p};
function tell(box,kind,head,text,py){box.className="fb "+kind;box.replaceChildren();if(!head)return;const p=el("p");p.append(el("b","",head)," ");rich(p,text||"");box.append(p);
 if(py){const q=el("p","","Python would say:");q.append(el("span","py",py));box.append(q)}}
const conf=w=>JSON.parse($("script",w).textContent);
// a long line of code may break after a bracket, a dot or a sign, never inside a word
const code=(b,s)=>{s.split(/(?<=[(\[=])/).forEach((x,i)=>{if(i)b.append(el("wbr"));b.append(x)});return b};

// Watch
$$("[data-watch]").forEach(w=>{const li=$$(".stack>li",w),cs=$$(".codeb button",w),[b,n]=$$(".btns .btn",w),dots=$(".dots",w),go=n.textContent;let k=0;
 const bars=li.map(()=>{const i=el("i");dots.append(i);return i}),c=el("span");dots.append(c);
 const show=()=>{li.forEach((x,i)=>x.classList.toggle("on",i===k));cs.forEach((x,i)=>{const on=i==li[k].dataset.line;x.classList.toggle("on",on);on?x.setAttribute("aria-current","step"):x.removeAttribute("aria-current")});
  bars.forEach((x,i)=>x.classList.toggle("on",i<=k));c.textContent=k+1+" of "+li.length;b.disabled=!k;n.textContent=k===li.length-1?"Start again":go;$(".sr",w).textContent=$("p",li[k]).textContent};
 b.onclick=()=>{k--;show();if(!k)n.focus()};n.onclick=()=>{k=(k+1)%li.length;show()};
 cs.forEach((x,i)=>x.onclick=()=>{k=li.findIndex(l=>l.dataset.line==i);show()});show()});

// Fill in. A new question needs only a table, a column, a sign, a value and a hint.
$$("[data-fill]").forEach(w=>{const Q=conf(w),names=$$("th",w).map(x=>x.textContent),rows=$$("tbody tr",w),val=x=>/^-?\d+(\.\d+)?$/.test(x)?+x:x,data=rows.map(r=>[...r.cells].map(c=>val(c.textContent)));
 const ins=$$(".slot input",w),slots=$$(".slot",w),fb=$(".fb",w),chips=$(".chips",w),[go,hint,next]=$$(".btns .btn",w),what=["a column","a sign","a value"];let q=0;
 const clear=()=>{slots.forEach(s=>s.classList.remove("bad","good"));rows.forEach(r=>r.className="");tell(fb,"")};
 function pick(i){slots.forEach((s,j)=>s.classList.toggle("cur",i===j));chips.replaceChildren(el("small","","Type "+what[i]+", or choose one:"));
  Q[q].chips[i].forEach(c=>chips.append(btn("chip",c,()=>{ins[i].value=c;clear();const e=ins.findIndex(x=>!x.value);if(e>=0){pick(e);$(".chip",chips).focus({preventScroll:true})}else go.focus({preventScroll:true})})))}
 // The blanks are as wide as the longest choice.
 ins.forEach((x,i)=>{x.style.width=`max(${i?46:104}px,${Math.max(...Q.flatMap(t=>t.chips[i]).map(c=>c.length))}ch + 17px)`});
 function load(){$(".hd b",w).textContent=Q[q].task;ins.forEach(x=>x.value="");hint.textContent="Give me a hint";hint.hidden=false;clear();pick(0);next.hidden=true}
 function check(){const t=Q[q],text=typeof t.val==="string";let curly=false;const [A,O,V]=ins.map(x=>{const s=x.value.trim();if(/[“”‘’]/.test(s))curly=true;return s.replace(/[“”]/g,'"').replace(/[‘’]/g,"'")});clear();
  const bad=(i,h,m,py)=>{pick(i);slots[i].classList.add("bad");tell(fb,"no",h,m,py)},e=[A,O,V].findIndex(x=>!x);if(e>=0)return bad(e,"One blank is still empty.","It needs "+what[e]+".");
  const isWord=s=>/^[A-Za-z_]\w*$/.test(s),quoted=s=>s.match(/^(["'])([^"']*)\1$/),signs={">":["more than",(x,n)=>x>n],">=":["at least",(x,n)=>x>=n],"<":["less than",(x,n)=>x<n],"<=":["at most",(x,n)=>x<=n],"==":["exactly",(x,n)=>x===n],"!=":["anything except",(x,n)=>x!==n]};
  const m=quoted(A),str=quoted(V),num=/^-?\d+(\.\d+)?$/.test(V);
  // Mistakes that stop Python from reading the line come first, as they do in Python.
  if(!m&&!isWord(A))return bad(0,"Python cannot read this blank.",/["']/.test(A)?"A quote is missing. Put one at each end.":"A column name goes here, in quotes.","SyntaxError");
  if(O==="=")return bad(1,"One equals sign does not compare.","`=` stores a value. Use a comparison sign, such as `>` or `==`.","SyntaxError: cannot assign to subscript here. Maybe you meant '==' instead of '='?");
  if(O==="=>"||O==="=<")return bad(1,"The two signs are in the wrong order.","The equals sign comes second: `"+O[1]+"=`.","SyntaxError: invalid syntax");
  if(!signs[O])return bad(1,"This is not a comparison sign.","Use `>`, `<`, `>=`, `<=`, `==` or `!=`.");
  if(!num&&!str&&!isWord(V))return bad(2,/["']/.test(V)?"A quote is missing.":text?"Python cannot read this blank.":"Write only the number.",/["']/.test(V)?"Put one at each end.":text?"Text from the data goes here, in quotes.":"No dollar sign, no unit and no comma.","SyntaxError");
  if(!m)return bad(0,"The quotes are missing.","`"+A+"` is a name from the table, so it needs quotes. Without them, Python looks for something you made earlier.","NameError: name '"+A+"' is not defined");
  const ci=names.indexOf(m[2]);
  if(ci<0){const near=names.find(c=>{const s=m[2].trim().toLowerCase();return s===c||s===c+"s"||s+"s"===c});return bad(0,"The table has no column with this name.",near?"Almost. It must match exactly: `"+near+"`.":"Look at the first row of the table and copy a name from there.","KeyError: '"+m[2]+"'")}
  if(!num&&!str)return bad(2,text?"The quotes are missing.":"Python does not know this word.",text?"`"+V+"` is text from the data, so it needs quotes. Without them, Python looks for something you made earlier.":"A number goes here, without quotes.","NameError: name '"+V+"' is not defined");
  const numbers=typeof data[0][ci]==="number",order=/[<>]/.test(O);
  if(numbers&&str&&(order||names[ci]===t.col))return bad(2,"Numbers do not take quotes.","With quotes, `"+V+"` is a piece of text, and the column holds numbers.",order?"TypeError: Invalid comparison between dtype=int64 and str":"");
  if(!numbers&&num&&order)return bad(names[ci]===t.col?1:0,"This column holds text, not numbers.",names[ci]===t.col?"“More than” makes no sense here. Which sign means “exactly this”?":"You cannot ask whether a word is larger than a number. Which column fits the question?","TypeError: '"+O+"' not supported between instances of 'str' and 'int'");
  const v=num?+V:str[2],keep=data.map(r=>signs[O][1](r[ci],v)),who=data.filter((r,i)=>keep[i]).map(r=>r[0]),got=who.length?"It keeps "+who.join(", ")+".":"It keeps nobody.";
  rows.forEach((r,i)=>r.className=keep[i]?"keep":"drop");
  if(names[ci]!==t.col)return bad(0,"It runs, but it answers another question.",got+" You compared `"+names[ci]+"`. Which column is the question about?");
  if(v!==t.val)return bad(2,text?"It runs, but this is another text.":"It runs, but with another limit.",got+(text?num?" The column holds text, so this value needs to be text too.":" The text must match exactly, also in small and capital letters.":" Read the number in the question again."));
  if(O!==t.op)return bad(1,"It runs, but the sign says something else.",got+" `"+O+"` means “"+signs[O][0]+" "+v+"”. "+t.edge);
  slots.forEach(s=>{s.classList.remove("cur");s.classList.add("good")});chips.replaceChildren();hint.hidden=true;next.hidden=q===Q.length-1;
  tell(fb,"yes","Right.",got+" "+t.yes+(curly?" One warning: your keyboard typed curly quotes. Python needs straight ones.":""))}
 $("form",w).onsubmit=e=>{e.preventDefault();check()};
 hint.onclick=()=>{const t=Q[q];if(hint.textContent==="Show the answer"){['"'+t.col+'"',t.op,typeof t.val==="string"?'"'+t.val+'"':String(t.val)].forEach((x,i)=>ins[i].value=x);return check()}clear();tell(fb,"","A hint.",t.hint);hint.textContent="Show the answer"};
 next.onclick=()=>{q++;load();ins[0].focus({preventScroll:true})};
 ins.forEach((x,i)=>{x.addEventListener("focus",()=>pick(i));x.oninput=()=>{clear();hint.hidden=false}});load()});

// Move one number. Everything shown comes from the data beside it.
$$("[data-slide]").forEach(w=>{const D=conf(w),r=$("input",w),box=$(".chart",w),[va,vb]=$$(".read b",w),say=$(".tell span:last-child",w),goal=$(".goal",w);let won=false;
 $(".ghost",w).textContent=D.say.reduce((a,b)=>b.length>a.length?b:a);
 const NS="http://www.w3.org/2000/svg",s=(t,o,x)=>{const e=document.createElementNS(NS,t);for(const k in o)e.setAttribute(k,o[k]);if(x!=null)e.textContent=x;return e};
 function draw(){const W=box.clientWidth,H=box.clientHeight,L=36,R=W-10,T=22,B=H-40,X=x=>L+(x-D.x[0])/(D.x.at(-1)-D.x[0])*(R-L),Y=y=>B-y/D.top*(B-T),i=+r.value;
  const g=s("svg",{viewBox:`0 0 ${W} ${H}`,role:"img","aria-label":D.alt});
  g.append(s("text",{x:0,y:10,fill:"#586572"},D.ylabel));
  D.yt.forEach(y=>g.append(s("line",{x1:L,x2:R,y1:Y(y),y2:Y(y),stroke:"#dfe4e8"}),s("text",{x:L-14,y:Y(y)+4,"text-anchor":"end",fill:"#586572"},y)));
  D.xt.forEach(x=>g.append(s("text",{x:X(x),y:B+20,"text-anchor":x===D.x.at(-1)?"end":"middle",fill:"#586572"},x)));g.append(s("text",{x:(L+R)/2,y:B+37,"text-anchor":"middle",fill:"#586572"},D.xlabel));
  g.append(s("line",{x1:X(D.x[i]),x2:X(D.x[i]),y1:T,y2:B,stroke:"#7b8894","stroke-dasharray":"2 4"}));
  D.lines.forEach(l=>{const pts=a=>a.map((y,j)=>X(D.x[j])+","+Y(y)).join(" ");if(l.grow)g.append(s("polyline",{points:pts(l.y),fill:"none",stroke:"#c5ced6","stroke-width":2}));
   g.append(s("polyline",{points:pts(l.grow?l.y.slice(0,i+1):l.y),fill:"none",stroke:l.color,"stroke-width":2.5,"stroke-dasharray":l.dash||"none"}));if(l.name)g.append(s("text",{x:X(l.at[0]),y:Y(l.at[1]),fill:l.color,"font-weight":600},l.name))});
  const a=Y(D.lines[0].y[i]),b=Y(D.lines[1].y[i]);if(Math.abs(a-b)>1)g.append(s("line",{x1:X(D.x[i]),x2:X(D.x[i]),y1:a,y2:b,stroke:"#9c420c","stroke-width":5}));
  D.lines.filter(l=>l.dot).forEach(l=>g.append(s("circle",{cx:X(D.x[i]),cy:Y(l.y[i]),r:7,fill:l.color,stroke:"#fff","stroke-width":2.5})));
  box.replaceChildren(g);va.textContent=D.a[i];vb.textContent=D.b[i];const hit=i>=D.goal.at&&i<=D.goal.at+(D.goal.near||0);vb.style.color=hit?"var(--good)":"";say.textContent=D.say[i];r.setAttribute("aria-valuetext",D.a[i]+". "+D.say[i]);r.style.setProperty("--p",i/r.max*100+"%");
  if(hit&&!won&&moved){won=true;goal.classList.add("done");goal.replaceChildren(el("b","","✓ Found it. "),D.goal.done)}}
 let moved=false;r.oninput=()=>{moved=true;draw()};new ResizeObserver(draw).observe(box);draw()});

// Build. Each line says what it makes and what it needs; the messages follow from that.
$$("[data-build]").forEach(w=>{const D=conf(w),N=D.plan.length,sl=$(".slots",w),pool=$(".pool",w),fb=$(".fb",w),[go,hint,again]=$$(".btns .btn",w);let P,cur,plan=false,mark;
 function draw(focus){sl.replaceChildren();pool.replaceChildren();
  for(let i=0;i<N;i++){const li=el("li"),k=P[i];li.append(el("small","",plan?D.plan[i]:""));let b;
   if(k==null){b=btn("pick empty"+(i===cur?" cur":""),i===cur?"Choose a line below":"Empty",()=>{cur=i;draw("s"+i)});b.setAttribute("aria-label",`Line ${i+1}, empty`)}
   else{b=btn("pick "+(mark&&mark.i===i?"bad":mark&&mark.ok?"good":""),null,()=>{P[i]=null;cur=i;mark=null;tell(fb,"");draw("s"+i)});code(b,D.lines[k].code);b.setAttribute("aria-label",`Line ${i+1}: ${D.lines[k].code}. Take it out`)}
   b.dataset.f="s"+i;li.append(b);sl.append(li)}
  D.start.filter(k=>!P.includes(k)).forEach(k=>{const li=el("li"),b=btn("pick",null,()=>{if(cur<0)return;P[cur]=k;mark=null;tell(fb,"");cur=P.findIndex(x=>x==null);draw(cur<0?"go":"p")});code(b,D.lines[k].code);b.disabled=cur<0;b.dataset.f="p";li.append(b);pool.append(li)});
  $(".poolh",w).textContent=cur<0?"Left over. To swap a line, select it above.":"Lines to choose from";go.disabled=P.every(x=>x==null);
  if(focus==="go")go.focus({preventScroll:true});else if(focus){const t=$(`[data-f="${focus}"]`,w);t&&t.focus({preventScroll:true})}}
 const reset=()=>{P=Array(N).fill(null);cur=0;mark=null;tell(fb,"")};
 go.onclick=()=>{const have={},flaw={};let e=null;
  for(let i=0;i<N&&!e;i++){const L=D.lines[P[i]];if(!L){if(P.slice(i).some(x=>x!=null)||i<N)e={i,gap:1};break}
   if(L.needs&&!have[L.needs]){e={i,L};break}if(L.makes)have[L.makes]=1;if(L.flaw)flaw[L.makes]=L.flaw;else if(L.makes)flaw[L.makes]=flaw[L.needs]}
  if(e&&e.L){mark={i:e.i};draw();return tell(fb,"no",`Line ${e.i+1} runs too early.`,`It uses \`${e.L.needs}\`, but no line above has made it yet.`,`NameError: name '${e.L.needs}' is not defined`)}
  if(e){mark=null;cur=e.i;draw();return tell(fb,"",e.i?"These lines can run.":"The first line is empty.",e.i?`Now line ${e.i+1} is empty. What does line ${e.i+1} have to do?`:"What does Python need before anything else?")}
  const f=flaw[D.lines[P[N-1]].needs];if(f){const i=P.findIndex(k=>D.lines[k].flaw);mark={i};draw();return tell(fb,"no","It runs, but the answer is wrong.",f)}
  mark={ok:1};draw();tell(fb,"yes","Right. This program prints:","");fb.append(el("span","out",D.prints));fb.append(rich(el("p"),D.yes))};
 hint.onclick=()=>{plan=!plan;hint.textContent=plan?"Hide the plan":"Show the plan";draw()};again.onclick=()=>{reset();draw("s0")};reset();draw()});

// Guess
$$("[data-guess]").forEach(w=>{const D=conf(w),r=$("input",w),gv=$(".gv",w),cmp=$(".cmp",w),calc=$(".calc",w),fb=$(".fb",w),[go,skip]=$$(".btns .btn",w),m=x=>String(x).replace("-","−"),at=x=>(x-r.min)/(r.max-r.min)*100+"%";
 const hide=()=>{cmp.hidden=true;calc.classList.remove("on");tell(fb,"")};
 r.oninput=()=>{gv.textContent=m(r.value);go.disabled=false;r.style.setProperty("--p",at(r.value));hide()};
 function look(g){hide();cmp.replaceChildren();cmp.hidden=false;calc.classList.add("on");const mark=(x,c,t)=>{const d=el("div",c);d.style.left=at(x);d.append(el("b","",t));cmp.append(d)};
  if(g!==null){const i=el("i");i.style.left=at(Math.min(g,D.answer));i.style.width=Math.abs(g-D.answer)/(r.max-r.min)*100+"%";cmp.append(i)}mark(D.answer,"p","Python: "+m(D.answer));if(g!==null)mark(g,"","You: "+m(g));
  if(g===null)return tell(fb,"",`The answer is ${m(D.answer)}.`,D.none);if(g===D.answer)return tell(fb,"yes","You saw it coming.",D.right);
  const c=D.cases[g];if(c)return tell(fb,"no",c[0],c[1]);const d=Math.abs(g-D.answer);tell(fb,d<=5?"yes":"no",d<=5?"Very close.":`You are ${d} away.`,D.none)}
 go.onclick=()=>look(+r.value);skip.onclick=()=>look(null);r.style.setProperty("--p","50%")});
}
