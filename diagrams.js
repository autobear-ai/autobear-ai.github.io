/* Source-based illustrations. These charts never execute project code. */
const layouts = {
  api: {
    width: 400, height: 360, nodeWidth: 22, nodeHeight: 17,
    labels: ['Env guard', 'Issue + adapters', 'Read requirements', 'Validate criteria', 'Generate tests', 'Export slot', 'Import gate', 'Run API checks', 'Evidence slot', 'Reconcile', 'Report'],
    points: [[50,48],[150,48],[250,48],[350,48],[350,165],[250,165],[150,165],[50,165],[100,285],[200,285],[300,285]],
    edges: [[0,1,'M50 48 H150'],[1,2,'M150 48 H250'],[2,3,'M250 48 H350'],[3,4,'M350 48 V165'],[4,5,'M350 165 H250'],[5,6,'M250 165 H150'],[6,7,'M150 165 H50'],[7,8,'M50 165 V285 H100'],[8,9,'M100 285 H200'],[9,10,'M200 285 H300']]
  },
  life: {
    width: 400, height: 480, nodeWidth: 18, nodeHeight: 12.5,
    labels: ['API / Telegram', 'Chat allowlist', 'Command router', 'News / Market / World', 'RSS / mock fallback', '/brief', 'Market → News → World', 'Watch points + format', '/trade /jobs /reel', 'Draft + approval record', 'Approval API status', '/finance /resume', 'Finance stub / Resume save', 'Agent response', 'Unknown or unwired command'],
    points: [[200,30],[200,95],[200,160],[40,240],[40,315],[120,240],[120,315],[120,390],[200,240],[200,315],[360,390],[280,240],[280,315],[200,450],[360,315]],
    edges: [[0,1,'M200 30 V95'],[1,2,'M200 95 V160'],[2,3,'M200 160 H40 V240'],[3,4,'M40 240 V315'],[4,13,'M40 315 V450 H200'],[2,5,'M200 160 H120 V240'],[5,6,'M120 240 V315'],[6,7,'M120 315 V390'],[7,13,'M120 390 H200 V450'],[2,8,'M200 160 V240'],[8,9,'M200 240 V315'],[9,13,'M200 315 V450'],[9,10,'M200 315 V390 H360'],[2,11,'M200 160 H280 V240'],[11,12,'M280 240 V315'],[12,13,'M280 315 H200 V450'],[2,14,'M200 160 H360 V315'],[14,13,'M360 315 V450 H200']]
  },
  host: {
    width: 400, height: 220, nodeWidth: 22,
    labels: ['Extension', 'Worker', 'Native host', 'Popup'],
    points: [[95,42],[305,42],[305,178],[95,178]],
    edges: [[0,1,'M95 42 H305'],[1,2,'M305 42 V178'],[3,1,'M95 178 H200 V42 H305']]
  },
  voice: {
    width: 400, height: 220, nodeWidth: 22,
    labels: ['Paused', 'Listening', 'Session', 'Rearm'],
    points: [[65,42],[200,42],[335,42],[200,178]],
    edges: [[0,1,'M65 42 H200'],[1,2,'M200 42 H335'],[2,3,'M335 42 V110 H200 V178'],[3,1,'M200 178 V42']]
  }
};

const walks = {
  api: {
    title: 'Every stage from guard to report',
    scenarios: {
      demo: {name:'Local HTTP demo', steps:[
        [0,'Check environment name','The guard rejects common production markers and names outside the allowlist.','demo allowed'],
        [1,'Validate request context','The issue key and required workflow adapters are checked before requirements are read.','context valid'],
        [2,'Load requirements','The demo supplies acceptance criteria for a known item and an unknown item.','requirements loaded'],
        [3,'Check criteria','A missing or empty criteria list stops the workflow before test generation.','2 criteria'],
        [4,'Prepare demo checks','The demo uses two predefined GET checks. Draft mode creates review titles from templates.','2 GET checks'],
        [5,'Export slot','No export adapter is configured in this local demo.','not-configured'],
        [6,'Import approval gate','No import adapter is configured here. If present, imports require explicit approval.','not-configured'],
        [7,'Run local API checks','A temporary loopback server returns 200 and 404; status and JSON bodies are compared.','200 / 404'],
        [8,'Collect evidence slot','An external evidence collector is optional and is not configured.','not-configured'],
        [9,'Reconcile results','Each HTTP result is mapped back to its acceptance criterion.','2 passed'],
        [10,'Render the report','The JSON report includes check results and unconfigured integrations; the temporary server closes.','passed']
      ]},
      draft: {name:'Local draft mode', steps:[
        [0,'Check environment name','The CLI supplies its local environment name to the guard.','name accepted'],
        [1,'Validate request context','The issue key and required local workflow adapters are checked.','context valid'],
        [2,'Read local JSON','The CLI loads the supplied acceptance criteria.','input loaded'],
        [3,'Validate criteria','Each criterion needs non-empty, unique ID and text values.','criteria valid'],
        [4,'Create draft titles','The local adapter creates reviewable titles; executable steps still need human review.','drafts'],
        [5,'Export slot','No export adapter is configured.','not-configured'],
        [6,'Import slot','No import adapter is configured.','not-configured'],
        [7,'API test slot','Draft mode does not run API tests.','not-configured'],
        [8,'Evidence slot','No external evidence collector is configured.','not-configured'],
        [9,'Reconcile drafts','Because no API tests ran, each criterion remains not-tested.','not-tested'],
        [10,'Print the report','The CLI writes JSON to stdout and does not contact external systems.','not-tested']
      ]},
      approval: {name:'Import approval gate', steps:[
        [0,'Check environment name','The environment guard runs before any adapter.','name checked'],
        [1,'Validate request context','The issue key and required adapters are checked.','context valid'],
        [2,'Load requirements','The requirements adapter returns acceptance criteria.','requirements loaded'],
        [3,'Check criteria','Generation stops if no usable criteria are returned.','criteria valid'],
        [4,'Generate tests','The required generation adapter prepares test cases.','tests generated'],
        [5,'Export slot','The optional export adapter may run when configured.','optional'],
        [6,'Require import approval','A configured import adapter is skipped unless approveImport is exactly true.','approval-required'],
        [7,'API test slot','API execution is a separate optional adapter.','optional'],
        [8,'Evidence slot','Evidence collection is a separate optional adapter.','optional'],
        [9,'Reconcile results','The report can preserve the skipped import status.','reconciled'],
        [10,'Render the report','The core returns the outcome; external integrations need implementations.','report']
      ]},
      blocked: {name:'Blocked environment', steps:[
        [0,'Reject a production marker','The guard rejects common production markers even if allowlisted. It checks names only.','workflow stopped']
      ]},
      missing: {name:'Missing requirements', steps:[
        [0,'Check environment name','The configured environment name passes the name guard.','name accepted'],
        [1,'Validate request context','The issue key and required adapters are present.','context valid'],
        [2,'Load requirements','The requirements adapter returns no criteria.','empty input'],
        [3,'Stop before generation','The workflow raises an error before creating tests.','workflow stopped']
      ]}
    },
    caption:'The full adapter order is shown. The demo configures only local API execution; draft mode uses deterministic templates and ends not-tested. Export, import, evidence, persistence, external services, and AI test generation are not implemented.'
  },
  life: {
    title: 'All command routes and their outcomes',
    scenarios: {
      brief: {name:'Combined briefing', steps:[
        [0,'Accept command','/brief enters through the FastAPI command webhook or Telegram bot. /health and /whoami are utility routes.','/brief'],
        [1,'Check Telegram access','Routed Telegram commands use the chat-ID allowlist when configured; /whoami is a separate utility.','allowed chat'],
        [2,'Match the command','Router selects the BriefAgent for /brief.','BriefAgent'],
        [5,'Call briefing agents','BriefAgent calls market, then news, then world.','3 sections'],
        [6,'Load specialist sections','Each agent uses its configured feed or deterministic fallback.','market · news · world'],
        [7,'Assemble response','The brief adds watch points and a Telegram-formatted summary.','combined brief'],
        [13,'Return result','The interface receives the combined AgentResponse.','response']
      ]},
      fallback: {name:'News, market or world', steps:[
        [0,'Accept command','FastAPI or Telegram sends a supported command.','/news · /market · /world'],
        [1,'Check Telegram access','An optional chat-ID allowlist applies to Telegram requests.','allowed chat'],
        [2,'Match a specialist','Router selects the matching News, Market or World agent.','agent selected'],
        [3,'Fetch configured RSS','Each briefing specialist calls the source service for its configured URLs.','RSS sources'],
        [4,'Use fallback when needed','Missing, unreachable or invalid feeds produce structured mock bullets with source labels.','fallback_used'],
        [13,'Return result','The specialist returns its summary and details.','AgentResponse']
      ]},
      actions: {name:'Trade, jobs and reel drafts', steps:[
        [0,'Accept command','A command arrives through FastAPI or Telegram.','/trade · /jobs · /reel'],
        [1,'Check Telegram access','The optional chat-ID allowlist applies to the Telegram path.','access checked'],
        [2,'Match a specialist','Router selects TradingAgent, JobAgent or InstagramAgent.','agent selected'],
        [8,'Prepare a draft','The prototype creates a trade idea, job application draft or reel concept.','draft prepared'],
        [9,'Save approval request','SQLite stores an approval record; the command returns the draft and approval ID.','awaiting review'],
        [13,'Return result','The specialist returns the draft and approval ID. No proposed action is executed.','AgentResponse']
      ]},
      approval: {name:'Later approval decision', steps:[
        [9,'Use the approval ID','The draft response includes the ID for a later approval decision.','approval ID'],
        [10,'Record the API decision','A separate approval webhook sets approved or rejected status. It does not trigger the proposed action.','status only']
      ]},
      personal: {name:'Finance and résumé commands', steps:[
        [0,'Accept command','A command arrives through FastAPI or Telegram.','/finance · /resume'],
        [1,'Check Telegram access','The optional chat-ID allowlist applies to the Telegram path.','access checked'],
        [2,'Match a specialist','Router selects FinanceAgent or ResumeAgent.','agent selected'],
        [11,'Run the personal tool','Finance returns a starter snapshot; Resume prepares an ATS-friendly version.','local output'],
        [12,'Save résumé version','ResumeAgent stores its tailored version in SQLite. FinanceAgent returns a fixed suggestion.','version saved / suggestion'],
        [13,'Return result','The selected specialist returns its summary and details.','AgentResponse']
      ]},
      unsupported: {name:'Unknown command', steps:[
        [0,'Accept command','An unsupported command arrives through an interface.','command received'],
        [1,'Check Telegram access','Telegram access is checked first when an allowlist is configured.','access checked'],
        [2,'Search for a route','The router looks for a matching specialist. Telegram /approve and /reject do not currently have a connected handler.','no match'],
        [14,'Return unsupported status','Commands without a matching handler return unsupported. This includes Telegram /approve and /reject; no proposed action is executed.','unsupported'],
        [13,'Show the response','Telegram displays a help message for unsupported commands.','help response']
      ]}
    },
    caption:'Command map includes /news, /market, /world, /brief, /trade, /finance, /resume, /jobs and /reel, plus the /health and /whoami utility routes. Drafts return with an approval ID; a later API webhook records decision status without executing actions. Telegram /approve and /reject are not wired to that endpoint and currently route as unsupported. Live Telegram and RSS feeds were not verified.'
  },
  host: {
    title: 'Browser and native host connection',
    scenarios: {
      connected: {name:'Connection and health check', steps:[
        [0,'Start the extension','The extension starts its background worker.','Worker starts'],
        [1,'Open the native port','The worker sends a ready message to the registered host.','ready'],
        [2,'Return the handshake','The host responds with a framed host-ready message. The subprocess test verifies the reply.','host-ready'],
        [1,'Update readiness','The worker records the matching reply.','ready = true'],
        [3,'Refresh the popup','The popup requests the worker health status and displays it.','Connected']
      ]},
      retry: {name:'Disconnect and retry', steps:[
        [2,'Connection closes','The native port disconnects.','Disconnected'],
        [1,'Schedule a retry','The worker clears readiness and schedules another attempt after five seconds.','5 second retry'],
        [3,'Show current status','A popup refresh reports the current unavailable state.','Unavailable'],
        [1,'Reconnect','The worker attempts to open a new native port.','Reconnect']
      ]},
      frame: {name:'Fragmented host frame', steps:[
        [1,'Send a ready frame','A native message uses a length-prefixed JSON frame.','ready'],
        [2,'Buffer the frame','The subprocess test splits the header. The host waits for the remaining bytes.','Frame complete'],
        [2,'Verify the reply','The test checks the length-prefixed host-ready response.','host-ready']
      ]}
    },
    caption:'The native-host subprocess test passed. Installed Chrome behavior remains unverified. The chart illustrates the source connection and status paths.'
  },
  voice: {
    title: 'Voice routing and session states',
    scenarios: {
      matched: {name:'Matched wake phrase', steps:[
        [0,'Start paused','The tray begins with the listener off.','Listener off'],
        [1,'Resume listening','The implementation uses a local recognizer. Live speech accuracy was not verified.','Listening'],
        [2,'Route a supported phrase','The browser-session route releases its listener before opening the destination.','Session requested'],
        [3,'Wait for the session to end','A matching ended update after an active session requests rearm.','Rearm requested'],
        [1,'Resume the listener','The UI starts listening again after rearm.','Listening']
      ]},
      ignored: {name:'Ordinary speech', steps:[
        [0,'Start paused','Listening begins off.','Listener off'],
        [1,'Ignore an unmatched phrase','Routing checks reject the tested ordinary-speech examples. No launch is requested.','No route']
      ]},
      stale: {name:'Stale session update', steps:[
        [0,'Clear the session','Pausing clears the current session ID.','Session cleared'],
        [0,'Ignore a stale update','The existing check ignores updates for the cleared session.','No rearm']
      ]}
    },
    caption:'State illustration based on source and microphone-off checks. This chart never accesses audio. Live voice calls remain unverified.'
  }
};

const symbols = ['◈','◇','▤','⇄','✓','▣','↻','⌕','↗','▤','✓','◎','◇','↩','×'];
for (const panel of document.querySelectorAll('[data-walk]')) {
  const id = panel.dataset.walk, config = walks[id], layout = layouts[id];
  if (!config || !layout) continue;
  let scenario = Object.keys(config.scenarios)[0], position = -1, timer = null;
  const edges = layout.edges.map(([from,to,path]) => '<path class="chart-edge" data-from="'+from+'" data-to="'+to+'" d="'+path+'"/>').join('');
  const nodes = layout.labels.map((label,i) => {
    const [x,y] = layout.points[i];
    return '<div class="chart-node" data-node="'+i+'" style="left:'+(x/layout.width*100)+'%;top:'+(y/layout.height*100)+'%;width:'+layout.nodeWidth+'%;min-height:'+(layout.nodeHeight || 24)+'%"><span aria-hidden="true">'+symbols[i % symbols.length]+'</span><strong>'+label+'</strong></div>';
  }).join('');
  panel.innerHTML = '<div class="walk-heading"><span class="eyebrow">Project flowchart</span><span class="walk-badge">Illustration</span></div>'+
    '<h4>'+config.title+'</h4><label class="walk-label" for="scenario-'+id+'">Explore a scenario</label>'+
    '<select id="scenario-'+id+'" class="walk-select">'+Object.entries(config.scenarios).map(([key,s]) => '<option value="'+key+'">'+s.name+'</option>').join('')+'</select>'+
    '<div class="chart-graph '+(layout.labels.length>6?'detailed':'')+'" style="aspect-ratio:'+layout.width+' / '+layout.height+'" role="group" aria-label="Complete project flowchart"><svg viewBox="0 0 '+layout.width+' '+layout.height+'" preserveAspectRatio="none" aria-hidden="true">'+edges+'</svg>'+nodes+'</div>'+
    '<div class="walk-meter" aria-hidden="true"><span></span></div><div class="walk-output" role="status" aria-live="polite" aria-atomic="true"><span class="walk-result"></span><h5></h5><p></p></div>'+
    '<div class="walk-controls"><button type="button" class="walk-play">Play walkthrough</button><button type="button" class="walk-next">Next step</button><button type="button" class="walk-reset">Reset</button></div>'+
    '<p class="walk-caption">'+config.caption+'</p>';
  panel.querySelectorAll('.chart-edge').forEach(edge=>{
    const length=edge.getTotalLength(), at=length*.5;
    const p=edge.getPointAtLength(at), a=edge.getPointAtLength(Math.max(0,at-1)), b=edge.getPointAtLength(Math.min(length,at+1));
    const angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
    const arrow=document.createElementNS('http://www.w3.org/2000/svg','path');
    arrow.setAttribute('class','chart-arrow');
    arrow.setAttribute('d','M-4 -4 L5 0 L-4 4 Z');
    arrow.setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+angle+')');
    edge.parentNode.appendChild(arrow);
  });
  const select=panel.querySelector('select'), play=panel.querySelector('.walk-play'), next=panel.querySelector('.walk-next');
  const steps=()=>config.scenarios[scenario].steps;
  function stop(){clearInterval(timer);timer=null;play.textContent=position===steps().length-1?'Replay':'Play walkthrough';}
  function render(){
    const step=steps()[position], previous=steps()[position-1];
    panel.querySelectorAll('.chart-node').forEach((node,i)=>{
      node.classList.toggle('is-active',!!step && step[0]===i);
      node.classList.toggle('is-visited',steps().slice(0,position).some(s=>s[0]===i) && step?.[0]!==i);
    });
    panel.querySelectorAll('.chart-edge').forEach(edge=>{
      const from=Number(edge.dataset.from),to=Number(edge.dataset.to);
      const active=!!step && !!previous && ((from===previous[0] && to===step[0]) || (to===previous[0] && from===step[0]) || (id==='life' && to===step[0]));
      edge.classList.toggle('is-active',active);
    });
    panel.querySelector('.walk-result').textContent=step?step[3]:'Ready to explore';
    panel.querySelector('h5').textContent=step?step[1]:config.scenarios[scenario].name;
    panel.querySelector('.walk-output p').textContent=step?step[2]:'Play the flow or advance one step at a time.';
    panel.querySelector('.walk-meter span').style.width=((position+1)/steps().length*100)+'%';
    next.disabled=position===steps().length-1;
    if(next.disabled)stop();
  }
  function advance(){if(position<steps().length-1){position++;render();}}
  next.addEventListener('click',()=>{stop();advance();});
  panel.querySelector('.walk-reset').addEventListener('click',()=>{stop();position=-1;render();});
  select.addEventListener('change',()=>{stop();scenario=select.value;position=-1;render();});
  play.addEventListener('click',()=>{
    if(timer){stop();return;}
    if(position===steps().length-1)position=-1;
    advance();
    if(!next.disabled){play.textContent='Pause';timer=setInterval(advance,2200);}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  render();
}
