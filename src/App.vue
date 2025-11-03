<template>
  <div class="app-container">
    <!-- Header -->
    <header class="header">
      <div class="header-left">
        <h1 class="title">MULTI-AGENT ORCHESTRATION</h1>
        <div class="status-badge live">LIVE LOG STREAM</div>
        <button class="btn-docs" @click="showDocs = !showDocs">
          {{ showDocs ? '✕ CLOSE DOCS' : '📖 DOCS' }}
        </button>
      </div>

      <div class="header-pills">
        <div class="pill">Active: <strong>{{ store.activeCount }}</strong></div>
        <div class="pill">Running: <strong>{{ store.runningCount }}</strong></div>
        <div class="pill">Logs: <strong>{{ store.logsCount }}</strong></div>
        <div class="pill">Cost: <strong>${{ store.totalCost.toFixed(2) }}</strong></div>
        <button class="btn-clear" @click="store.clearEvents()">CLEAR ALL</button>
      </div>
    </header>

    <!-- Documentation Panel -->
    <DocsPanel v-if="showDocs" @close="showDocs = false" />

    <!-- Main Layout -->
    <div class="main-layout">
      <!-- Sidebar -->
      <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
        <div class="sidebar-header">
          <h3>AGENTS</h3>
          <button @click="sidebarCollapsed = !sidebarCollapsed" class="collapse-btn">
            {{ sidebarCollapsed ? '→' : '←' }}
          </button>
        </div>

        <div v-if="!sidebarCollapsed" class="agents-list">
          <AgentCard
            v-for="agent in store.agents"
            :key="agent.id"
            :agent="agent"
            :active="store.activeAgentId === agent.id"
            @click="store.setActiveAgent(agent.id)"
            @delete="store.deleteAgent(agent.id)"
          />

          <div v-if="store.agents.length === 0" class="empty-state">
            No agents yet. Press <kbd>⌘K</kbd> to create.
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="content">
        <!-- Filter Bar -->
        <div class="filter-bar">
          <button
            v-for="filter in filters"
            :key="filter.value"
            :class="['filter-btn', { active: store.filter === filter.value }]"
            @click="store.setFilter(filter.value)"
          >
            {{ filter.label }}
          </button>

          <div class="spacer"></div>

          <button class="btn-prompt" @click="store.toggleCommandPalette()">
            <span>⌘K</span> PROMPT
          </button>
        </div>

        <!-- Event Stream -->
        <div class="event-stream" ref="streamContainer">
          <EventBlock
            v-for="(event, index) in store.filteredEvents"
            :key="index"
            :event="event"
          />

          <div v-if="store.filteredEvents.length === 0" class="empty-stream">
            <p>No events to display.</p>
            <p class="hint">Send a prompt to get started.</p>
          </div>
        </div>
      </main>
    </div>

    <!-- Command Palette -->
    <CommandPalette
      v-if="store.isCommandPaletteOpen"
      @close="store.toggleCommandPalette()"
      @submit="handlePromptSubmit"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useOrchestratorStore } from './stores/orchestrator';
import AgentCard from './components/AgentCard.vue';
import EventBlock from './components/EventBlock.vue';
import CommandPalette from './components/CommandPalette.vue';
import DocsPanel from './components/DocsPanel.vue';

const store = useOrchestratorStore();
const sidebarCollapsed = ref(false);
const streamContainer = ref(null);
const showDocs = ref(false);

const filters = [
  { label: 'ALL', value: 'all' },
  { label: 'RESPONSE', value: 'response' },
  { label: 'TOOLS', value: 'tools' },
  { label: 'THINKING', value: 'thinking' },
  { label: 'HOOK', value: 'hook' }
];

const handlePromptSubmit = async (prompt, thinking) => {
  try {
    await store.sendPrompt(prompt, thinking);
    store.toggleCommandPalette();
  } catch (error) {
    console.error('Failed to send prompt:', error);
    alert('Failed to send prompt: ' + error.message);
  }
};

// Keyboard shortcut
const handleKeydown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    store.toggleCommandPalette();
  }
};

onMounted(async () => {
  await store.init();
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-primary);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.title {
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.status-badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  background: var(--bg-tertiary);
  color: var(--text-secondary);
}

.status-badge.live {
  background: var(--success);
  color: white;
}

.header-pills {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.pill {
  padding: 0.375rem 0.75rem;
  background: var(--bg-tertiary);
  border-radius: 1rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.pill strong {
  color: var(--accent-cyan);
  margin-left: 0.25rem;
}

.btn-clear {
  padding: 0.375rem 0.75rem;
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 0.25rem;
  color: var(--text-primary);
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-clear:hover {
  background: var(--bg-tertiary);
  border-color: var(--text-muted);
}

.btn-docs {
  padding: 0.375rem 0.75rem;
  background: var(--accent-purple);
  border: none;
  border-radius: 0.25rem;
  color: white;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
  margin-left: 1rem;
}

.btn-docs:hover {
  background: #7c3aed;
}

.main-layout {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.sidebar {
  width: 250px;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  transition: width 0.3s;
}

.sidebar.collapsed {
  width: 60px;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.sidebar-header h3 {
  font-size: 0.875rem;
  font-weight: 600;
}

.collapse-btn {
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 1rem;
}

.agents-list {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem;
}

.empty-state {
  padding: 2rem 1rem;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.875rem;
}

kbd {
  background: var(--bg-tertiary);
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-family: inherit;
  font-size: 0.75rem;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.filter-bar {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  align-items: center;
}

.filter-btn {
  padding: 0.375rem 0.75rem;
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 0.25rem;
  color: var(--text-secondary);
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn.active {
  background: var(--accent-green);
  color: var(--bg-primary);
  border-color: var(--accent-green);
}

.filter-btn:hover:not(.active) {
  border-color: var(--text-muted);
  color: var(--text-primary);
}

.spacer {
  flex: 1;
}

.btn-prompt {
  padding: 0.5rem 1rem;
  background: var(--accent-cyan);
  color: var(--bg-primary);
  border: none;
  border-radius: 0.25rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
}

.btn-prompt:hover {
  background: #00a5e0;
}

.btn-prompt span {
  font-size: 0.75rem;
  opacity: 0.8;
}

.event-stream {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

.empty-stream {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-muted);
}

.empty-stream .hint {
  margin-top: 0.5rem;
  font-size: 0.875rem;
}
</style>
