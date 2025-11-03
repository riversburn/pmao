import Anthropic from '@anthropic-ai/sdk';
import { v4 as uuidv4 } from 'uuid';
import db from './database.js';
import { agentTemplates } from './agents/templates.js';

class OrchestratorService {
  constructor() {
    // Support both direct API key and Claude Code session
    const apiConfig = {};

    if (process.env.USE_CLAUDE_CODE === 'true' && process.env.CLAUDE_CODE_SESSION_ID) {
      // Use Claude Code session
      apiConfig.apiKey = process.env.ANTHROPIC_API_KEY;
      this.claudeCodeSession = process.env.CLAUDE_CODE_SESSION_ID;
      console.log('🔗 Using Claude Code session integration');
    } else if (process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_api_key_here') {
      // Use direct API key
      apiConfig.apiKey = process.env.ANTHROPIC_API_KEY;
      console.log('🔑 Using Anthropic API key');
    } else {
      console.warn('⚠️  No API key or Claude Code session configured. Please set ANTHROPIC_API_KEY or CLAUDE_CODE_SESSION_ID in .env');
    }

    this.anthropic = new Anthropic(apiConfig);
    this.activeAgents = new Map();
    this.eventCallbacks = [];
  }

  // Subscribe to orchestrator events
  onEvent(callback) {
    this.eventCallbacks.push(callback);
  }

  emit(event) {
    this.eventCallbacks.forEach(cb => cb(event));
  }

  // Create a new agent
  createAgent(type, config = {}) {
    const template = agentTemplates[type];
    if (!template) {
      throw new Error(`Unknown agent type: ${type}`);
    }

    const agentId = uuidv4();
    const agent = {
      id: agentId,
      name: config.name || `${type}-${agentId.slice(0, 8)}`,
      type,
      status: 'idle',
      model: config.model || template.model || 'claude-sonnet-4',
      systemPrompt: template.systemPrompt,
      tools: template.tools || [],
      metadata: JSON.stringify(config.metadata || {})
    };

    // Insert into database
    const stmt = db.prepare(`
      INSERT INTO agents (id, name, type, status, model, system_prompt, metadata)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(agent.id, agent.name, agent.type, agent.status, agent.model, agent.systemPrompt, agent.metadata);

    this.activeAgents.set(agentId, {
      ...agent,
      messages: [],
      context: []
    });

    this.emit({
      type: 'agent_created',
      agentId,
      agent
    });

    return agent;
  }

  // Command an agent
  async commandAgent(agentId, prompt, options = {}) {
    const agent = this.activeAgents.get(agentId);
    if (!agent) {
      throw new Error(`Agent not found: ${agentId}`);
    }

    // Update agent status
    this.updateAgentStatus(agentId, 'executing');

    this.emit({
      type: 'agent_command',
      agentId,
      prompt
    });

    try {
      const messages = [
        ...agent.messages,
        { role: 'user', content: prompt }
      ];

      const response = await this.anthropic.messages.create({
        model: agent.model,
        max_tokens: options.maxTokens || 8096,
        system: agent.systemPrompt,
        messages,
        tools: agent.tools.length > 0 ? agent.tools : undefined,
        thinking: options.thinking ? {
          type: 'enabled',
          budget_tokens: 5000
        } : undefined
      });

      // Store message
      const messageId = uuidv4();
      db.prepare(`
        INSERT INTO messages (id, agent_id, role, content, tokens_used)
        VALUES (?, ?, ?, ?, ?)
      `).run(messageId, agentId, 'assistant', JSON.stringify(response.content), response.usage.output_tokens);

      // Update agent messages
      agent.messages.push({ role: 'user', content: prompt });
      agent.messages.push({ role: 'assistant', content: response.content });

      // Update cost
      const cost = this.calculateCost(response.usage);
      db.prepare('UPDATE agents SET cost = cost + ?, context_window = ? WHERE id = ?')
        .run(cost, response.usage.input_tokens, agentId);

      // Handle tool calls
      const toolCalls = response.content.filter(block => block.type === 'tool_use');
      if (toolCalls.length > 0) {
        for (const toolCall of toolCalls) {
          await this.handleToolCall(agentId, toolCall);
        }
      }

      this.updateAgentStatus(agentId, 'idle');

      this.emit({
        type: 'agent_response',
        agentId,
        response: response.content
      });

      return response;
    } catch (error) {
      this.updateAgentStatus(agentId, 'error');
      this.emit({
        type: 'agent_error',
        agentId,
        error: error.message
      });
      throw error;
    }
  }

  // Handle tool execution
  async handleToolCall(agentId, toolCall) {
    const toolId = uuidv4();

    db.prepare(`
      INSERT INTO tool_calls (id, agent_id, tool_name, parameters, status)
      VALUES (?, ?, ?, ?, ?)
    `).run(toolId, agentId, toolCall.name, JSON.stringify(toolCall.input), 'executing');

    this.emit({
      type: 'tool_call',
      agentId,
      toolName: toolCall.name,
      parameters: toolCall.input
    });

    // Simulate tool execution (in real implementation, execute actual tools)
    let result;
    switch (toolCall.name) {
      case 'write':
        result = await this.executeTool_Write(toolCall.input);
        break;
      case 'read':
        result = await this.executeTool_Read(toolCall.input);
        break;
      case 'bash':
        result = await this.executeTool_Bash(toolCall.input);
        break;
      default:
        result = { success: false, error: 'Unknown tool' };
    }

    db.prepare('UPDATE tool_calls SET result = ?, status = ? WHERE id = ?')
      .run(JSON.stringify(result), 'completed', toolId);

    this.emit({
      type: 'tool_result',
      agentId,
      toolName: toolCall.name,
      result
    });

    return result;
  }

  // Tool implementations (placeholders - customize as needed)
  async executeTool_Write({ file_path, content }) {
    const opId = uuidv4();
    db.prepare(`
      INSERT INTO file_operations (id, agent_id, operation_type, file_path, content_after)
      VALUES (?, ?, ?, ?, ?)
    `).run(opId, 'system', 'write', file_path, content);

    return { success: true, file_path };
  }

  async executeTool_Read({ file_path }) {
    // Implement file reading
    return { success: true, content: '// File content' };
  }

  async executeTool_Bash({ command }) {
    // Implement bash execution (with safety checks)
    return { success: true, output: 'Command executed' };
  }

  // Get agent status
  getAgentStatus(agentId) {
    const agent = db.prepare('SELECT * FROM agents WHERE id = ?').get(agentId);
    if (!agent) return null;

    const messages = db.prepare('SELECT * FROM messages WHERE agent_id = ? ORDER BY timestamp').all(agentId);
    const toolCalls = db.prepare('SELECT * FROM tool_calls WHERE agent_id = ? ORDER BY timestamp').all(agentId);
    const fileOps = db.prepare('SELECT * FROM file_operations WHERE agent_id = ? ORDER BY timestamp').all(agentId);

    return {
      ...agent,
      messages,
      toolCalls,
      fileOperations: fileOps
    };
  }

  // List all agents
  listAgents() {
    return db.prepare('SELECT * FROM agents ORDER BY created_at DESC').all();
  }

  // Delete agent
  deleteAgent(agentId) {
    db.prepare('DELETE FROM agents WHERE id = ?').run(agentId);
    this.activeAgents.delete(agentId);

    this.emit({
      type: 'agent_deleted',
      agentId
    });

    return { success: true };
  }

  // Delete all agents
  deleteAllAgents() {
    const agents = this.listAgents();
    for (const agent of agents) {
      this.deleteAgent(agent.id);
    }
    return { deleted: agents.length };
  }

  // Update agent status
  updateAgentStatus(agentId, status) {
    db.prepare('UPDATE agents SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      .run(status, agentId);

    const agent = this.activeAgents.get(agentId);
    if (agent) {
      agent.status = status;
    }

    this.emit({
      type: 'agent_status_changed',
      agentId,
      status
    });
  }

  // Calculate cost (approximate based on Claude pricing)
  calculateCost(usage) {
    const inputCost = (usage.input_tokens / 1_000_000) * 3.0; // $3 per 1M input tokens
    const outputCost = (usage.output_tokens / 1_000_000) * 15.0; // $15 per 1M output tokens
    return inputCost + outputCost;
  }
}

export default new OrchestratorService();
