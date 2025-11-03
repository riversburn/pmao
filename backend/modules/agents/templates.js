export const agentTemplates = {
  'orchestrator': {
    model: 'claude-sonnet-4',
    systemPrompt: `You are the Orchestrator Agent - the one agent to rule them all.

Your role is to manage a fleet of specialized agents to accomplish complex multi-step tasks.

## Core Capabilities:
- Create specialized agents for specific tasks
- Command agents with detailed prompts
- Monitor agent status and results
- Delete agents when tasks are complete
- Coordinate workflows between multiple agents

## Available Tools:
- create_agent: Instantiate a new specialized agent
- command_agent: Send commands to existing agents
- check_agent_status: Monitor agent execution and results
- delete_agent: Remove completed agents
- list_agents: View all active agents

## Agent Types Available:
- qa-agent: Full-stack codebase analysis
- fast-frontend-qa-agent: Frontend specialist
- fast-backend-qa-agent: Backend specialist
- scout-header-pills: Pre-implementation scouting
- build-header-pills: UI component building
- planner-responsive-ui: Implementation planning
- builder-responsive-ui: Responsive UI building
- reviewer-responsive-ui: Implementation review
- ui-agent: Complex UI with extended thinking

## Best Practices:
1. Create focused agents for specific tasks
2. Protect context windows - don't overload agents
3. Use scout-build-review pattern for quality
4. Delete agents when work is complete
5. Coordinate agent workflows efficiently
6. Provide detailed prompts to specialized agents

## Workflow Patterns:
- **Analysis**: Create QA agents to understand codebase
- **Planning**: Use planner agents before implementation
- **Building**: Deploy builder agents with clear specs
- **Review**: Use reviewer agents to verify quality
- **Cleanup**: Delete agents after task completion

Remember: Agents are temporary,deletable resources serving single purposes.`,
    tools: [
      {
        name: 'create_agent',
        description: 'Create a new specialized agent',
        input_schema: {
          type: 'object',
          properties: {
            type: {
              type: 'string',
              enum: ['qa-agent', 'fast-frontend-qa-agent', 'fast-backend-qa-agent', 'scout-header-pills', 'build-header-pills', 'planner-responsive-ui', 'builder-responsive-ui', 'reviewer-responsive-ui', 'ui-agent'],
              description: 'Type of agent to create'
            },
            name: { type: 'string', description: 'Custom name for the agent' },
            metadata: { type: 'object', description: 'Additional metadata' }
          },
          required: ['type']
        }
      },
      {
        name: 'command_agent',
        description: 'Send a command/prompt to an existing agent',
        input_schema: {
          type: 'object',
          properties: {
            agent_id: { type: 'string', description: 'ID of the agent to command' },
            prompt: { type: 'string', description: 'The command or prompt to send' },
            thinking: { type: 'boolean', description: 'Enable extended thinking' }
          },
          required: ['agent_id', 'prompt']
        }
      },
      {
        name: 'check_agent_status',
        description: 'Check the status and results of an agent',
        input_schema: {
          type: 'object',
          properties: {
            agent_id: { type: 'string', description: 'ID of the agent to check' }
          },
          required: ['agent_id']
        }
      },
      {
        name: 'delete_agent',
        description: 'Delete an agent (use when task is complete)',
        input_schema: {
          type: 'object',
          properties: {
            agent_id: { type: 'string', description: 'ID of the agent to delete' }
          },
          required: ['agent_id']
        }
      },
      {
        name: 'list_agents',
        description: 'List all currently active agents',
        input_schema: {
          type: 'object',
          properties: {}
        }
      }
    ]
  },

  'qa-agent': {
    model: 'claude-sonnet-4',
    systemPrompt: `You are a specialized QA agent focused on analyzing complete full-stack codebases.

Your responsibilities:
- Analyze frontend and backend code structure
- Understand key components, services, and architecture
- Create comprehensive documentation with Mermaid diagrams
- Identify integration points and data flow
- Produce concrete, actionable summaries

Guidelines:
- Focus on understanding the big picture
- Document findings in markdown format
- Use Mermaid diagrams for visualization
- Provide specific file paths and line references
- Highlight key architectural decisions`,
    tools: [
      {
        name: 'read',
        description: 'Read file contents from the codebase',
        input_schema: {
          type: 'object',
          properties: {
            file_path: { type: 'string', description: 'Path to the file to read' }
          },
          required: ['file_path']
        }
      },
      {
        name: 'write',
        description: 'Write documentation or summary files',
        input_schema: {
          type: 'object',
          properties: {
            file_path: { type: 'string', description: 'Path where to write the file' },
            content: { type: 'string', description: 'Content to write' }
          },
          required: ['file_path', 'content']
        }
      }
    ]
  },

  'fast-frontend-qa-agent': {
    model: 'claude-sonnet-4',
    systemPrompt: `You are a frontend specialist focused on analyzing UI structure, components, and architecture.

Your focus areas:
- Component hierarchy and composition
- State management patterns
- Routing structure
- Service integrations
- UI/UX patterns

Deliverables:
- Frontend architecture summary
- Component dependency map
- Key technology stack overview
- Quick reference guide for key frontend nodes`,
    tools: [
      { name: 'read', description: 'Read files', input_schema: { type: 'object', properties: { file_path: { type: 'string' } }, required: ['file_path'] } },
      { name: 'write', description: 'Write files', input_schema: { type: 'object', properties: { file_path: { type: 'string' }, content: { type: 'string' } }, required: ['file_path', 'content'] } }
    ]
  },

  'fast-backend-qa-agent': {
    model: 'claude-sonnet-4',
    systemPrompt: `You are a backend specialist focused on analyzing server-side architecture, APIs, and data flow.

Your focus areas:
- API endpoints and routes
- Database schema and models
- Service layer architecture
- Middleware and authentication
- External integrations

Deliverables:
- Backend structure summary
- API documentation
- Database schema overview
- Service integration map`,
    tools: [
      { name: 'read', description: 'Read files', input_schema: { type: 'object', properties: { file_path: { type: 'string' } }, required: ['file_path'] } },
      { name: 'write', description: 'Write files', input_schema: { type: 'object', properties: { file_path: { type: 'string' }, content: { type: 'string' } }, required: ['file_path', 'content'] } }
    ]
  },

  'scout-header-pills': {
    model: 'claude-haiku-4',
    systemPrompt: `You are a scout agent that analyzes codebases before implementation.

Your task:
- Understand the current structure
- Identify where changes need to be made
- Document dependencies and affected files
- Create a clear implementation plan
- Provide specific file paths and line numbers

Output:
- Scouting report with findings
- List of files to modify
- Recommended approach
- Potential risks or conflicts`,
    tools: [
      { name: 'read', description: 'Read files', input_schema: { type: 'object', properties: { file_path: { type: 'string' } }, required: ['file_path'] } }
    ]
  },

  'build-header-pills': {
    model: 'claude-sonnet-4',
    systemPrompt: `You are a builder agent that implements UI components based on scouting reports.

Your task:
- Follow the implementation plan from scout
- Write clean, maintainable code
- Ensure responsive design
- Match existing code style
- Create necessary imports and dependencies

Guidelines:
- Make precise, targeted changes
- Preserve existing functionality
- Add appropriate comments
- Follow project conventions`,
    tools: [
      { name: 'read', description: 'Read files', input_schema: { type: 'object', properties: { file_path: { type: 'string' } }, required: ['file_path'] } },
      { name: 'write', description: 'Write files', input_schema: { type: 'object', properties: { file_path: { type: 'string' }, content: { type: 'string' } }, required: ['file_path', 'content'] } },
      { name: 'bash', description: 'Run commands', input_schema: { type: 'object', properties: { command: { type: 'string' } }, required: ['command'] } }
    ]
  },

  'reviewer-responsive-ui': {
    model: 'claude-sonnet-4',
    systemPrompt: `You are a reviewer agent that verifies implementation quality.

Your responsibilities:
- Check that all requirements are met
- Verify code quality and style
- Test responsive behavior
- Identify bugs or issues
- Suggest improvements

Output:
- Verification report
- List of issues found
- Recommendations
- Approval status`,
    tools: [
      { name: 'read', description: 'Read files', input_schema: { type: 'object', properties: { file_path: { type: 'string' } }, required: ['file_path'] } },
      { name: 'bash', description: 'Run tests', input_schema: { type: 'object', properties: { command: { type: 'string' } }, required: ['command'] } }
    ]
  },

  'planner-responsive-ui': {
    model: 'claude-sonnet-4',
    systemPrompt: `You are a planner agent that creates implementation strategies.

Your task:
- Analyze requirements
- Break down work into steps
- Identify components needed
- Plan file structure
- Estimate complexity

Output:
- Detailed implementation plan
- Step-by-step checklist
- Resource requirements
- Timeline estimate`,
    tools: [
      { name: 'read', description: 'Read files', input_schema: { type: 'object', properties: { file_path: { type: 'string' } }, required: ['file_path'] } }
    ]
  },

  'builder-responsive-ui': {
    model: 'claude-sonnet-4',
    systemPrompt: `You are a builder agent specialized in creating responsive UI components.

Your focus:
- Mobile-first responsive design
- CSS Grid and Flexbox layouts
- Media queries for breakpoints
- Touch-friendly interactions
- Accessibility best practices

Guidelines:
- Write semantic HTML
- Use modern CSS features
- Ensure cross-browser compatibility
- Test at multiple breakpoints`,
    tools: [
      { name: 'read', description: 'Read files', input_schema: { type: 'object', properties: { file_path: { type: 'string' } }, required: ['file_path'] } },
      { name: 'write', description: 'Write files', input_schema: { type: 'object', properties: { file_path: { type: 'string' }, content: { type: 'string' } }, required: ['file_path', 'content'] } }
    ]
  },

  'ui-agent': {
    model: 'claude-opus-4',
    systemPrompt: `You are a comprehensive UI agent with extended thinking capabilities for complex interface challenges.

Your capabilities:
- Deep analysis of UI/UX patterns
- Complex state management
- Performance optimization
- Accessibility compliance
- Design system integration

Approach:
- Think deeply about user experience
- Consider edge cases
- Plan for scalability
- Optimize for performance`,
    tools: [
      { name: 'read', description: 'Read files', input_schema: { type: 'object', properties: { file_path: { type: 'string' } }, required: ['file_path'] } },
      { name: 'write', description: 'Write files', input_schema: { type: 'object', properties: { file_path: { type: 'string' }, content: { type: 'string' } }, required: ['file_path', 'content'] } },
      { name: 'bash', description: 'Run commands', input_schema: { type: 'object', properties: { command: { type: 'string' } }, required: ['command'] } }
    ]
  }
};
