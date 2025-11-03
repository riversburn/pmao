<template>
  <div :class="['event-block', event.type]">
    <div class="event-header">
      <span :class="['event-type', event.type]">{{ formatType(event.type) }}</span>
      <span class="event-time">{{ formatTime(event.timestamp) }}</span>
      <span v-if="event.agentId" class="event-agent">{{ getAgentName(event.agentId) }}</span>
    </div>

    <div class="event-content">
      <!-- Agent Created -->
      <div v-if="event.type === 'agent_created'">
        <strong>{{ event.agent.name }}</strong> created
        <span class="badge">{{ event.agent.type }}</span>
      </div>

      <!-- Agent Command -->
      <div v-if="event.type === 'agent_command'" class="prompt-content">
        {{ event.prompt }}
      </div>

      <!-- Agent Response -->
      <div v-if="event.type === 'agent_response'" class="response-content">
        <div v-for="(block, idx) in formatResponse(event.response)" :key="idx">
          <pre v-if="block.type === 'text'">{{ block.content }}</pre>
          <div v-else-if="block.type === 'thinking'" class="thinking-block">
            🧠 Thinking...
            <pre>{{ block.content }}</pre>
          </div>
        </div>
      </div>

      <!-- Tool Call -->
      <div v-if="event.type === 'tool_call'" class="tool-content">
        <div class="tool-name">{{ event.toolName }}</div>
        <pre class="tool-params">{{ JSON.stringify(event.parameters, null, 2) }}</pre>
      </div>

      <!-- Tool Result -->
      <div v-if="event.type === 'tool_result'" class="tool-result">
        <div class="tool-name">{{ event.toolName }} → Result</div>
        <pre class="tool-output">{{ formatToolResult(event.result) }}</pre>
      </div>

      <!-- Status Change -->
      <div v-if="event.type === 'agent_status_changed'">
        Status: <span :class="['status-badge', event.status]">{{ event.status }}</span>
      </div>

      <!-- Agent Deleted -->
      <div v-if="event.type === 'agent_deleted'">
        Agent deleted
      </div>
    </div>
  </div>
</template>

<script setup>
import { useOrchestratorStore } from '../stores/orchestrator';

const props = defineProps({
  event: Object
});

const store = useOrchestratorStore();

const formatType = (type) => {
  return type.replace(/_/g, ' ').toUpperCase();
};

const formatTime = (timestamp) => {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  return date.toLocaleTimeString();
};

const getAgentName = (agentId) => {
  const agent = store.getAgentById(agentId);
  return agent ? agent.name : agentId.slice(0, 8);
};

const formatResponse = (response) => {
  if (!response) return [];
  if (!Array.isArray(response)) return [{ type: 'text', content: String(response) }];

  return response.map(block => {
    if (block.type === 'text') {
      return { type: 'text', content: block.text };
    } else if (block.type === 'thinking') {
      return { type: 'thinking', content: block.thinking };
    } else if (block.type === 'tool_use') {
      return { type: 'tool', content: `Tool: ${block.name}` };
    }
    return { type: 'text', content: JSON.stringify(block) };
  });
};

const formatToolResult = (result) => {
  if (typeof result === 'string') return result;
  return JSON.stringify(result, null, 2);
};
</script>

<style scoped>
.event-block {
  margin-bottom: 1rem;
  padding: 1rem;
  background: var(--bg-secondary);
  border-left: 3px solid var(--border-color);
  border-radius: 0.375rem;
}

.event-block.agent_response {
  border-left-color: var(--accent-green);
}

.event-block.tool_call {
  border-left-color: var(--accent-orange);
}

.event-block.agent_created {
  border-left-color: var(--accent-cyan);
}

.event-header {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  margin-bottom: 0.75rem;
  font-size: 0.75rem;
}

.event-type {
  font-weight: 600;
  text-transform: uppercase;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  background: var(--bg-tertiary);
}

.event-type.agent_response {
  background: rgba(0, 255, 0, 0.1);
  color: var(--accent-green);
}

.event-type.tool_call,
.event-type.tool_result {
  background: rgba(255, 136, 0, 0.1);
  color: var(--accent-orange);
}

.event-time {
  color: var(--text-muted);
}

.event-agent {
  color: var(--accent-cyan);
  font-weight: 600;
}

.event-content {
  color: var(--text-primary);
  font-size: 0.875rem;
  line-height: 1.5;
}

.badge {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  background: var(--bg-tertiary);
  border-radius: 0.25rem;
  font-size: 0.75rem;
  margin-left: 0.5rem;
  color: var(--text-secondary);
}

.prompt-content {
  font-style: italic;
  color: var(--text-secondary);
}

.response-content pre {
  background: var(--bg-tertiary);
  padding: 0.75rem;
  border-radius: 0.25rem;
  overflow-x: auto;
  font-size: 0.8125rem;
  line-height: 1.6;
  margin: 0.5rem 0;
}

.thinking-block {
  background: rgba(157, 78, 221, 0.1);
  border: 1px solid var(--accent-purple);
  padding: 0.75rem;
  border-radius: 0.25rem;
  margin: 0.5rem 0;
}

.thinking-block pre {
  background: transparent;
  padding: 0.5rem 0 0 0;
  color: var(--accent-purple);
}

.tool-content,
.tool-result {
  background: var(--bg-tertiary);
  padding: 0.75rem;
  border-radius: 0.25rem;
}

.tool-name {
  font-weight: 600;
  color: var(--accent-orange);
  margin-bottom: 0.5rem;
}

.tool-params,
.tool-output {
  font-size: 0.8125rem;
  line-height: 1.6;
  overflow-x: auto;
  margin: 0;
  background: var(--bg-primary);
  padding: 0.5rem;
  border-radius: 0.25rem;
}

.status-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.status-badge.executing {
  background: var(--accent-green);
  color: var(--bg-primary);
}

.status-badge.idle {
  background: var(--text-muted);
  color: var(--bg-primary);
}

.status-badge.error {
  background: var(--error);
  color: white;
}
</style>
