<template>
  <div class="palette-overlay" @click.self="$emit('close')">
    <div class="palette-container">
      <div class="palette-header">
        <input
          ref="inputRef"
          v-model="prompt"
          type="text"
          placeholder="Type your command or message..."
          class="palette-input"
          @keydown.enter="handleSubmit"
          @keydown.esc="$emit('close')"
        />
      </div>

      <div class="palette-options">
        <label class="checkbox-label">
          <input type="checkbox" v-model="enableThinking" />
          <span>Enable extended thinking</span>
        </label>
      </div>

      <div class="palette-metadata">
        <div class="metadata-section">
          <h4>Agent Templates</h4>
          <div class="template-grid">
            <button
              v-for="template in templates"
              :key="template"
              class="template-btn"
              @click="insertTemplate(template)"
            >
              {{ template }}
            </button>
          </div>
        </div>

        <div class="metadata-section">
          <h4>Quick Commands</h4>
          <div class="commands-list">
            <div class="command-item" @click="insertCommand('ping')">
              <code>ping</code> - Test orchestrator
            </div>
            <div class="command-item" @click="insertCommand('list agents')">
              <code>list agents</code> - Show all agents
            </div>
            <div class="command-item" @click="insertCommand('delete all agents')">
              <code>delete all agents</code> - Remove all
            </div>
          </div>
        </div>
      </div>

      <div class="palette-footer">
        <button class="btn-cancel" @click="$emit('close')">
          Cancel <kbd>Esc</kbd>
        </button>
        <button class="btn-submit" @click="handleSubmit">
          Send <kbd>↵</kbd>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const emit = defineEmits(['close', 'submit']);

const prompt = ref('');
const enableThinking = ref(false);
const inputRef = ref(null);

const templates = [
  'qa-agent',
  'fast-frontend-qa-agent',
  'fast-backend-qa-agent',
  'scout-header-pills',
  'build-header-pills',
  'planner-responsive-ui',
  'builder-responsive-ui',
  'reviewer-responsive-ui',
  'ui-agent'
];

const insertTemplate = (template) => {
  prompt.value = `Create a ${template} to `;
  inputRef.value?.focus();
};

const insertCommand = (command) => {
  prompt.value = command;
  inputRef.value?.focus();
};

const handleSubmit = () => {
  if (prompt.value.trim()) {
    emit('submit', prompt.value, enableThinking.value);
  }
};

onMounted(() => {
  inputRef.value?.focus();
});
</script>

<style scoped>
.palette-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 15vh;
  z-index: 1000;
}

.palette-container {
  width: 90%;
  max-width: 700px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.palette-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--border-color);
}

.palette-input {
  width: 100%;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 0.375rem;
  padding: 0.75rem 1rem;
  color: var(--text-primary);
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

.palette-input:focus {
  border-color: var(--accent-cyan);
}

.palette-input::placeholder {
  color: var(--text-muted);
}

.palette-options {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--border-color);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.checkbox-label input {
  cursor: pointer;
}

.palette-metadata {
  padding: 1.5rem;
  max-height: 400px;
  overflow-y: auto;
}

.metadata-section {
  margin-bottom: 1.5rem;
}

.metadata-section:last-child {
  margin-bottom: 0;
}

.metadata-section h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.template-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 0.5rem;
}

.template-btn {
  padding: 0.5rem 0.75rem;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: 0.25rem;
  color: var(--text-primary);
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
}

.template-btn:hover {
  background: var(--bg-primary);
  border-color: var(--accent-cyan);
  color: var(--accent-cyan);
}

.commands-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.command-item {
  padding: 0.75rem;
  background: var(--bg-tertiary);
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.command-item:hover {
  background: var(--bg-primary);
  color: var(--text-primary);
}

.command-item code {
  color: var(--accent-cyan);
  font-weight: 600;
  margin-right: 0.5rem;
}

.palette-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}

.btn-cancel,
.btn-submit {
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-cancel {
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
}

.btn-cancel:hover {
  background: var(--bg-tertiary);
}

.btn-submit {
  background: var(--accent-cyan);
  border: none;
  color: var(--bg-primary);
}

.btn-submit:hover {
  background: #00a5e0;
}

kbd {
  background: var(--bg-tertiary);
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  opacity: 0.7;
}
</style>
