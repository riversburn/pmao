<template>
  <div :class="['agent-card', { active }]" @click="$emit('click')">
    <div class="agent-header">
      <div :class="['status-dot', agent.status]"></div>
      <span class="agent-name">{{ agent.name }}</span>
    </div>

    <div class="agent-meta">
      <span class="agent-type">{{ agent.type }}</span>
      <span class="agent-cost">${{ (agent.cost || 0).toFixed(3) }}</span>
    </div>

    <div class="agent-stats">
      <div class="stat">
        <span class="label">Context</span>
        <span class="value">{{ formatTokens(agent.context_window) }}</span>
      </div>
      <div class="stat">
        <span class="label">Model</span>
        <span class="value">{{ formatModel(agent.model) }}</span>
      </div>
    </div>

    <button class="btn-delete" @click.stop="$emit('delete')" title="Delete agent">
      ×
    </button>
  </div>
</template>

<script setup>
defineProps({
  agent: Object,
  active: Boolean
});

defineEmits(['click', 'delete']);

const formatTokens = (tokens) => {
  if (!tokens) return '0';
  if (tokens > 1000) return `${(tokens / 1000).toFixed(1)}K`;
  return tokens.toString();
};

const formatModel = (model) => {
  if (!model) return 'Unknown';
  return model.replace('claude-', '').replace('-4', '');
};
</script>

<style scoped>
.agent-card {
  position: relative;
  padding: 0.75rem;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: 0.375rem;
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
}

.agent-card:hover {
  border-color: var(--accent-cyan);
  background: rgba(0, 191, 255, 0.05);
}

.agent-card.active {
  border-color: var(--accent-green);
  background: rgba(0, 255, 0, 0.05);
}

.agent-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--text-muted);
}

.status-dot.idle {
  background: var(--text-muted);
}

.status-dot.executing {
  background: var(--accent-green);
  animation: pulse 1.5s ease-in-out infinite;
}

.status-dot.error {
  background: var(--error);
}

.agent-name {
  font-size: 0.875rem;
  font-weight: 600;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.agent-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
}

.agent-type {
  color: var(--text-secondary);
}

.agent-cost {
  color: var(--accent-orange);
  font-weight: 600;
}

.agent-stats {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border-color);
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.stat .label {
  font-size: 0.625rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.stat .value {
  font-size: 0.75rem;
  color: var(--text-primary);
  font-weight: 600;
}

.btn-delete {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--error);
  color: white;
  border: none;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.2s;
  font-size: 1.25rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.agent-card:hover .btn-delete {
  opacity: 1;
}

.btn-delete:hover {
  background: #dc2626;
}
</style>
