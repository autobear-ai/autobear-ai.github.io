/* Illustrative walkthroughs only. No network, microphone, or project execution. */
const walks = {
  life: {
    title: 'How a daily brief is assembled',
    labels: ['Command', 'Router', 'Agents', 'Brief'],
    scenarios: {
      sources: {name: 'Configured sources', steps: [
        [0, 'Receive /brief', 'The API or Telegram interface passes the command to the router.', '/brief'],
        [1, 'Select the briefing agent', 'The router dispatches to the matching specialist.', 'BriefAgent'],
        [2, 'Gather three briefings', 'The brief requests market, news and world summaries from their agents.', 'Market + News + World'],
        [3, 'Combine the response', 'The brief returns the sections, watch points and Telegram formatted text.', 'Combined brief']
      ]},
      fallback: {name: 'Source unavailable', steps: [
        [0, 'Receive /brief', 'The same command enters the router.', '/brief'],
        [1, 'Route to the briefing agent', 'The brief requests the three specialist summaries.', 'BriefAgent'],
        [2, 'Use fallback content', 'When configured sources fail or are missing, the source service provides structured mock content.', 'Fallback used'],
        [3, 'Return the combined brief', 'The response includes fallback indicators in the specialist details. Mock content is illustrative.', 'Structured response']
      ]}
    },
    caption: 'Illustration of the public source code. Live feeds and Telegram were not verified during this review.'
  },
  api: {
    title: 'From requirement to result',
    labels: ['Criteria', 'Checks', 'Local API', 'Report'],
    scenarios: {
      demo: {name: 'Local HTTP demo', steps: [
        [0, 'Start with two acceptance criteria', 'A known item can be retrieved. An unknown item returns not found.', 'AC-1 + AC-2'],
        [1, 'Map each criterion to a check', 'The demo supplies two predefined GET checks with expected status codes and JSON bodies.', '2 predefined checks'],
        [2, 'Check the temporary loopback API', 'The inspected demo returned 200 for /items/1 and 404 for /items/999. Both bodies matched.', '200 + 404'],
        [3, 'Reconcile the results', 'Each check maps back to its criterion. This walkthrough replays the verified result; it does not run HTTP requests.', '2 criteria passed']
      ]},
      guard: {name: 'Blocked environment', steps: [
        [0, 'Receive an environment name', 'The workflow validates the supplied name against the explicit allowlist.', 'production'],
        [1, 'Reject the name', 'Common production markers are rejected even when present in the allowlist.', 'Environment not allowed'],
        [3, 'Stop before adapters', 'The workflow throws before requirements or test generation run. This guard checks names only.', 'Workflow stopped']
      ]},
      approval: {name: 'Import approval required', steps: [
        [0, 'Read requirements', 'The workflow obtains acceptance criteria from the supplied adapter.', 'Criteria received'],
        [1, 'Generate test drafts', 'The workflow calls the test-generation adapter.', 'Drafts generated'],
        [2, 'Gate the import', 'When an import adapter exists without explicit approval, the workflow skips it.', 'approval-required'],
        [3, 'Record the outcome', 'The report can include the skipped import status. This scenario illustrates the tested adapter contract.', 'Import skipped']
      ]},
      draft: {name: 'Draft-only workflow', steps: [
        [0, 'Read acceptance criteria', 'Local JSON input supplies unique criterion IDs and their text.', 'JSON input'],
        [1, 'Create reviewable titles', 'Each criterion becomes a draft title. Concrete steps and executable tests still need human work.', 'Draft titles'],
        [2, 'Leave execution unconfigured', 'Draft mode does not contact an API or execute tests.', 'No API execution'],
        [3, 'Report the actual scope', 'Draft scenarios are linked to criteria and explicitly marked not-tested.', 'not-tested']
      ]}
    },
    caption: 'Illustrative replay of inspected local workflows. No API calls or external integrations run here.'
  },
  host: {
    title: 'From extension to native host',
    labels: ['Extension', 'Worker', 'Native host', 'Popup'],
    scenarios: {
      connected: {name: 'Connection and health check', steps: [
        [0, 'Start the connection', 'The extension worker opens a native messaging port when it starts.', 'connectNative'],
        [1, 'Send readiness', 'The worker sends a ready message to the registered local host.', '{ "type": "ready" }'],
        [2, 'Reply from the host', 'The host reads the length-prefixed JSON and returns host-ready. The subprocess test verifies this reply.', '{ "type": "host-ready" }'],
        [1, 'Record readiness', 'The worker marks the port ready when the matching host replies.', 'ready = true'],
        [3, 'Refresh the popup', 'The popup asks the worker for health status and displays the returned connection state.', 'Native host connected']
      ]},
      reconnect: {name: 'Disconnect and retry', steps: [
        [1, 'Handle a disconnect', 'The worker clears the port and marks the connection unavailable.', 'ready = false'],
        [3, 'Show current status', 'A popup refresh reports the current state from the worker.', 'Native host unavailable'],
        [1, 'Schedule a retry', 'The source schedules another connection attempt after five seconds.', '5 second retry'],
        [2, 'Try the host again', 'If the registered host replies successfully, the worker can mark the port ready again.', 'host-ready']
      ]},
      fragmented: {name: 'Fragmented host frame', steps: [
        [0, 'Prepare a readiness frame', 'Native messaging frames UTF-8 JSON with a four-byte little-endian length header.', '{ "type": "ready" }'],
        [2, 'Receive part of the header', 'The existing subprocess test writes two header bytes separately. The host waits for the rest.', '2 / 4 header bytes'],
        [2, 'Complete the frame', 'The remaining header and body arrive. The host parses the complete message.', 'Header + JSON complete'],
        [2, 'Verify the framed reply', 'The test verifies the length-prefixed host-ready response from the subprocess.', '{ "type": "host-ready" }']
      ]},
      sender: {name: 'Unexpected health request', steps: [
        [0, 'Receive a health request', 'A message reaches the worker’s runtime listener.', 'type = health'],
        [1, 'Check the sender', 'The listener checks the extension ID and popup URL. An unexpected sender is ignored.', 'No response']
      ]}
    },
    caption: 'Source-based simulation. The native-host handshake test passed; installed Chrome behaviour was not exercised here.'
  },
  voice: {
    title: 'A listener with clear states',
    labels: ['Paused', 'Listening', 'Session', 'Rearm'],
    scenarios: {
      matched: {name: 'Matched wake phrase', steps: [
        [0, 'Start with listening paused', 'The tray implementation starts with its listener off. This diagram never accesses a microphone.', 'Listener off'],
        [1, 'Resume local listening', 'The implementation uses a local Vosk recognizer. Live speech recognition was not re-tested in this review.', 'Illustrated listening state'],
        [2, 'Route a supported wake phrase', 'Routing checks accept supported examples. The browser-session route releases its listener before opening the configured destination.', 'Listener released'],
        [2, 'Track the active session', 'The tested call-state logic accepts an active update for the current session ID.', 'Current session active'],
        [3, 'Rearm after the session ends', 'A matching ended update after active returns rearm. The UI implementation then starts listening again.', 'Rearm requested']
      ]},
      ignored: {name: 'Ordinary speech', steps: [
        [0, 'Start paused', 'Listening is initially off.', 'Listener off'],
        [1, 'Resume local listening', 'This is a model of the listener state, not live audio processing.', 'Illustrated listening state'],
        [1, 'Ignore an unmatched phrase', 'The routing checks reject the tested ordinary-speech examples. No launch is requested.', 'No route selected']
      ]},
      stale: {name: 'Stale session update', steps: [
        [0, 'Clear the old session', 'Pausing clears the current session ID.', 'Session cleared'],
        [0, 'Ignore an old update', 'The existing check verifies that active and ended updates for the cleared session are ignored.', 'No rearm']
      ]}
    },
    caption: 'State illustration informed by source and microphone-off checks. Live voice calls and speech accuracy remain unverified.'
  }
};

for (const panel of document.querySelectorAll('[data-walk]')) {
  const config = walks[panel.dataset.walk];
  const symbols = {
    life: ['/', '⌘', '◎', '▤'],
    api: ['≡', '✓', '⇄', '▤'],
    host: ['◫', '⌘', '▣', '▤'],
    voice: ['Ⅱ', '◉', '◌', '↻']
  }[panel.dataset.walk];
  let scenario = Object.keys(config.scenarios)[0], position = -1, timer = null;
  const id = panel.dataset.walk;
  const hostGraph = id === 'host';
  const connections = hostGraph
    ? '<svg class="walk-connections" viewBox="0 0 400 162" preserveAspectRatio="none" aria-hidden="true"><path class="connection-track" d="M100 25 H300 V137 M100 137 L300 25"/><path class="connection-flow" d="M100 25"/></svg>'
    : '<svg class="walk-connections" viewBox="0 0 400 50" preserveAspectRatio="none" aria-hidden="true"><path class="connection-track" d="M50 25 H350"/><path class="connection-flow" d="M50 25 H50"/></svg>';
  panel.innerHTML = `<div class="walk-heading"><span class="eyebrow">Interactive walkthrough</span><span class="walk-badge">Simulation</span></div>
    <h4>${config.title}</h4>
    <label class="walk-label" for="scenario-${id}">Explore a scenario</label>
    <select id="scenario-${id}" class="walk-select">${Object.entries(config.scenarios).map(([key, s]) => `<option value="${key}">${s.name}</option>`).join('')}</select>
    <div class="walk-graph${hostGraph ? ' host-graph' : ''}" aria-label="Workflow stages">
      ${connections}
      ${config.labels.map((label, i) => `<div class="walk-node" data-node="${i}"><span class="walk-node-symbol" aria-hidden="true">${symbols[i]}</span><span>${label}</span><span class="node-state">Waiting</span></div>`).join('')}
    </div>
    <div class="walk-meter" aria-hidden="true"><span></span></div>
    <div class="walk-output" role="status" aria-live="polite" aria-atomic="true"><span class="walk-result"></span><h5></h5><p></p></div>
    <div class="walk-controls"><button type="button" class="walk-play">Play walkthrough</button><button type="button" class="walk-next">Next step</button><button type="button" class="walk-reset">Reset</button></div>
    <p class="walk-caption">${config.caption}</p>`;
  const select = panel.querySelector('select'), play = panel.querySelector('.walk-play'), next = panel.querySelector('.walk-next');
  function stop() { clearInterval(timer); timer = null; play.textContent = position === config.scenarios[scenario].steps.length - 1 ? 'Replay' : 'Play walkthrough'; }
  function render() {
    const steps = config.scenarios[scenario].steps, step = steps[position];
    const flow = panel.querySelector('.connection-flow');
    const previous = position > 0 ? steps[position - 1][0] : step?.[0];
    const points = [[100,25],[300,25],[300,137],[100,137]];
    const from = points[previous ?? 0], to = points[step?.[0] ?? 0];
    flow.setAttribute('d', hostGraph
      ? `M${from[0]} ${from[1]} L${to[0]} ${to[1]}`
      : `M${50 + (previous ?? 0) * 100} 25 H${50 + (step?.[0] ?? 0) * 100}`);
    flow.classList.toggle('flow-active', !!step && previous !== step[0]);
    panel.querySelectorAll('.walk-node').forEach((node, i) => {
      const active = step && step[0] === i;
      const visited = steps.slice(0, Math.max(0, position)).some(s => s[0] === i);
      node.classList.toggle('is-active', !!active); node.classList.toggle('is-visited', visited && !active);
      node.querySelector('.node-state').textContent = active ? 'Current' : visited ? 'Visited' : 'Waiting';
    });
    panel.querySelector('.walk-result').textContent = step ? step[3] : 'Ready to explore';
    panel.querySelector('h5').textContent = step ? step[1] : config.scenarios[scenario].name;
    panel.querySelector('.walk-output p').textContent = step ? step[2] : 'Press Play to follow the flow, or use Next step to explore at your own pace.';
    panel.querySelector('.walk-meter span').style.width = `${(position + 1) / steps.length * 100}%`;
    next.disabled = position === steps.length - 1;
    if (next.disabled) stop();
  }
  function advance() { if (position < config.scenarios[scenario].steps.length - 1) { position++; render(); } }
  next.addEventListener('click', () => { stop(); advance(); });
  panel.querySelector('.walk-reset').addEventListener('click', () => { stop(); position = -1; render(); play.textContent = 'Play walkthrough'; });
  select.addEventListener('change', () => { stop(); scenario = select.value; position = -1; render(); play.textContent = 'Play walkthrough'; });
  play.addEventListener('click', () => {
    if (timer) { stop(); return; }
    if (position === config.scenarios[scenario].steps.length - 1) position = -1;
    advance();
    if (!next.disabled) { play.textContent = 'Pause'; timer = setInterval(advance, 2200); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  render();
}
