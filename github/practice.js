
(function(){
"use strict";
var current=0, total=6, visited=new Set([0]), maxReached=0;
var SIM_DEFAULT='# My Economics Notes\n\nA small project about economic research.';
var sim={step:0,name:'my-econ-notes',draft:SIM_DEFAULT,private:true,commit:''};
var agentMode='local',reviewStage=0,platform='mac';
var concepts=[
 {title:'Project folder',small:'This is where your actual files live.',desc:'Open a README, note, or document in your usual editor. Change and save it there; the GitHub Desktop app will notice the changed file.',path:'Documents / my-econ-notes / README.md'},
 {title:'GitHub Desktop',small:'This app shows what changed.',desc:'Select your project, inspect the Changes tab, save a named checkpoint with Commit, and share it using Push or Publish repository.',path:'GitHub Desktop → Changes → Commit → Push'},
 {title:'GitHub.com',small:'The shared website for the project.',desc:'See the uploaded project, discuss tasks in Issues, and review proposed changes using Pull Requests. Pull new online changes into your local folder with Desktop.',path:'github.com / your-account / my-econ-notes'}
];
var collabs=[
 {label:'THE TASK',title:'Issue: a clear to-do item',detail:'A teammate notices that the research note never defines “unemployment rate”. They open an Issue: “Explain the measurement and its units.” No files change yet.',extra:'Issue = what needs to be done, by whom, and how to tell it is finished.'},
 {label:'THE SAFE WORKSPACE',title:'Branch: try the change separately',detail:'They create a branch named docs/variable-definitions. The current main version of the paper stays unchanged while they prepare a correction.',extra:'Branch = a separate version where you can work without replacing the accepted main immediately.'},
 {label:'THE PROPOSAL',title:'Pull Request: show the exact difference',detail:'The PR adds: “Unemployment rates are reported in percent. A move from 5.0% to 4.5% is a decline of 0.5 percentage points.” A reviewer can read those exact lines before accepting them.',extra:'Pull Request = “Please review my proposed change.” It does not mean the change is already accepted.'},
 {label:'THE ACCEPTANCE',title:'Merge: adopt the reviewed change',detail:'After checking the wording, the team merges the PR into main. To see the accepted version locally, they switch to main in GitHub Desktop, Fetch origin, and Pull origin.',extra:'Merge = combine the approved change into the accepted branch; Pull = update your computer.'}
];
var terms=[
 ['Repository','A project folder with tracked history.'],
 ['README','The file that explains what a project is about.'],
 ['Clone','Make a connected copy of an online project on your computer.'],
 ['Changes','The files or lines edited since the last local checkpoint.'],
 ['Commit','Save a named checkpoint of selected changes locally.'],
 ['Push','Send your local saved commits to GitHub.com.'],
 ['Pull','Bring online updates into your local branch.'],
 ['Branch','A separate line of work; useful for experiments.'],
 ['Issue','A task, problem, or question recorded on GitHub.'],
 ['Pull Request','A proposal for others to review before merging.'],
 ['Merge','Accept one branch’s changes into another branch.'],
 ['History','A record of the checkpoints already saved.']
];
function e(v){return String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function $id(id){return document.getElementById(id)}
function status(id,message){$id(id).textContent=message}
function goto(n){location.hash='chapter-'+n;}
document.querySelectorAll('[data-platform]').forEach(function(b){b.addEventListener('click',function(){
 platform=b.getAttribute('data-platform');
 document.querySelectorAll('[data-platform]').forEach(function(x){var active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});
 updatePracticeHelp(sim.step);
})});
$id('showDiff').addEventListener('click',function(){var box=$id('introDiff');box.hidden=!box.hidden;this.textContent=box.hidden?'See an example of “what changed” ↓':'Hide the example ↑'});
document.querySelectorAll('[data-place]').forEach(function(btn){btn.addEventListener('click',function(){var i=Number(btn.getAttribute('data-place')),item=concepts[i];document.querySelectorAll('[data-place]').forEach(function(b){b.classList.toggle('selected',b===btn)});$id('placeDetail').innerHTML='<div>'+(i+1)+' / SELECTED PLACE</div><h3>'+e(item.title)+'</h3><p>'+e(item.desc)+'</p><div>'+e(item.path)+'</div>'})});
function renderCollab(n){document.querySelectorAll('[data-collab]').forEach(function(b){b.classList.toggle('active',Number(b.getAttribute('data-collab'))===n)});var item=collabs[n];$id('collabDisplay').innerHTML='<div>'+e(item.label)+'</div><h3>'+e(item.title)+'</h3><p>'+e(item.detail)+'</p><div>'+e(item.extra)+'</div><div>'+(n>0?'<button data-cprev="'+(n-1)+'">← Back</button> ':'')+(n<3?'<button data-cnext="'+(n+1)+'">See next step →</button> ':'<button data-cnext="0">Replay example ↺</button> ')+'</div>';document.querySelectorAll('[data-cnext],[data-cprev]').forEach(function(b){b.addEventListener('click',function(){renderCollab(Number(b.getAttribute('data-cnext')||b.getAttribute('data-cprev')))})})}
document.querySelectorAll('[data-collab]').forEach(function(b){b.addEventListener('click',function(){renderCollab(Number(b.getAttribute('data-collab')))})});
var platformHelp={
 mac:['File → New repository…','Repository → Show in Finder','GitHub Desktop → Changes','GitHub Desktop → Commit to main','GitHub Desktop → Publish repository'],
 windows:['File → New repository…','Repository → Show in Explorer','GitHub Desktop → Changes','GitHub Desktop → Commit to main','GitHub Desktop → Publish repository']
};
var practiceHints=[
 'Use a short name such as my-econ-notes. In the real app, select “Initialize this repository with a README”.',
 'Add one sentence describing your project, then Save. A README is simply a plain-text introduction to your project.',
 'Green means added text; red means removed text. If something is wrong, click Edit again before saving a checkpoint.',
 'Try “Add my research note” as the Summary. A Commit saves a checkpoint locally but does not upload it.',
 'Keep the private checkbox selected for practice. Publishing sends the repository to GitHub.com in the real app.',
 'Nice! Next time: edit a file → review it → Commit → Push origin. You only Publish the repository the first time.'
];
var simHelps=[
 ['1 · Create a repository','In the actual app, use File → New repository…. Choose a name and initialize it with a README. This is a folder on your computer, not yet online.'],
 ['2 · Edit your README','Open README.md in your normal text editor and save it. For this practice, edit the text in the simulated editor.'],
 ['3 · Review the Changes tab','GitHub Desktop shows added and removed lines. Check unexpected deletions before you save a checkpoint.'],
 ['4 · Commit locally','Write a short Summary and choose Commit to main. A commit saves a labeled checkpoint on your own computer.'],
 ['5 · Publish privately','Click Publish repository. Choose “Keep this code private” for a personal practice project before publishing.'],
 ['Practice complete!','Your simulated project is online only inside this exercise. Repeat in the real app to create an actual GitHub repository.']
];
function updatePracticeHelp(st){
 var menus=platformHelp[platform],menu=st<=4?menus[st]:'Repository → View on GitHub';
 $id('simHelp').innerHTML='<div>WHAT TO DO IN THE REAL APP</div><h3>'+e(simHelps[st][0])+'</h3><p>'+e(simHelps[st][1])+'</p><div><div><b>Actual menu or button</b>'+e(menu)+'</div></div><div><button type="button" id="showSimHint" aria-expanded="false">Show me a hint</button> </div><div id="simHintText" hidden>'+e(practiceHints[st])+'</div><p>This is a simulation: it never connects to GitHub.</p>';
 $id('showSimHint').addEventListener('click',function(){var box=$id('simHintText');box.hidden=!box.hidden;this.setAttribute('aria-expanded',String(!box.hidden));this.textContent=box.hidden?'Show me a hint':'Hide hint ↑'});
}
function renderSim(){var st=sim.step,b=$id('simBody'),labels=['Create','Edit','Review','Commit','Publish','Done'];
  $id('simSteps').innerHTML=labels.map(function(label,i){return '<span>'+(i<st?'✓ ':(i+1)+'. ')+e(label)+'</span> '}).join('');
  updatePracticeHelp(st);
  if(st===0)b.innerHTML='<div>FILE → NEW REPOSITORY…</div><h3>Create a project folder</h3><label for="repoName">Project name</label><input id="repoName" value="'+e(sim.name)+'" maxlength="36"><div>Your computer / Documents / <span id="repoFolderName">'+e(sim.name)+'</span> </div><label><input type="checkbox" checked disabled> Initialize with README (recommended)</label><div><button id="createRepo">Create repository →</button> </div><div id="simError" role="status"></div>';
  if(st===1)b.innerHTML='<div>EDIT IN YOUR NORMAL TEXT EDITOR</div><h3>Write one sentence in README.md</h3><p>A README introduces your project. Change or add a line in the box below.</p><label for="editorText">README.md</label><textarea id="editorText" spellcheck="false">'+e(sim.draft)+'</textarea><div><button type="button" id="fillExample">Use an example sentence</button> <span>Or type your own sentence above.</span> </div><div><button type="button" id="backToCreate">← Previous step</button> <button id="saveEdit">Save file →</button> </div><div id="simError" role="status"></div>';
  if(st===2){var diff=diffLines(SIM_DEFAULT,sim.draft);b.innerHTML='<div>GITHUB DESKTOP → CHANGES</div><h3>Review what you changed</h3><p>Green = new lines. Red = removed lines. Does the change look right?</p><div> <strong>README.md</strong> <span>Modified</span> </div><div>'+diff+'</div><div><button id="editAgain">← Edit again</button> <button id="reviewDone">Looks right →</button> </div>'}
  if(st===3)b.innerHTML='<div>GITHUB DESKTOP → COMMIT</div><h3>Save a checkpoint</h3><p>GitHub Desktop saves your changes to the local project history. This does <strong>not</strong> upload them yet.</p><label for="commitSummary">Summary (what did you change?)</label><input id="commitSummary" value="Update my research notes"><div>Branch: main · File changed: README.md</div><div><button id="commitNow">Commit to main →</button> </div><div id="simError" role="status"></div>';
  if(st===4)b.innerHTML='<div>GITHUB DESKTOP → PUBLISH REPOSITORY</div><h3>Share your project online</h3><p>Your checkpoint was saved locally. Now publish the repository to GitHub.com.</p><div>✓ <strong>'+e(sim.name)+'</strong><span>1 local commit</span> </div><label><input type="checkbox" id="makePrivate" '+(sim.private?'checked':'')+'> Keep this code private</label><p>For your first practice project, private is a good default.</p><div><button id="publishNow">Publish repository →</button> </div><div id="privacyWarning" role="status"></div>';
  if(st===5)b.innerHTML='<div>CONGRATULATIONS</div><h3>You completed the practice!</h3><div><strong>Simulated GitHub.com project</strong><code>your-account / '+e(sim.name)+' / README.md</code><p>✓ Your README was edited<br>✓ Saved checkpoint: '+e(sim.commit)+'<br>✓ Published '+(sim.private?'privately':'publicly')+' (in simulation only)</p></div><p>You can now repeat the same sequence in the real GitHub Desktop app. For your <strong>second</strong> edit, you will usually click <strong>Commit</strong> and then <strong>Push origin</strong> (not Publish repository again).</p><div><button id="restartSim">Replay exercise ↺</button> <button id="afterSim">Next lesson →</button> </div>';
  bindSim(st);
}
function diffLines(oldText,newText){var olds=oldText.split('\n'),news=newText.split('\n'),out=[];olds.forEach(function(line){if(!news.includes(line))out.push('<div>− '+e(line||' ')+'</div>')});news.forEach(function(line){out.push('<div>'+(olds.includes(line)?'  ':'+ ')+e(line||' ')+'</div>')});return out.join('')}
function bindSim(st){
 if(st===0){$id('repoName').addEventListener('input',function(){var a=$id('repoFolderName');if(a)a.textContent=this.value});$id('createRepo').addEventListener('click',function(){var name=$id('repoName').value.trim();if(!/^[a-z0-9][a-z0-9._-]{1,35}$/i.test(name))return status('simError','Choose a name with 2–36 letters, numbers, dots, underscores, or dashes.');sim.name=name;sim.step=1;renderSim()})}
 if(st===1){
   $id('fillExample').addEventListener('click',function(){var box=$id('editorText');if(!box.value.includes('I use GitHub to track changes in my notes.'))box.value=box.value.trimEnd()+'\n\nI use GitHub to track changes in my notes.';box.focus()});
   $id('backToCreate').addEventListener('click',function(){sim.draft=$id('editorText').value;sim.step=0;renderSim()});
   $id('saveEdit').addEventListener('click',function(){var t=$id('editorText').value;if(t.trim()===SIM_DEFAULT.trim()||!t.trim())return status('simError','Try changing at least one sentence before saving.');sim.draft=t;sim.step=2;renderSim()});
 }
 if(st===2){$id('editAgain').addEventListener('click',function(){sim.step=1;renderSim()});$id('reviewDone').addEventListener('click',function(){sim.step=3;renderSim()})}
 if(st===3)$id('commitNow').addEventListener('click',function(){var s=$id('commitSummary').value.trim();if(!s)return status('simError','Write a short Summary describing your change.');sim.commit=s;sim.step=4;renderSim()});
 if(st===4){$id('makePrivate').addEventListener('change',function(){sim.private=this.checked;status('privacyWarning',sim.private?'':'If you publish publicly, anyone can read the project. For practice, private is safer.')});$id('publishNow').addEventListener('click',function(){sim.step=5;renderSim()})}
 if(st===5){$id('restartSim').addEventListener('click',function(){sim={step:0,name:'my-econ-notes',draft:SIM_DEFAULT,private:true,commit:''};renderSim()});$id('afterSim').addEventListener('click',function(){goto(3)})}
}
function renderMode(){document.querySelectorAll('[data-mode]').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-mode')===agentMode)});var msg={
 local:'Local agent: it can edit the folder on your computer if you granted file access. Check GitHub Desktop → Changes (or History if it committed). First confirm the correct folder and branch.',
 cloud:'Cloud/connected agent: if it has permission, it may write to a separate online branch and open a Pull Request. Inspect the proposal on GitHub.com. After a merge, Fetch/Pull to update your computer.',
 chat:'Chat-only assistant: it may just return suggested text. Paste that text into your editor yourself, then review, Commit and Push in GitHub Desktop.'
};$id('agentModeText').textContent=msg[agentMode]}
document.querySelectorAll('[data-mode]').forEach(function(b){b.addEventListener('click',function(){agentMode=b.getAttribute('data-mode');renderMode()})});
$id('copyPrompt').addEventListener('click',function(){var s=$id('agentPrompt').innerText;if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){status('copyStatus','Copied!')}).catch(copyFallback)}else copyFallback();function copyFallback(){var t=document.createElement('textarea');t.value=s;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand('copy')}catch(ex){}t.remove();status('copyStatus',ok?'Copied!':'Select the instruction above and copy it manually.')}});
function renderReview(){var b=$id('agentReview');
 if(reviewStage===0)b.innerHTML='<div>PROPOSED CHANGES · NOT YET APPROVED</div><div><span> <strong>data_dictionary.md</strong> — explains column names</span> <span>In scope</span> </div><div><span> <strong>synthetic_county_panel.csv</strong> — changes a wage from $25 to $35</span> <span>Unexpected edit</span> </div><div><div>− Alpha,2024,5.0,25.0</div><div>+ Alpha,2024,5.0,35.0</div></div><p> The agent was asked to explain the data, <strong>not change the data</strong>. What should you do?</p><div><button id="requestFix">Request correction →</button> <button disabled title="Approval is disabled until the unexpected data edit is fixed">Approve change (not safe yet)</button> </div>';
 if(reviewStage===1)b.innerHTML='<div>REVISED PROPOSAL</div><div><span> <strong>data_dictionary.md</strong> — explains column names and units</span> <span>In scope</span> </div><p>✓ The extra CSV modification has been removed from this simulated proposal. For a real project, you would still check the full diff and the substance of the new explanation.</p><div><div>+ unemployment_rate_pct: unemployment rate, percent (%)</div><div>+ mean_hourly_wage_usd: nominal dollars per hour</div></div><div><button id="approveFix">Accept this simulated proposal →</button> <button id="reopenReview">Review original problem</button> </div>';
 if(reviewStage===2)b.innerHTML='<div><h3> Review complete</h3><p>You noticed an unauthorized data edit, asked for correction, checked the new proposal, and accepted it in the simulation.</p><p><strong>Real workflow:</strong> Review PR → request changes if needed → verify new diff → merge on GitHub.com → Pull into Desktop.</p></div><div><button id="replayReview">Replay review ↺</button> </div>';
 if(reviewStage===0)$id('requestFix').addEventListener('click',function(){reviewStage=1;renderReview()});
 if(reviewStage===1){$id('approveFix').addEventListener('click',function(){reviewStage=2;renderReview()});$id('reopenReview').addEventListener('click',function(){reviewStage=0;renderReview()})}
 if(reviewStage===2)$id('replayReview').addEventListener('click',function(){reviewStage=0;renderReview()});
}
function renderGlossary(q){q=(q||'').toLowerCase().trim();var hits=terms.filter(function(item){return (item[0]+' '+item[1]).toLowerCase().includes(q)});$id('glossary').innerHTML=hits.length?hits.map(function(item){return '<div><strong>'+e(item[0])+'</strong><p>'+e(item[1])+'</p></div>'}).join(''):'<p>No matching term. Try another word.</p>'}
$id('termSearch').addEventListener('input',function(){renderGlossary(this.value)});
$id('checkQuiz').addEventListener('click',function(){var selected=document.querySelector('input[name="quiz"]:checked');if(!selected){status('quizResponse','Choose an answer first.');return}if(selected.value==='b'){status('quizResponse','Correct! Review the exact changes before accepting AI work.');void 0}else{status('quizResponse','Try again. An agent’s “done” message is not proof of correctness.');void 0}});
renderCollab(0);renderMode();renderReview();renderGlossary('');renderSim();
})();