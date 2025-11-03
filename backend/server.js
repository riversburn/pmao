import express from 'express';
import { WebSocketServer } from 'ws';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import orchestrator from './modules/orchestrator.js';

dotenv.config();

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

const PORT = process.env.PORT || 3500;

app.use(cors());
app.use(express.json());

// WebSocket connection handling
const clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  console.log('WebSocket client connected');

  ws.on('close', () => {
    clients.delete(ws);
    console.log('WebSocket client disconnected');
  });
});

// Broadcast events to all connected clients
orchestrator.onEvent((event) => {
  const message = JSON.stringify(event);
  clients.forEach(client => {
    if (client.readyState === 1) { // OPEN
      client.send(message);
    }
  });
});

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Create agent
app.post('/api/agents', (req, res) => {
  try {
    const { type, config } = req.body;
    const agent = orchestrator.createAgent(type, config);
    res.json(agent);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// List agents
app.get('/api/agents', (req, res) => {
  const agents = orchestrator.listAgents();
  res.json(agents);
});

// Get agent status
app.get('/api/agents/:id', (req, res) => {
  const agent = orchestrator.getAgentStatus(req.params.id);
  if (!agent) {
    return res.status(404).json({ error: 'Agent not found' });
  }
  res.json(agent);
});

// Command agent
app.post('/api/agents/:id/command', async (req, res) => {
  try {
    const { prompt, options } = req.body;
    const response = await orchestrator.commandAgent(req.params.id, prompt, options);
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete agent
app.delete('/api/agents/:id', (req, res) => {
  try {
    const result = orchestrator.deleteAgent(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete all agents
app.delete('/api/agents', (req, res) => {
  try {
    const result = orchestrator.deleteAllAgents();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Orchestrator-specific endpoints

// Send prompt to orchestrator (it will create/manage agents as needed)
app.post('/api/orchestrator/prompt', async (req, res) => {
  try {
    const { prompt, options } = req.body;

    // Get or create orchestrator agent
    let orchestratorAgent = orchestrator.listAgents().find(a => a.type === 'orchestrator');

    if (!orchestratorAgent) {
      orchestratorAgent = orchestrator.createAgent('orchestrator', {
        name: 'Main Orchestrator',
        metadata: { isPrimary: true }
      });
    }

    const response = await orchestrator.commandAgent(orchestratorAgent.id, prompt, options);
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get orchestrator tools/commands metadata
app.get('/api/orchestrator/metadata', async (req, res) => {
  const { agentTemplates } = await import('./modules/agents/templates.js');
  res.json({
    agentTemplates: Object.keys(agentTemplates),
    orchestratorTools: [
      { name: 'create_agent', description: 'Create a new specialized agent' },
      { name: 'command_agent', description: 'Send command to an existing agent' },
      { name: 'check_agent_status', description: 'Check status of an agent' },
      { name: 'delete_agent', description: 'Delete an agent' },
      { name: 'list_agents', description: 'List all active agents' }
    ],
    slashCommands: [
      '/ping',
      '/create <agent_type>',
      '/command <agent_id> <prompt>',
      '/list',
      '/delete <agent_id>',
      '/delete all'
    ]
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Orchestrator server running on port ${PORT}`);
  console.log(`📡 WebSocket server ready`);
  console.log(`🔗 API: http://localhost:${PORT}/api`);
});
