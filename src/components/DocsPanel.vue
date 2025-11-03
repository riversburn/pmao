<template>
  <div class="docs-overlay" @click.self="$emit('close')">
    <div class="docs-panel">
      <div class="docs-header">
        <h2>📖 Multi-Agent Orchestration Guide</h2>
        <button class="close-btn" @click="$emit('close')">✕</button>
      </div>

      <div class="docs-content">
        <!-- Quick Start -->
        <section class="docs-section">
          <h3>🚀 Quick Start</h3>
          <p>Welcome to the Multi-Agent Orchestrator - your unified interface to command AI agents at scale.</p>

          <div class="quick-actions">
            <div class="action-card">
              <div class="action-key">⌘K</div>
              <div class="action-desc">
                <strong>Open Command Palette</strong>
                <p>Send prompts to the orchestrator agent</p>
              </div>
            </div>
            <div class="action-card">
              <div class="action-key">Click</div>
              <div class="action-desc">
                <strong>Select Agent</strong>
                <p>Filter events by specific agent</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Core Concepts -->
        <section class="docs-section">
          <h3>🎯 The Three Pillars</h3>
          <div class="pillars-grid">
            <div class="pillar-card">
              <h4>1. Orchestrator Agent</h4>
              <p>Your unified interface to manage all agents. The orchestrator creates, commands, and deletes specialized agents based on your prompts.</p>
            </div>
            <div class="pillar-card">
              <h4>2. Agent CRUD</h4>
              <p>Create, Read, Update, Delete agents at scale. Spin up multiple agents in parallel, each focused on specific tasks.</p>
            </div>
            <div class="pillar-card">
              <h4>3. Observability</h4>
              <p>Real-time monitoring of all agent activities, costs, and results. If you can't measure it, you can't improve it.</p>
            </div>
          </div>
        </section>

        <!-- The Core Four -->
        <section class="docs-section">
          <h3>⚙️ The Core Four (Every Agent)</h3>
          <div class="core-four-grid">
            <div class="core-item">
              <strong>CONTEXT</strong>
              <p>What the agent knows - input tokens, conversation history</p>
            </div>
            <div class="core-item">
              <strong>MODEL</strong>
              <p>What intelligence it uses - Sonnet, Haiku, or Opus</p>
            </div>
            <div class="core-item">
              <strong>PROMPT</strong>
              <p>What you tell it to do - system prompts and commands</p>
            </div>
            <div class="core-item">
              <strong>TOOLS</strong>
              <p>What it can do - Write, Read, Bash, etc.</p>
            </div>
          </div>
        </section>

        <!-- Example Prompts -->
        <section class="docs-section">
          <h3>💬 Example Prompts</h3>

          <div class="example-prompt">
            <div class="prompt-title">Simple Test</div>
            <code>ping</code>
            <p>Quick test to verify the orchestrator is responding</p>
          </div>

          <div class="example-prompt">
            <div class="prompt-title">Multi-Agent Analysis</div>
            <code>Create three agents to analyze this codebase: one for frontend, one for backend, and one QA agent to summarize both with Mermaid diagrams</code>
            <p>The orchestrator will create 3 specialized agents working in parallel</p>
          </div>

          <div class="example-prompt">
            <div class="prompt-title">Scout-Build-Review Pattern</div>
            <code>Scout and build: create simple flat colorless gray pills for the app header information</code>
            <p>Orchestrator creates a scout to analyze, then a builder to implement</p>
          </div>

          <div class="example-prompt">
            <div class="prompt-title">Agent Management</div>
            <code>List agents and check their status</code>
            <p>Get a summary of all active agents and their current state</p>
          </div>

          <div class="example-prompt">
            <div class="prompt-title">Cleanup</div>
            <code>Delete all agents</code>
            <p>Remove all agents when work is complete. Agents are temporary resources.</p>
          </div>
        </section>

        <!-- Agent Types -->
        <section class="docs-section">
          <h3>🤖 Available Agent Types</h3>
          <div class="agent-types-grid">
            <div class="agent-type">
              <strong>qa-agent</strong>
              <p>Full-stack codebase analysis with comprehensive documentation</p>
              <span class="badge">Sonnet</span>
            </div>
            <div class="agent-type">
              <strong>fast-frontend-qa-agent</strong>
              <p>Frontend specialist for UI components and architecture</p>
              <span class="badge">Sonnet</span>
            </div>
            <div class="agent-type">
              <strong>fast-backend-qa-agent</strong>
              <p>Backend specialist for APIs and data flow</p>
              <span class="badge">Sonnet</span>
            </div>
            <div class="agent-type">
              <strong>scout-header-pills</strong>
              <p>Pre-implementation analysis and planning</p>
              <span class="badge">Haiku</span>
            </div>
            <div class="agent-type">
              <strong>build-header-pills</strong>
              <p>UI component implementation</p>
              <span class="badge">Sonnet</span>
            </div>
            <div class="agent-type">
              <strong>planner-responsive-ui</strong>
              <p>Create detailed implementation plans</p>
              <span class="badge">Sonnet</span>
            </div>
            <div class="agent-type">
              <strong>builder-responsive-ui</strong>
              <p>Build responsive UI components</p>
              <span class="badge">Sonnet</span>
            </div>
            <div class="agent-type">
              <strong>reviewer-responsive-ui</strong>
              <p>Verify implementation quality</p>
              <span class="badge">Sonnet</span>
            </div>
            <div class="agent-type">
              <strong>ui-agent</strong>
              <p>Complex UI with extended thinking (Opus)</p>
              <span class="badge">Opus</span>
            </div>
          </div>
        </section>

        <!-- UI Features -->
        <section class="docs-section">
          <h3>🎨 UI Features</h3>

          <div class="feature-list">
            <div class="feature-item">
              <strong>Header Pills</strong>
              <p><span class="highlight">Active</span> - Total number of agents currently running</p>
              <p><span class="highlight">Running</span> - Agents actively executing tasks</p>
              <p><span class="highlight">Logs</span> - Total number of events in the stream</p>
              <p><span class="highlight">Cost</span> - Total token cost across all agents</p>
            </div>

            <div class="feature-item">
              <strong>Filter Bar</strong>
              <p><span class="highlight">ALL</span> - Show all events</p>
              <p><span class="highlight">RESPONSE</span> - Only agent responses</p>
              <p><span class="highlight">TOOLS</span> - Only tool calls and results</p>
              <p><span class="highlight">THINKING</span> - Extended thinking blocks</p>
              <p><span class="highlight">HOOK</span> - Hook events</p>
            </div>

            <div class="feature-item">
              <strong>Agent Cards</strong>
              <p>Status indicator (🟢 executing, ⚪ idle, 🔴 error)</p>
              <p>Context window usage and cost tracking</p>
              <p>Click to filter events by agent</p>
              <p>Hover to reveal delete button</p>
            </div>

            <div class="feature-item">
              <strong>Event Stream</strong>
              <p>Color-coded events (Green=response, Orange=tools, Cyan=created)</p>
              <p>Real-time WebSocket updates</p>
              <p>Auto-scroll to latest events</p>
              <p>Full history maintained (last 1000 events)</p>
            </div>
          </div>
        </section>

        <!-- Best Practices -->
        <section class="docs-section">
          <h3>✨ Best Practices</h3>
          <ul class="best-practices">
            <li><strong>Use specialized agents</strong> - Don't ask one agent to do everything</li>
            <li><strong>Protect context windows</strong> - Keep agents focused on single tasks</li>
            <li><strong>Deploy verification workflows</strong> - Use scout→build→review pattern</li>
            <li><strong>Monitor costs</strong> - Track token usage in real-time</li>
            <li><strong>Delete when done</strong> - Agents are temporary, deletable resources</li>
            <li><strong>Enable thinking for complex tasks</strong> - Use extended thinking for harder problems</li>
            <li><strong>Use fast agents first</strong> - Haiku for scouting, Sonnet for building</li>
            <li><strong>Scale through orchestration</strong> - Multiple focused agents > one monolithic agent</li>
          </ul>
        </section>

        <!-- Keyboard Shortcuts -->
        <section class="docs-section">
          <h3>⌨️ Keyboard Shortcuts</h3>
          <div class="shortcuts-grid">
            <div class="shortcut">
              <kbd>⌘K</kbd>
              <span>Open command palette</span>
            </div>
            <div class="shortcut">
              <kbd>Esc</kbd>
              <span>Close palette/docs</span>
            </div>
            <div class="shortcut">
              <kbd>↵ Enter</kbd>
              <span>Submit prompt</span>
            </div>
          </div>
        </section>

        <!-- Troubleshooting -->
        <section class="docs-section">
          <h3>🔧 Troubleshooting</h3>
          <div class="troubleshooting">
            <div class="issue">
              <strong>⚠️ No agents creating?</strong>
              <p>Check that ANTHROPIC_API_KEY is set in backend .env file</p>
            </div>
            <div class="issue">
              <strong>⚠️ WebSocket disconnected?</strong>
              <p>Ensure backend is running on port 3000. Check browser console.</p>
            </div>
            <div class="issue">
              <strong>⚠️ High costs?</strong>
              <p>Delete idle agents promptly. Use Haiku for simple tasks.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
defineEmits(['close']);
</script>

<style scoped>
.docs-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 2rem;
}

.docs-panel {
  width: 100%;
  max-width: 1000px;
  max-height: 90vh;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.docs-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.docs-header h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  transition: color 0.2s;
}

.close-btn:hover {
  color: var(--text-primary);
}

.docs-content {
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
}

.docs-section {
  margin-bottom: 3rem;
}

.docs-section:last-child {
  margin-bottom: 0;
}

.docs-section h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--accent-cyan);
}

.docs-section p {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1rem;
}

/* Quick Actions */
.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.action-card {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-tertiary);
  border-radius: 0.375rem;
  border: 1px solid var(--border-color);
}

.action-key {
  background: var(--accent-purple);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 50px;
}

.action-desc strong {
  display: block;
  margin-bottom: 0.25rem;
  color: var(--text-primary);
}

.action-desc p {
  font-size: 0.875rem;
  margin: 0;
  color: var(--text-muted);
}

/* Pillars */
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.pillar-card {
  padding: 1.5rem;
  background: var(--bg-tertiary);
  border-radius: 0.375rem;
  border: 1px solid var(--border-color);
}

.pillar-card h4 {
  color: var(--accent-green);
  margin-bottom: 0.75rem;
  font-size: 1rem;
}

.pillar-card p {
  margin: 0;
  font-size: 0.875rem;
}

/* Core Four */
.core-four-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.core-item {
  padding: 1rem;
  background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
  border-radius: 0.375rem;
  border: 1px solid var(--border-color);
  text-align: center;
}

.core-item strong {
  display: block;
  color: var(--accent-orange);
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  letter-spacing: 0.05em;
}

.core-item p {
  margin: 0;
  font-size: 0.8125rem;
}

/* Example Prompts */
.example-prompt {
  padding: 1rem;
  background: var(--bg-tertiary);
  border-left: 3px solid var(--accent-cyan);
  border-radius: 0.25rem;
  margin-bottom: 1rem;
}

.prompt-title {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.example-prompt code {
  display: block;
  background: var(--bg-primary);
  padding: 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  color: var(--accent-green);
  margin: 0.5rem 0;
  font-family: 'SF Mono', monospace;
}

.example-prompt p {
  margin: 0.5rem 0 0 0;
  font-size: 0.875rem;
}

/* Agent Types */
.agent-types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 0.75rem;
  margin-top: 1rem;
}

.agent-type {
  padding: 1rem;
  background: var(--bg-tertiary);
  border-radius: 0.25rem;
  border: 1px solid var(--border-color);
}

.agent-type strong {
  display: block;
  color: var(--accent-cyan);
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  font-family: 'SF Mono', monospace;
}

.agent-type p {
  margin: 0.5rem 0;
  font-size: 0.8125rem;
}

.badge {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  background: var(--accent-purple);
  color: white;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
}

/* Features */
.feature-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1rem;
}

.feature-item strong {
  display: block;
  color: var(--accent-green);
  margin-bottom: 0.75rem;
  font-size: 1rem;
}

.feature-item p {
  margin: 0.25rem 0;
  font-size: 0.875rem;
  padding-left: 1rem;
}

.highlight {
  color: var(--accent-cyan);
  font-weight: 600;
  font-family: 'SF Mono', monospace;
}

/* Best Practices */
.best-practices {
  list-style: none;
  padding: 0;
  margin-top: 1rem;
}

.best-practices li {
  padding: 0.75rem;
  background: var(--bg-tertiary);
  border-left: 3px solid var(--accent-green);
  border-radius: 0.25rem;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.best-practices li strong {
  color: var(--text-primary);
}

/* Shortcuts */
.shortcuts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.shortcut {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-tertiary);
  border-radius: 0.25rem;
}

.shortcut kbd {
  background: var(--accent-purple);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  min-width: 60px;
  text-align: center;
}

.shortcut span {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

/* Troubleshooting */
.troubleshooting {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}

.issue {
  padding: 1rem;
  background: var(--bg-tertiary);
  border-left: 3px solid var(--warning);
  border-radius: 0.25rem;
}

.issue strong {
  display: block;
  color: var(--warning);
  margin-bottom: 0.5rem;
}

.issue p {
  margin: 0;
  font-size: 0.875rem;
}
</style>
