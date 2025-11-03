# Multi-Agent Orchestrator

**The One Agent to Rule Them All** - A powerful multi-agent orchestration system with real-time observability.

## Core Concepts

### The Three Pillars
1. **Orchestrator Agent** - Unified interface to your fleet of agents
2. **Agent CRUD** - Create, Read, Update, Delete agents at scale
3. **Observability** - Real-time monitoring of performance, costs, and results

### The Core Four (Every Agent)
- **CONTEXT** - What the agent knows
- **MODEL** - What intelligence it uses
- **PROMPT** - What you tell it to do
- **TOOLS** - What it can actually do

## Features

- ✅ Multi-agent orchestration with specialized agents
- ✅ Real-time WebSocket event streaming
- ✅ Cost tracking and token usage monitoring
- ✅ Agent lifecycle management (Create, Command, Monitor, Delete)
- ✅ File diff visualization
- ✅ One-click editor integration
- ✅ Dedicated agent focus (no context switching)
- ✅ Builder-Scout-Reviewer pattern support
- ✅ Configurable API keys and Claude Code session integration

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Add your API keys to .env
# ANTHROPIC_API_KEY=your_key_here

# Run the system
npm run dev
```

Access the dashboard at `http://localhost:5173`

## Architecture

```
frontend/          # Vue.js UI with real-time observability
├── src/
│   ├── components/    # UI components
│   ├── stores/        # Pinia state management
│   ├── services/      # API and WebSocket services
│   └── App.vue

backend/           # Node.js orchestrator service
├── modules/
│   ├── database.js    # SQLite database
│   ├── orchestrator.js # Agent management
│   └── agents/        # Agent templates
└── server.js      # Express + WebSocket server
```

## Agent Types

- **qa-agent** - Full-stack codebase analysis
- **fast-frontend-qa-agent** - Frontend specialist
- **fast-backend-qa-agent** - Backend specialist
- **build-header-pills** - UI component builder
- **scout-header-pills** - Pre-implementation scout
- **builder-responsive-ui** - Responsive UI builder
- **planner-responsive-ui** - UI planning
- **reviewer-responsive-ui** - Implementation reviewer

## Usage Examples

### Create and Command Agents
```
Create three agents: summarize codebase, build structure summary with Mermaid diagrams
```

### Scout and Build Pattern
```
Scout and build: create simple flat colorless gray pills for app header
```

### Monitor and Delete
```
List agents and check status
Delete all agents
```

## Configuration

### API Keys
Set in `.env`:
- `ANTHROPIC_API_KEY` - For Claude API access
- `CLAUDE_CODE_SESSION_ID` - (Optional) For Claude Code integration

### Agent Templates
Add custom agents in `backend/modules/agents/`

## Core Principles

1. **Agents are deletable temporary resources** - Single purpose, then delete
2. **Protect context windows** - Focused agents, no context switching
3. **Observability is key** - Can't improve what you can't measure
4. **Results-oriented** - Every agent produces concrete output
5. **Scale through orchestration** - Not one monolithic agent

## License

MIT
