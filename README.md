# Lark/Feishu MCP Server

This is a Model Context Protocol (MCP) server for Lark/Feishu Open Platform.

## Features
- Access Feishu/Lark Docs, Sheets, Bitable
- Authentication via App ID / App Secret

## Setup

1. Clone the repository.
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Fill in your `LARK_APP_ID` and `LARK_APP_SECRET` in `.env`.

## Development

```bash
npm install
npm run build
node dist/cli.js mcp
```

## Deployment

To deploy this on another machine:
1. Ensure Node.js >= 20 is installed.
2. Clone the repo.
3. Install dependencies: `npm install`
4. Build: `npm run build`
5. Configure `.env`.
6. Run the server.
