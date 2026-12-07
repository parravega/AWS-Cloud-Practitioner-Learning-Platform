'use strict';
(() => {
  const bank = window.CLOUDQUEST_BANK;
  const lessons = window.CLOUDQUEST_LESSONS;
  const app = document.getElementById('app');
  if (!bank?.questions?.length || !lessons?.length) {
    app.textContent = 'Unable to load the educational content. Make sure the data folder is next to index.html.';
    return;
  }
  const STORE = 'cloudquest_unified_v1';
  let saved = {theory: {}, practice: {}, examHistory: []};
  try { saved = {...saved, ...JSON.parse(localStorage.getItem(STORE) || '{}')}; } catch (_) {}
  saved.theory ||= {}; saved.practice ||= {}; saved.examHistory ||= [];
  saved.practiceDraft ||= {}; saved.practiceResults ||= {}; // separate attempts from legacy instant feedback
  saved.mockAttempts ||= {}; // results are indexed by unique mock-exam number
  let page = 'home', activeDomain = 1, currentPractice = 0, exam = null, examTimer = null;
  let moduleHints = {}, testHints = {};
  const escape = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const save = () => { try {localStorage.setItem(STORE, JSON.stringify(saved));} catch (_) {} };
  // A permanent, deterministic, nonoverlapping question allocation. 195 of the
  // 200 unique IDs are used exactly once across these three 65-question exams.
  // Domain counts are [16,19,21,9], [16,19,21,9], [16,18,20,11].
  // Exact official exam weights cannot be met three times with the current bank:
  // there are only 56 domain-2 and 62 domain-3 items in total.
  const mockSpecs = [[16,19,21,9], [16,19,21,9], [16,18,20,11]];
  function seededOrder(items, seed) {
    const a=[...items];
    let state=seed>>>0;
    for(let i=a.length-1;i>0;i--){
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      const j=state%(i+1);
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function buildMockPools() {
    const all=[...bank.questions,...bank.practiceTests];
    const buckets=[1,2,3,4].map(d=>seededOrder(all.filter(q=>q.domain===d), 20261206+d*173));
    const cursor=[0,0,0,0];
    const pools=mockSpecs.map((spec,num)=>{
      const selected=[];
      spec.forEach((count,d)=>{
        selected.push(...buckets[d].slice(cursor[d],cursor[d]+count));
        cursor[d]+=count;
      });
      if(selected.length!==65)throw Error(`Mock ${num+1} could not be constructed`);
      return seededOrder(selected, 20261206+(num+1)*997);
    });
    const ids=pools.flat().map(q=>q.id);
    if(ids.length!==195||new Set(ids).size!==195)throw Error('Mock exam pools must have 195 unique question IDs');
    return pools;
  }
  const mockPools=buildMockPools();
  const questions = id => bank.questions.filter(q => Number(q.domain) === Number(id));
  const lesson = id => lessons.find(l => l.id === Number(id));
  const score = id => {const entries=saved.practiceDraft[id] || {};const qs=questions(id);const result=saved.practiceResults[id];return {answered:qs.filter(q=>entries[q.id]?.length).length,correct:result?.correct??null,total:qs.length,submitted:!!result};};
  // Hints focus on *how* to reason and do not reveal the correct letter or service.
  function hintFor(q){
    if(q.hint) return q.hint;
    const t=(q.topic||'').toLowerCase(), stem=(q.question||'').toLowerCase();
    if(/responsibility|patch|permission|root user|least privilege|iam|mfa|credential/.test(t)) return 'Separate security OF the cloud from security IN the cloud. Consider which party controls the resource or setting described.';
    if(/cloudtrail|audit|cloudwatch|monitor|config|observ/.test(t)) return 'Ask whether the request is about operational measurements, an audit trail, or tracking resource configuration over time.';
    if(/network|vpc|nat|gateway|subnet|route|acl|security group|dns|direct connect/.test(t)) return 'Trace the direction of traffic, where the resource sits, and whether connectivity or filtering is being requested.';
    if(/storage|s3|efs|ebs|glacier|archive|object|file system/.test(t)) return 'Think about the required data access pattern: objects, attached block volumes, or a shared file system.';
    if(/database|rds|aurora|dynamo|relational|nosql/.test(t)) return 'Compare whether the workload needs structured relations, flexible key-value access, or a managed migration approach.';
    if(/ec2|lambda|compute|container|fargate|eks|ecs|serverless|scaling/.test(t)) return 'Look for who manages the servers, how the code is packaged, and whether capacity changes with traffic.';
    if(/billing|budget|cost|pricing|spot|savings|reserved|right.?siz|econom/.test(t)) return 'Look at cost visibility versus cost control, and whether the workload is steady, variable, or interruptible.';
    if(/region|availability|edge|high availability|resilien|disaster/.test(t)) return 'Consider the geographic scope and which failure the architecture must continue operating through.';
    if(/migration|rehost|moderniz|discovery/.test(t)) return 'Determine whether the business is moving an existing workload, changing its design, or assessing dependencies first.';
    if(/encryption|ddos|waf|shield|security|compliance/.test(t)) return 'Identify the threat or compliance requirement first; then compare the different types of protection offered.';
    if(/architect|design|elastic|agility|cloud concept|scalab|coupling/.test(t)) return 'Identify the architecture goal first: responding to demand, handling failure, or reducing dependencies.';
    if(/queue|sqs|sns|messag|integration/.test(t)) return 'Ask whether the application needs to hold work for later processing or distribute events to subscribers.';
    if(/support|trusted advisor|artifact|marketplace/.test(t)) return 'Distinguish finding guidance and reports from deploying services and managing accounts.';
    return stem.includes('which service')?'Identify the exact business requirement, then eliminate services that solve different problems.':'Compare every choice against the specific requirement in the question before deciding.';
  }
  const hintBox=(q,open)=>`<div class="hint-area"><button type="button" class="hint-button" data-action="toggle-hint" aria-expanded="${open}">${open?'Hide hint':'💡 Show hint'}</button>${open?`<div class="hint-text" role="note"><strong>Hint:</strong> ${escape(hintFor(q))}</div>`:''}</div>`;
  function resourceDescription(title){
    const descriptions={
      'AWS Cloud Concepts':'Understand what cloud computing is and why organizations use it.',
      'AWS Well-Architected':'Explore the principles for building reliable, secure, efficient cloud solutions.',
      'AWS Shared Responsibility':'Learn which security tasks belong to AWS and which belong to customers.',
      'IAM documentation':'Learn how users, roles, and permissions control access to AWS resources.',
      'AWS products overview':'Browse AWS services and understand their intended purposes.',
      'AWS VPC guide':'Learn how to organize virtual networks, subnets, and connectivity.',
      'AWS Pricing':'Explore AWS pricing concepts and tools for estimating service costs.',
      'AWS Support plans':'Compare AWS support options and available assistance.'
    };
    return descriptions[title]||'Read more about this AWS topic.';
  }
  const selectedCorrect=(q,selected)=>selected.length===q.correctAnswers.length&&selected.every(x=>q.correctAnswers.includes(x));
  const progressBar = (value, max) => `<div class="progress" aria-label="${value} of ${max} complete"><div class="progress-fill" style="width:${max?100*value/max:0}%"></div></div>`;
  function navigate(target, domain) {page=target;if(domain) activeDomain=Number(domain);window.scrollTo(0,0);render();}
  function button(label, action, cls='') {return `<button type="button" data-action="${action}" class="${cls}">${label}</button>`;}
  function home(){
    let completed = Object.values(saved.theory).filter(Boolean).length;
    let answered = lessons.reduce((sum,l)=>sum+score(l.id).answered,0);
    let correct = lessons.reduce((sum,l)=>sum+(score(l.id).correct||0),0);
    let last = saved.examHistory[0];
    return `<section class="welcome panel"><span class="kicker">Welcome to CloudQuest</span><h2>How to use CloudQuest</h2><p>New to AWS? Begin with Module 1. Already familiar with the basics? Choose a module or practice test below.</p><div class="guide-steps"><div><strong>1. Choose a module</strong><p>Select one of the four topic cards to open its lesson and questionnaire.</p></div><div><strong>2. Read Theory</strong><p>Learn the concepts, review examples, and open the official AWS learning links for more detail. These links open a new browser tab and require internet access.</p></div><div><strong>3. Complete Practice</strong><p>Answer 20 questions. Select <b>Show hint</b> when you need a clue. Submit at the end to see your score, correct answers, and explanations.</p></div><div><strong>4. Test your readiness</strong><p>Choose a 40-question Practice Test for untimed review, or a 65-question Mock Exam for a 90-minute timed challenge.</p></div></div><p class="mini">Your module progress and completed mock exam scores are saved on this device in your browser. You can revisit lessons and retake assessments.</p></section><div class="toolbar"><div><h2 class="page-title">Choose a learning module</h2><p class="sub">Each module includes a lesson and 20 questions. Select a card to begin.</p></div><span class="stat">4 modules · 80 learning questions</span></div>
      <div class="grid">${lessons.map(l=>{let x=score(l.id);return `<button class="module-card" data-action="module" data-domain="${l.id}"><small>MODULE ${l.id}</small><h3>${escape(l.title)}</h3><p>${escape(l.subtitle)}</p><div class="progress-line"><small>${saved.theory[l.id]?'✓ Theory read':'Theory available'} · ${x.answered}/20 selected${x.submitted?' · ✓ Reviewed':''}</small>${progressBar(x.answered,x.total)}</div></button>`}).join('')}</div>
      <section class="panel"><span class="kicker">Apply your knowledge</span><h2>Practice Tests</h2><p>Choose a test below to answer 40 questions covering all four modules. There is no time limit. Use optional hints if needed, then select Submit to see your score and explanations.</p><div class="actions">${[1,2,3].map(n=>button('Practice Test '+n+' · 40 questions','start-test-'+n,'secondary')).join('')}</div></section>
      <section class="panel exam-card"><span class="kicker">Final challenge</span><h2>Timed Mock Exams</h2>
      <p><strong>65 questions each · 90 minutes per exam</strong> · Choose one of the exams below to practice under timed conditions. Submit when finished or let the countdown submit automatically. Your results appear at the end.</p>
      <div class="mock-grid">${mockPools.map((pool,i)=>{
        const n=i+1, result=saved.mockAttempts[n], status=result?`${result.correct}/65 · ${Math.round(result.correct/65*100)}%`:'Not attempted';
        return `<div class="mock-tile"><span class="kicker">Mock exam ${n}</span><h3>${n===1?'Foundation Challenge':n===2?'Cloud Architecture Challenge':'Certification Readiness Challenge'}</h3><p class="mini">${status}</p><p class="mini">65 questions · 90 minutes · No hints</p>${button(result?'Retake this mock exam':'Start mock exam '+n,'start-mock-'+n,result?'secondary':'primary')}</div>`;
      }).join('')}</div>
      <p class="mini">Each mock exam has a different question set. When you retake an exam, you can review the same material again. These practice scores are percentages and are not official AWS certification scores.</p></section>
      <section class="panel"><h2>Your learning progress</h2><p>${completed}/4 theory lessons marked complete · ${answered}/80 module answers selected · ${correct} correct on submitted attempts</p>${progressBar(completed+answered,84)}<div class="actions">${button('Reset saved progress','reset-progress','plain')}</div></section>`;
  }
  function modulePage(){const l=lesson(activeDomain),s=score(activeDomain);return `${button('← All modules','home','back')}<h2 class="page-title">Module ${l.id}: ${escape(l.title)}</h2><p class="sub">${escape(l.intro)}</p><div class="grid"><button class="module-card" data-action="theory"><small>PART 1</small><h3>📖 Theory</h3><p>Read the lesson, examples, and key concepts.</p><div class="progress-line"><small>${saved.theory[l.id]?'✓ Marked complete':'Not yet completed'}</small></div></button><button class="module-card" data-action="practice"><small>PART 2</small><h3>✍ Practice questionnaire</h3><p>Answer ${s.total} questions, use optional hints, and check all answers at the end.</p><div class="progress-line"><small>${s.answered} of ${s.total} answered${s.submitted?` · ${s.correct} correct on last submission`:''}</small>${progressBar(s.answered,s.total)}</div></button></div><section class="panel"><h2>How to study</h2><p>Start with Theory to learn the terminology and services, then switch to Practice. You will see results and explanations only after you submit the completed questionnaire. Your progress is saved in this browser when local storage is available.</p></section>`;}
  function theory(){const l=lesson(activeDomain);return `${button('← Module overview','module','back')}<div class="toolbar"><div><span class="kicker">Module ${l.id} · Part 1</span><h2 class="page-title">Theory: ${escape(l.title)}</h2></div><span class="pill">${l.sections.length} lesson sections</span></div><section class="panel"><p class="tagline">${escape(l.intro)}</p>${l.sections.map((s,i)=>`<div class="lesson-section"><h3>${i+1}. ${escape(s.title)}</h3><p>${escape(s.body)}</p><div class="example"><strong>Example:</strong> ${escape(s.example)}</div><strong>Key points</strong><ul class="lesson-list">${s.takeaway.map(t=>`<li>${escape(t)}</li>`).join('')}</ul></div>`).join('')}<div class="note"><h3>Explore the official AWS resources</h3><p>These optional links take you to official AWS websites in a new tab. Use them to explore a concept in more detail. Internet access is required for external resources.</p><ul class="resource-list">${l.links.map(([t,url])=>`<li><a href="${escape(url)}" target="_blank" rel="noopener" aria-label="Open ${escape(t)} on the AWS website in a new tab">${escape(t)} ↗</a><span class="resource-description">${escape(resourceDescription(t))}</span></li>`).join('')}</ul></div><div class="actions">${button(saved.theory[l.id]?'✓ Theory marked complete':'Mark theory as completed','mark-theory','secondary')}${button('Go to practice →','practice','primary')}</div></section>`;}
  function optionsHTML(q, chosen, multi=false, disabled=false){return q.options.map(o=>`<label class="option"><input type="${multi?'checkbox':'radio'}" name="answer" value="${escape(o.id)}" ${chosen.includes(o.id)?'checked':''} ${disabled?'disabled':''}>${escape(o.id)}. ${escape(o.text)}</label>`).join('');}
  function practice(){
    const qs=questions(activeDomain),q=qs[currentPractice],s=score(activeDomain);
    if(s.submitted)return practiceResults();
    const draft=saved.practiceDraft[activeDomain]||{},selected=draft[q.id]||[],multi=q.correctAnswers.length>1;
    return `${button('← Module overview','module','back')}<div class="toolbar"><div><span class="kicker">Module ${activeDomain} · Part 2</span><h2 class="page-title">Practice: ${escape(lesson(activeDomain).title)}</h2></div><span class="stat">${s.answered} / ${s.total} answered</span></div>
    ${progressBar(s.answered,s.total)}
    <section class="panel"><div class="bar"><span class="muted">Question ${currentPractice+1} of ${qs.length} · ${escape(q.topic)} · ${escape(q.difficulty)}</span><span class="pill">${escape(q.objective||'')}</span></div><h3 class="question-title">${escape(q.question)}</h3><p class="mini">${multi?'Select all correct answers':'Select one answer'}. Answers and explanations are revealed only after final submission.</p><fieldset id="practice-options"><legend class="mini">Answer choices</legend>${optionsHTML(q,selected,multi)}</fieldset>
    ${hintBox(q,!!moduleHints[q.id])}
    <div class="actions">${button('← Previous','previous-practice','secondary')}<div>${button(currentPractice===qs.length-1?'Review and submit →':'Next question →','next-practice','secondary')}</div></div></section>
    <section class="panel"><h3>Go to a question</h3><div class="question-nav">${qs.map((x,i)=>`<button data-action="practice-jump" data-index="${i}" class="${i===currentPractice?'active':''} ${draft[x.id]?.length?'answered':''}" aria-label="Question ${i+1}${draft[x.id]?.length?' answered':''}">${i+1}</button>`).join('')}</div><p class="mini">Your selected answers are saved in this browser; no answer key is displayed until submission.</p><div class="actions">${button('Submit all answers and view results','submit-practice','primary')}</div></section>`;
  }
  function practiceResults(){
    const qs=questions(activeDomain),result=saved.practiceResults[activeDomain],answers=result?.answers||{},correct=qs.filter(q=>selectedCorrect(q,answers[q.id]||[])).length;
    return `${button('← Module overview','module','back')}<section class="panel"><span class="kicker">Module ${activeDomain} · Practice results</span><h2>${escape(lesson(activeDomain).title)}</h2><p class="score">${correct} / ${qs.length} (${Math.round(100*correct/qs.length)}%)</p><p class="muted">All questions have been graded. Review each explanation below.</p>${progressBar(correct,qs.length)}<div class="actions">${button('Start a new attempt','retry-module','primary')}${button('Return to module','module','secondary')}</div></section><section class="panel"><h2>Question-by-question review</h2>${qs.map((q,i)=>{const a=answers[q.id]||[],ok=selectedCorrect(q,a);return `<div class="review-card"><strong>${i+1}. ${escape(q.question)}</strong><p class="${ok?'result-good':'result-bad'}">${ok?'✓ Correct':'✗ Incorrect or unanswered'}</p><p><strong>Your answer:</strong> ${a.length?escape(a.join(', ')):'Unanswered'}<br><strong>Correct answer:</strong> ${escape(q.correctAnswers.map(id=>{const option=q.options.find(o=>o.id===id);return id+'. '+(option?.text||'')}).join(' · '))}</p><p>${escape(q.explanation)}</p></div>`}).join('')}</section>`;
  }
  function capturePracticeAnswer(){const el=app.querySelector('#practice-options');if(!el)return;const q=questions(activeDomain)[currentPractice];saved.practiceDraft[activeDomain]||={};saved.practiceDraft[activeDomain][q.id]=[...el.querySelectorAll('input:checked')].map(e=>e.value);save();}
  function submitPractice(){capturePracticeAnswer();const qs=questions(activeDomain),draft=saved.practiceDraft[activeDomain]||{};const unanswered=qs.filter(q=>!draft[q.id]?.length).length;
    if(unanswered&&!confirm(`You have ${unanswered} unanswered question(s). Submit and check all answers anyway?`))return;
    const answers=Object.fromEntries(qs.map(q=>[q.id,[...(draft[q.id]||[])]]));const correct=qs.filter(q=>selectedCorrect(q,answers[q.id])).length;
    saved.practiceResults[activeDomain]={answers,correct,date:new Date().toISOString()};save();render();window.scrollTo(0,0);
  }
  function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  const examWeights = [16,20,22,7]; // 65 total; approximates 24/30/34/12 percentages
  function newExam(pool,kind,label,minutes=0){
    if(examTimer){clearInterval(examTimer);examTimer=null;}
    const qs=kind==='mock'?examWeights.flatMap((n,i)=>shuffle(pool.filter(q=>q.domain===i+1)).slice(0,n)):shuffle(pool);
    exam={questions:shuffle(qs).map(q=>({...q,options:shuffle(q.options)})),answers:{},index:0,done:false,kind,label,deadline:minutes?Date.now()+minutes*60000:null};testHints={};
    navigate('exam');
    if(minutes){examTimer=setInterval(()=>{
      if(!exam||exam.done||!exam.deadline){clearInterval(examTimer);examTimer=null;return;}
      const remaining=Math.max(0,exam.deadline-Date.now());
      const el=document.getElementById('time-remaining');
      if(el)el.textContent=formatTime(remaining);
      if(!remaining){completeExam(true);}
    },1000);}
  }
  function startMock(n){
    if(!Number.isInteger(n)||n<1||n>mockPools.length)return;
    if(saved.mockAttempts[n]&&!confirm(`You completed Mock Exam ${n} already. Retaking it will show questions from the same exam. Continue?`))return;
    newExam(mockPools[n-1], 'mock', `Mock Exam ${n}`, 90);
    exam.mockNumber=n;
  }
  function nextUncompletedMock(){return [1,2,3].find(n=>!saved.mockAttempts[n]);}
  function startPracticeTest(n){newExam(bank.practiceTests.slice((n-1)*40,n*40),'test','Practice Test '+n,0);}
  function formatTime(ms){const s=Math.max(0,Math.ceil(ms/1000));return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;}
  function examPage(){if(!exam)return home();if(exam.done)return examResults();const q=exam.questions[exam.index],selected=exam.answers[q.id]||[],multi=q.correctAnswers.length>1,count=Object.values(exam.answers).filter(a=>a.length).length;return `${button('← Leave exam','leave-exam','back')}<div class="toolbar"><div><span class="kicker">${escape(exam.label)}</span><h2 class="page-title">${escape(exam.label)}</h2>${exam.deadline?`<p class="timer" role="timer">Time remaining: <strong id="time-remaining">${formatTime(exam.deadline-Date.now())}</strong></p>`:''}</div><span class="stat">${count}/${exam.questions.length} answered</span></div>${progressBar(count,exam.questions.length)}<div class="panel"><div class="bar"><span class="muted">Question ${exam.index+1} of ${exam.questions.length}</span><span class="pill">Domain ${q.domain}</span></div><h3 class="question-title">${escape(q.question)}</h3><p class="mini">${multi?'Select all correct answers':'Choose one answer'}. Feedback is shown after you submit the exam.</p><fieldset id="exam-options"><legend class="mini">Answer choices</legend>${optionsHTML(q,selected,multi)}</fieldset>${exam.kind==='test'?hintBox(q,!!testHints[q.id]):''}<div class="actions">${button('← Previous','exam-prev','secondary')}<div>${button(exam.index===exam.questions.length-1?'Review answers':'Next question →','exam-next','secondary')}</div></div></div><section class="panel"><h2>Jump to a question</h2><div class="question-nav">${exam.questions.map((x,i)=>`<button data-action="exam-jump" data-index="${i}" class="${i===exam.index?'active':''} ${exam.answers[x.id]?.length?'answered':''}" aria-label="Question ${i+1}${exam.answers[x.id]?.length?' answered':''}">${i+1}</button>`).join('')}</div><p class="mini">Outlined buttons indicate questions you have answered.</p><div class="actions">${button('Submit exam and see results','submit-exam','primary')}</div></section>`;}
  function examResults(){const qs=exam.questions;const right=q=>{let a=exam.answers[q.id]||[];return a.length===q.correctAnswers.length&&a.every(x=>q.correctAnswers.includes(x));};const correct=qs.filter(right).length;let groups=lessons.map(l=>{const x=qs.filter(q=>q.domain===l.id);return {l,count:x.length,correct:x.filter(right).length};});return `${button('← Home','home','back')}<section class="panel"><span class="kicker">${escape(exam.label)} results</span><h2>Your results</h2><p class="score">${correct} / ${qs.length} (${Math.round(100*correct/qs.length)}%)</p><p class="muted">This is a practice score, not an AWS certification result.</p>${progressBar(correct,qs.length)}<h3>Performance by domain</h3><div class="summary-list">${groups.map(g=>`<div class="summary-row"><span>${escape(g.l.title)}</span><strong>${g.correct}/${g.count}</strong></div>`).join('')}</div><div class="actions">${exam.kind==='mock'&&nextUncompletedMock()?button('Start Mock Exam '+nextUncompletedMock(),'start-mock-'+nextUncompletedMock(),'primary'):button('Return home','home','primary')}${button('Return home','home','secondary')}</div></section><section class="panel"><h2>Answer review and explanations</h2>${qs.map((q,i)=>{const a=exam.answers[q.id]||[];return `<div class="review-card"><strong>${i+1}. ${escape(q.question)}</strong><p class="${right(q)?'':'muted'}">${right(q)?'✓ Correct':'✗ Incorrect or unanswered'}</p><p><strong>Your answer:</strong> ${a.length?escape(a.join(', ')):'Unanswered'}<br><strong>Correct answer:</strong> ${escape(q.correctAnswers.join(', '))}</p><p>${escape(q.explanation)}</p></div>`}).join('')}</section>`;}
  function render(){app.innerHTML = page==='home'?home():page==='module'?modulePage():page==='theory'?theory():page==='practice'?practice():page==='exam'?examPage():home();}
  function captureExamAnswer(){if(!exam||exam.done)return;const q=exam.questions[exam.index];if(!app.querySelector('#exam-options'))return;exam.answers[q.id]=[...app.querySelectorAll('#exam-options input:checked')].map(el=>el.value);}
  function completeExam(auto=false){captureExamAnswer();let un=exam.questions.filter(q=>!exam.answers[q.id]?.length).length;if(un&&!auto&&!confirm(`You have ${un} unanswered question(s). Submit anyway?`))return;if(examTimer){clearInterval(examTimer);examTimer=null;}exam.done=true;const correct=exam.questions.filter(q=>{const a=exam.answers[q.id]||[];return a.length===q.correctAnswers.length&&a.every(x=>q.correctAnswers.includes(x));}).length;if(exam.kind==='mock'){const result={date:new Date().toISOString(),correct,total:exam.questions.length,mockNumber:exam.mockNumber};saved.examHistory.unshift(result);saved.examHistory=saved.examHistory.slice(0,20);saved.mockAttempts[exam.mockNumber]=result;save();}render();window.scrollTo(0,0);}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&exam&&!exam.done&&exam.deadline&&Date.now()>=exam.deadline)completeExam(true);});
  app.addEventListener('change',event=>{if(page==='practice'&&event.target.closest('#practice-options'))capturePracticeAnswer();});
  app.addEventListener('click',event=>{
    const b=event.target.closest('button[data-action]');if(!b)return;let action=b.dataset.action;
    if(page==='exam'&&exam&&!exam.done&&exam.deadline&&Date.now()>=exam.deadline){completeExam(true);return;}
    if(action==='home'||action==='module'||action==='theory'||action==='practice'){if(page==='practice'&&action!=='practice')capturePracticeAnswer();if(action==='practice')currentPractice=0;navigate(action,b.dataset.domain);}
    else if(action==='mark-theory'){saved.theory[activeDomain]=true;save();render();}
    else if(action==='toggle-hint'){
      if(page==='practice'){capturePracticeAnswer();const q=questions(activeDomain)[currentPractice];moduleHints[q.id]=!moduleHints[q.id];}
      else if(page==='exam'&&exam?.kind==='test'){captureExamAnswer();const q=exam.questions[exam.index];testHints[q.id]=!testHints[q.id];}
      render();
    }
    else if(action==='retry-module'){delete saved.practiceResults[activeDomain];saved.practiceDraft[activeDomain]={};moduleHints={};currentPractice=0;save();navigate('practice');}
    else if(action==='submit-practice')submitPractice();
    else if(action==='next-practice'){capturePracticeAnswer();if(currentPractice<questions(activeDomain).length-1){currentPractice++;render();}else submitPractice();}
    else if(action==='previous-practice'){capturePracticeAnswer();currentPractice=Math.max(0,currentPractice-1);render();}
    else if(action==='practice-jump'){capturePracticeAnswer();currentPractice=Number(b.dataset.index);render();}
    else if(action.startsWith('start-mock-'))startMock(Number(action.slice('start-mock-'.length)));
    else if(action.startsWith('start-test-'))startPracticeTest(Number(action.slice(-1)));
    else if(action==='exam-next'){captureExamAnswer();exam.index=Math.min(exam.questions.length-1,exam.index+1);render();}
    else if(action==='exam-prev'){captureExamAnswer();exam.index=Math.max(0,exam.index-1);render();}
    else if(action==='exam-jump'){captureExamAnswer();exam.index=Number(b.dataset.index);render();}
    else if(action==='submit-exam')completeExam();
    else if(action==='leave-exam'){if(confirm('Leave this test? Unsaved answers will be lost.')){if(examTimer){clearInterval(examTimer);examTimer=null;}exam=null;navigate('home');}}
    else if(action==='reset-progress'){if(confirm('Delete saved lesson and practice progress and mock exam history?')){saved={theory:{},practice:{},practiceDraft:{},practiceResults:{},examHistory:[],mockAttempts:{}};save();render();}}
  });
  render();
})();
