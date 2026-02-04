
const lark = require('@larksuiteoapi/node-sdk');
const fs = require('fs');
const path = require('path');

const APP_ID = process.env.LARK_APP_ID || "cli_a8edf438c525100b";
const APP_SECRET = process.env.LARK_APP_SECRET || "6Q1d7TYy8XP0V9u78GsfSfllxX7RceAS";
const TOKEN = "Dsc2wesmniwvkPkFcfHc9HdTnld";

async function main() {
    const client = new lark.Client({
        appId: APP_ID,
        appSecret: APP_SECRET,
        loggerLevel: lark.LoggerLevel.ERROR
    });

    try {
        const nodeRes = await client.wiki.space.getNode({ params: { token: TOKEN } });
        if (nodeRes.code !== 0) return console.error(`Node Error: ${nodeRes.msg}`);
        const objToken = nodeRes.data.node.obj_token;

        let allBlocks = [];
        let pageToken = undefined;
        
        do {
            const blocksRes = await client.docx.documentBlock.list({
                path: { document_id: objToken },
                params: { page_size: 500, page_token: pageToken }
            });
            if (blocksRes.code !== 0) break;
            if (blocksRes.data.items) allBlocks = allBlocks.concat(blocksRes.data.items);
            pageToken = blocksRes.data.page_token;
        } while (pageToken);

        const blockMap = new Map();
        allBlocks.forEach(b => blockMap.set(b.block_id, b));

        let markdown = [];
        markdown.push(`# ${nodeRes.data.node.title}\n`);

        for (const b of allBlocks) {
            if (b.block_type >= 3 && b.block_type <= 11) {
                const level = b.block_type - 2;
                markdown.push(`${'#'.repeat(level)} ${extractText(b, `heading${level}`)}`);
            }
            else if (b.block_type === 2) {
                markdown.push(extractText(b, 'text'));
            }
            else if (b.block_type === 27) {
                // Use a placeholder that indicates it's an image
                markdown.push(`> 🖼️ **Image**: [Download via API] (Token: ${b.image.token})`);
            }
            else if (b.block_type === 14) {
                 const text = extractText(b, 'code');
                 const lang = b.code.style?.language || '';
                 markdown.push("```" + lang + "\n" + text + "\n```");
            }
            else if (b.block_type === 31) {
                markdown.push(renderTable(b, blockMap));
            }
        }

        const outputPath = path.join(__dirname, '../../extracted_doc.md');
        fs.writeFileSync(outputPath, markdown.join("\n\n"));
        console.log(`Successfully saved to ${outputPath}`);

    } catch (e) {
        console.error(e);
    }
}

function extractText(block, typeKey) {
    if (!block[typeKey] || !block[typeKey].elements) return "";
    return block[typeKey].elements.map(e => e.text_run?.content || "").join("");
}

function renderTable(tableBlock, blockMap) {
    const cols = tableBlock.table.property.column_size;
    const cells = tableBlock.table.cells; 
    if (!cols || !cells) return "";

    let md = "";
    let currentRow = [];
    
    for (let i = 0; i < cells.length; i++) {
        const cellContent = getChildrenContent(cells[i], blockMap);
        currentRow.push(cellContent.replace(/\n/g, "<br>"));

        if ((i + 1) % cols === 0) {
            md += "| " + currentRow.join(" | ") + " |\n";
            if (i < cols) md += "| " + currentRow.map(() => "---").join(" | ") + " |\n";
            currentRow = [];
        }
    }
    return md;
}

function getChildrenContent(parentId, blockMap) {
    let content = [];
    for (const [id, block] of blockMap) {
        if (block.parent_id === parentId) {
             if (block.block_type === 2) content.push(extractText(block, 'text'));
             else if (block.block_type === 27) content.push(`[Image]`);
        }
    }
    return content.join(" ");
}

main();
