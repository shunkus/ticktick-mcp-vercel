export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>TickTick MCP Server</h1>
      <p>This is a Model Context Protocol server for TickTick.</p>
      <h2>Available Endpoints</h2>
      <ul>
        <li><code>/api/mcp</code> - Streamable HTTP transport</li>
        <li><code>/api/sse</code> - Server-Sent Events transport</li>
      </ul>
      <h2>Available Tools</h2>
      <ul>
        <li><strong>list_projects</strong> - List all TickTick projects</li>
        <li><strong>get_tasks</strong> - Get tasks from a project or all projects</li>
        <li><strong>create_task</strong> - Create a new task</li>
        <li><strong>update_task</strong> - Update an existing task</li>
        <li><strong>complete_task</strong> - Mark a task as completed</li>
        <li><strong>delete_task</strong> - Delete a task</li>
      </ul>
    </main>
  );
}
