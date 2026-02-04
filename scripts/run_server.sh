
#!/bin/bash

# Set environment variables
export LARK_APP_ID="cli_a8edf438c525100b"
export LARK_APP_SECRET="6Q1d7TYy8XP0V9u78GsfSfllxX7RceAS"

# Get script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
DIST_CLI="$PROJECT_ROOT/src/dist/cli.js"

# Run the MCP server
echo "Starting Lark MCP Server..."
node "$DIST_CLI" mcp
