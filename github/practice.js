
(function(){
"use strict";
var SIM_DEFAULT='# My Economics Notes\n\nA small project about economic research.';
var sim={step:0,name:'my-econ-notes',draft:SIM_DEFAULT,private:true,commit:''};
var reviewStage=0,platform='mac';
function e(v){return String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function $id(id){return document.getElementById(id)}
function status(id,message){$id(id).textContent=message}
function goto(n){location.hash='chapter-'+n;}
document.querySelectorAll('[data-platform]').forEach(function(b){b.addEventListener('click',function(){
 platform=b.getAttribute('data-platform');
 document.querySelectorAll('[data-platform]').forEach(function(x){var active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});
 updatePracticeHelp(sim.step);
})});
// lesson/fill.mjs in econ101.net looks for the next two lines. They do nothing.
$id('showDiff');
var platformHelp={
 mac:['File → New repository…','Repository → Show in Finder','GitHub Desktop → Changes','GitHub Desktop → Commit to main','GitHub Desktop → Publish repository'],
 windows:['File → New repository…','Repository → Show in Explorer','GitHub Desktop → Changes','GitHub Desktop → Commit to main','GitHub Desktop → Publish repository']
};
var practiceHints=[
 'Use a short name such as my-econ-notes. In the real app, tick “Initialize this repository with a README”.',
 'Add one sentence describing your project, then Save. A README is simply a plain-text introduction to your project.',
 'Green means added text; red means removed text. If something is wrong, click Edit again before you commit.',
 'Try “Add my research note” as the Summary. A commit keeps a version on your computer. It doesn’t upload anything.',
 'Keep the private checkbox selected for practice. Publishing sends the repository to GitHub.com in the real app.',
 'Nice! Next time: edit a file → review it → Commit → Push origin. You only Publish the repository the first time.',
 'Compare the two boxes before and after you push.'
];
var simHelps=[
 ['1 · Create a repository','In the actual app, use File → New repository… Choose a name and initialize it with a README. This is a folder on your computer, not yet online.'],
 ['2 · Edit your README','Open README.md in your normal text editor and save it. For this practice, edit the text in the simulated editor.'],
 ['3 · Review the Changes tab','GitHub Desktop shows added and removed lines. Check unexpected deletions before you commit.'],
 ['4 · Commit locally','Write a short Summary and choose Commit to main. A commit keeps this version, with your note, on your own computer.'],
 ['5 · Publish privately','Click Publish repository. Choose “Keep this code private” for a personal practice project before publishing.'],
 ['Practice complete!','Your simulated project is online only inside this exercise. Repeat in the real app to create an actual GitHub repository.'],
 ['Commit, then push','A new commit stays on your computer until you click Push origin.']
];
function updatePracticeHelp(st){
 var menus=platformHelp[platform],menu=st<=4?menus[st]:st===6?'Commit to main, then Push origin':'Repository → View on GitHub';
 $id('simHelp').innerHTML='<div>WHAT TO DO IN THE REAL APP</div><h3>'+e(simHelps[st][0])+'</h3><p>'+e(simHelps[st][1])+'</p><div><div><b>Menu or button:</b> '+e(menu)+'</div></div><div><button type="button" id="showSimHint" aria-expanded="false">Show me a hint</button> </div><div id="simHintText" hidden>'+e(practiceHints[st])+'</div><p>This is a simulation: it never connects to GitHub.</p>';
 $id('showSimHint').addEventListener('click',function(){var box=$id('simHintText');box.hidden=!box.hidden;this.setAttribute('aria-expanded',String(!box.hidden));this.textContent=box.hidden?'Show me a hint':'Hide hint ↑'});
}
function renderSim(){var st=sim.step,b=$id('simBody'),labels=['Create','Edit','Review','Commit','Publish','Done'];if(st===6)labels.push('Change again');
  $id('simSteps').innerHTML=labels.map(function(label,i){return '<span>'+(i<st?'✓ ':(i+1)+'. ')+e(label)+'</span> '}).join('');
  updatePracticeHelp(st);
  if(st===0)b.innerHTML='<div>FILE → NEW REPOSITORY…</div><h3>Create a project folder</h3><label for="repoName">Project name</label> <input id="repoName" value="'+e(sim.name)+'" maxlength="36"><div>Your computer / Documents / <span id="repoFolderName">'+e(sim.name)+'</span> </div><label><input type="checkbox" checked disabled> Initialize with README (recommended)</label><div><button id="createRepo">Create repository →</button> </div><div id="simError" role="status"></div>';
  if(st===1)b.innerHTML='<div>EDIT IN YOUR NORMAL TEXT EDITOR</div><h3>Write one sentence in README.md</h3><p>A README introduces your project. Change or add a line in the box below.</p><label for="editorText">README.md</label><textarea id="editorText" spellcheck="false">'+e(sim.draft)+'</textarea><div><button type="button" id="fillExample">Use an example sentence</button> <span>Or type your own sentence above.</span> </div><div><button type="button" id="backToCreate">← Previous step</button> <button id="saveEdit">Save file →</button> </div><div id="simError" role="status"></div>';
  if(st===2){var diff=diffLines(SIM_DEFAULT,sim.draft);b.innerHTML='<div>GITHUB DESKTOP → CHANGES</div><h3>Review what you changed</h3><p>Green = new lines. Red = removed lines. Does the change look right?</p><div><strong>README.md</strong> <span>Modified</span> </div><div>'+diff+'</div><div><button id="editAgain">← Edit again</button> <button id="reviewDone">Looks right →</button> </div>'}
  if(st===3)b.innerHTML='<div>GITHUB DESKTOP → COMMIT</div><h3>Keep this version</h3><p>A commit adds this version to the history on your computer. It does <strong>not</strong> upload it.</p><label for="commitSummary">Summary (what did you change?)</label> <input id="commitSummary" value="Update my research notes"><div>Branch: main · File changed: README.md</div><div><button id="commitNow">Commit to main →</button> </div><div id="simError" role="status"></div>';
  if(st===4)b.innerHTML='<div>GITHUB DESKTOP → PUBLISH REPOSITORY</div><h3>Share your project online</h3><p>Your version is only on your computer. Publishing sends the project to GitHub.</p><div>✓ <strong>'+e(sim.name)+'</strong><span>1 local commit</span> </div><label><input type="checkbox" id="makePrivate" '+(sim.private?'checked':'')+'> Keep this code private</label><p>For your first practice project, private is a good default.</p><div><button id="publishNow">Publish repository →</button> </div><div id="privacyWarning" role="status"></div>';
  if(st===5)b.innerHTML='<div>CONGRATULATIONS</div><h3>You completed the practice!</h3><div><strong>Simulated GitHub.com project</strong><code>your-account / '+e(sim.name)+' / README.md</code><p>✓ Your README was edited<br>✓ Committed: '+e(sim.commit)+'<br>✓ Published '+(sim.private?'privately':'publicly')+' (in simulation only)</p></div><p>You can now repeat the same sequence in the real GitHub Desktop app. For your <strong>second</strong> edit, you will usually click <strong>Commit</strong> and then <strong>Push origin</strong> (not Publish repository again).</p><div><button id="restartSim">Replay exercise ↺</button> <button id="roundTwo">Change it again</button> <button id="afterSim">The next exercise →</button> </div>';
  if(st===6){var added=sim.draft.trimEnd()+'\n\nSecond note: check the units.';var pushed=sim.round==='pushed',committed=sim.round!=='edit';
    b.innerHTML='<div>SECOND ROUND · AFTER PUBLISHING</div><h3>'+(sim.round==='edit'?'You saved one more line':pushed?'Now both copies match':'Committed, but not online')+'</h3><div><div><strong>Your computer</strong><pre id="localCopy">'+e(added)+'</pre></div><div><strong>GitHub.com (simulated)</strong><pre id="onlineCopy">'+e(pushed?added:sim.draft)+'</pre></div></div><p>'+(sim.round==='edit'?'Changes shows one added line. Commit it to record it.':pushed?'Push sent the commit. Nothing was really uploaded: this is a simulation.':'History has the new commit. GitHub.com still shows the old text until you push.')+'</p><div>'+(pushed?'<button id="restartSim">Replay exercise ↺</button> <button id="afterSim">The next exercise →</button> ':committed?'<button id="pushNow">Push origin →</button> ':'<button id="commitAgain">Commit to main →</button> ')+'</div>'}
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
 if(st===6){if($id('commitAgain'))$id('commitAgain').addEventListener('click',function(){sim.round='committed';renderSim()});if($id('pushNow'))$id('pushNow').addEventListener('click',function(){sim.round='pushed';renderSim()});if($id('restartSim'))$id('restartSim').addEventListener('click',function(){sim={step:0,name:'my-econ-notes',draft:SIM_DEFAULT,private:true,commit:''};renderSim()});if($id('afterSim'))$id('afterSim').addEventListener('click',function(){goto(4)})}
 if(st===5){$id('roundTwo').addEventListener('click',function(){sim.step=6;sim.round='edit';renderSim()});$id('restartSim').addEventListener('click',function(){sim={step:0,name:'my-econ-notes',draft:SIM_DEFAULT,private:true,commit:''};renderSim()});$id('afterSim').addEventListener('click',function(){goto(4)})}
}
function renderReview(){var b=$id('agentReview');
 var bad='<div><strong>data_dictionary.md</strong></div><div><div>+ unemployment_rate_pct: unemployment rate, in percent</div><div>+ mean_hourly_wage_usd: mean wage, in dollars per hour</div></div><div><strong>synthetic_county_panel.csv</strong></div><div><div>− Alpha,2024,5.0,25.0</div><div>+ Alpha,2024,5.0,35.0</div></div>';
 if(reviewStage===0)b.innerHTML='<h3>Two files changed</h3>'+bad+'<div><button id="acceptNow">Accept the changes</button> <button id="requestFix">Ask for a correction</button> </div><div id="reviewError" role="status"></div>';
 if(reviewStage===1)b.innerHTML='<h3>One file changed</h3><p><strong>Good catch.</strong> You asked for an explanation, and it also changed a wage from 25 to 35. After your comment, only this is left:</p><div><strong>data_dictionary.md</strong></div><div><div>+ unemployment_rate_pct: unemployment rate, in percent</div><div>+ mean_hourly_wage_usd: mean wage, in dollars per hour</div></div><div><button id="approveFix">Accept the changes</button> <button id="reopenReview">Look at the first version again</button> </div>';
 if(reviewStage===2)b.innerHTML='<h3>Accepted</h3><p>You read every line, found one that didn’t belong there, and looked again before you accepted. With a real project, pull afterwards, so that the change reaches your computer.</p><div><button id="replayReview">Start again</button> </div>';
 if(reviewStage===0){$id('acceptNow').addEventListener('click',function(){status('reviewError','Look at the second file. You asked for an explanation. Why did a number change?')});$id('requestFix').addEventListener('click',function(){reviewStage=1;renderReview()})}
 if(reviewStage===1){$id('approveFix').addEventListener('click',function(){reviewStage=2;renderReview()});$id('reopenReview').addEventListener('click',function(){reviewStage=0;renderReview()})}
 if(reviewStage===2)$id('replayReview').addEventListener('click',function(){reviewStage=0;renderReview()});
}
renderReview();renderSim();
})();