import { defineStore } from 'pinia';
import { api } from '../services/api';
import websocket from '../services/websocket';

export const useOrchestratorStore = defineStore('orchestrator', {
  state: () => ({
    agents: [],
    events: [],
    filter: 'all', // all, response, tools, thinking, hook
    activeAgentId: null,
    isCommandPaletteOpen: false,
    metadata: null,
    totalCost: 0,
    totalTokens: 0,
    activeCount: 0,
    runningCount: 0,
    logsCount: 0
  }),

  getters: {
    filteredEvents: (state) => {
      let events = state.events;

      if (state.activeAgentId) {
        events = events.filter(e => e.agentId === state.activeAgentId);
      }

      if (state.filter !== 'all') {
        events = events.filter(e => {
          switch (state.filter) {
            case 'response':
              return e.type === 'agent_response';
            case 'tools':
              return e.type === 'tool_call' || e.type === 'tool_result';
            case 'thinking':
              return e.type === 'agent_thinking';
            case 'hook':
              return e.type === 'hook';
            default:
              return true;
          }
        });
      }

      return events;
    },

    activeAgents: (state) => state.agents.filter(a => a.status !== 'idle'),

    getAgentById: (state) => (id) => state.agents.find(a => a.id === id)
  },

  actions: {
    async init() {
      // Load metadata
      this.metadata = await api.getMetadata();

      // Load existing agents
      await this.loadAgents();

      // Connect WebSocket
      websocket.connect();
      this.setupWebSocketListeners();
    },

    setupWebSocketListeners() {
      websocket.on('agent_created', (data) => {
        this.agents.push(data.agent);
        this.addEvent(data);
        this.updateStats();
      });

      websocket.on('agent_command', (data) => {
        this.addEvent(data);
      });

      websocket.on('agent_response', (data) => {
        this.addEvent(data);
      });

      websocket.on('tool_call', (data) => {
        this.addEvent(data);
      });

      websocket.on('tool_result', (data) => {
        this.addEvent(data);
      });

      websocket.on('agent_status_changed', (data) => {
        const agent = this.agents.find(a => a.id === data.agentId);
        if (agent) {
          agent.status = data.status;
          this.updateStats();
        }
        this.addEvent(data);
      });

      websocket.on('agent_deleted', (data) => {
        this.agents = this.agents.filter(a => a.id !== data.agentId);
        this.addEvent(data);
        this.updateStats();
      });
    },

    addEvent(event) {
      this.events.push({
        ...event,
        timestamp: new Date()
      });
      this.logsCount = this.events.length;

      // Keep only last 1000 events
      if (this.events.length > 1000) {
        this.events = this.events.slice(-1000);
      }
    },

    async loadAgents() {
      this.agents = await api.listAgents();
      this.updateStats();
    },

    async sendPrompt(prompt, thinking = false) {
      try {
        const response = await api.sendOrchestratorPrompt(prompt, { thinking });
        return response;
      } catch (error) {
        console.error('Failed to send prompt:', error);
        throw error;
      }
    },

    async deleteAgent(id) {
      await api.deleteAgent(id);
    },

    async deleteAllAgents() {
      await api.deleteAllAgents();
      this.agents = [];
      this.updateStats();
    },

    updateStats() {
      this.activeCount = this.agents.length;
      this.runningCount = this.agents.filter(a => a.status === 'executing').length;
      this.totalCost = this.agents.reduce((sum, a) => sum + (a.cost || 0), 0);
      this.totalTokens = this.agents.reduce((sum, a) => sum + (a.context_window || 0), 0);
    },

    setFilter(filter) {
      this.filter = filter;
    },

    setActiveAgent(id) {
      this.activeAgentId = id;
    },

    toggleCommandPalette() {
      this.isCommandPaletteOpen = !this.isCommandPaletteOpen;
    },

    clearEvents() {
      this.events = [];
      this.logsCount = 0;
    }
  }
});
