
# Set environment variables from .env if present (optional, mostly for dev)
# In production, please set environment variables directly or use a .env file loaded by the app

# Get script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $ScriptDir
$DistCli = Join-Path $ProjectRoot "src\dist\cli.js"

# Run the MCP server
Write-Host "Starting Lark MCP Server..."
node $DistCli mcp
