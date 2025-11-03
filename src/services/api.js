const API_BASE = '/api';

export const api = {
  async getHealth() {
    const res = await fetch(`${API_BASE}/health`);
    return res.json();
  },

  async listAgents() {
    const res = await fetch(`${API_BASE}/agents`);
    return res.json();
  },

  async getAgent(id) {
    const res = await fetch(`${API_BASE}/agents/${id}`);
    return res.json();
  },

  async createAgent(type, config = {}) {
    const res = await fetch(`${API_BASE}/agents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, config })
    });
    return res.json();
  },

  async commandAgent(id, prompt, options = {}) {
    const res = await fetch(`${API_BASE}/agents/${id}/command`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, options })
    });
    return res.json();
  },

  async deleteAgent(id) {
    const res = await fetch(`${API_BASE}/agents/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  async deleteAllAgents() {
    const res = await fetch(`${API_BASE}/agents`, {
      method: 'DELETE'
    });
    return res.json();
  },

  async sendOrchestratorPrompt(prompt, options = {}) {
    const res = await fetch(`${API_BASE}/orchestrator/prompt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, options })
    });
    return res.json();
  },

  async getMetadata() {
    const res = await fetch(`${API_BASE}/orchestrator/metadata`);
    return res.json();
  }
};
