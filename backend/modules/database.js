// In-memory database for simplicity (use SQLite/PostgreSQL in production)
class InMemoryDB {
  constructor() {
    this.agents = new Map();
    this.messages = new Map();
    this.toolCalls = new Map();
    this.fileOps = new Map();
  }

  prepare(query) {
    const self = this;
    return {
      run(...params) {
        // Simple INSERT/UPDATE/DELETE handler
        if (query.includes('INSERT INTO agents')) {
          const [id, name, type, status, model, systemPrompt, metadata] = params;
          self.agents.set(id, { id, name, type, status, model, system_prompt: systemPrompt, metadata, cost: 0, context_window: 0, created_at: new Date(), updated_at: new Date() });
        } else if (query.includes('INSERT INTO messages')) {
          const [id, agentId, role, content, tokensUsed] = params;
          self.messages.set(id, { id, agent_id: agentId, role, content, tokens_used: tokensUsed, timestamp: new Date() });
        } else if (query.includes('INSERT INTO tool_calls')) {
          const [id, agentId, toolName, parameters, status] = params;
          self.toolCalls.set(id, { id, agent_id: agentId, tool_name: toolName, parameters, status, timestamp: new Date() });
        } else if (query.includes('INSERT INTO file_operations')) {
          const [id, agentId, opType, filePath, contentAfter] = params;
          self.fileOps.set(id, { id, agent_id: agentId, operation_type: opType, file_path: filePath, content_after: contentAfter, timestamp: new Date() });
        } else if (query.includes('UPDATE agents')) {
          const [cost, contextWindow, id] = params.slice(-3);
          const agent = self.agents.get(id);
          if (agent) {
            if (params.length === 3) {
              agent.cost += cost;
              agent.context_window = contextWindow;
            } else {
              const [status] = params;
              agent.status = status;
            }
            agent.updated_at = new Date();
          }
        } else if (query.includes('UPDATE tool_calls')) {
          const [result, status, id] = params;
          const toolCall = self.toolCalls.get(id);
          if (toolCall) {
            toolCall.result = result;
            toolCall.status = status;
          }
        } else if (query.includes('DELETE FROM agents')) {
          const [id] = params;
          self.agents.delete(id);
          // Cascade delete
          for (const [msgId, msg] of self.messages) {
            if (msg.agent_id === id) self.messages.delete(msgId);
          }
          for (const [toolId, tool] of self.toolCalls) {
            if (tool.agent_id === id) self.toolCalls.delete(toolId);
          }
          for (const [opId, op] of self.fileOps) {
            if (op.agent_id === id) self.fileOps.delete(opId);
          }
        }
      },
      get(id) {
        return self.agents.get(id);
      },
      all(agentId) {
        if (query.includes('messages')) {
          return Array.from(self.messages.values()).filter(m => !agentId || m.agent_id === agentId);
        } else if (query.includes('tool_calls')) {
          return Array.from(self.toolCalls.values()).filter(t => !agentId || t.agent_id === agentId);
        } else if (query.includes('file_operations')) {
          return Array.from(self.fileOps.values()).filter(f => !agentId || f.agent_id === agentId);
        } else if (query.includes('agents')) {
          return Array.from(self.agents.values());
        }
        return [];
      }
    };
  }

  exec(schema) {
    // Schema initialization - no-op for in-memory
    console.log('📦 In-memory database initialized');
  }
}

const db = new InMemoryDB();

// Initialize (no-op for in-memory)
db.exec(`
  CREATE TABLE IF NOT EXISTS agents (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'idle',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    context_window INTEGER DEFAULT 0,
    cost REAL DEFAULT 0.0,
    model TEXT DEFAULT 'claude-sonnet-4',
    system_prompt TEXT,
    metadata TEXT
  );

  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    agent_id TEXT NOT NULL,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    type TEXT DEFAULT 'text',
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    tokens_used INTEGER DEFAULT 0,
    FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS tool_calls (
    id TEXT PRIMARY KEY,
    agent_id TEXT NOT NULL,
    tool_name TEXT NOT NULL,
    parameters TEXT,
    result TEXT,
    status TEXT DEFAULT 'pending',
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS file_operations (
    id TEXT PRIMARY KEY,
    agent_id TEXT NOT NULL,
    operation_type TEXT NOT NULL,
    file_path TEXT NOT NULL,
    content_before TEXT,
    content_after TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_messages_agent ON messages(agent_id);
  CREATE INDEX IF NOT EXISTS idx_tools_agent ON tool_calls(agent_id);
  CREATE INDEX IF NOT EXISTS idx_files_agent ON file_operations(agent_id);
`);

export default db;
