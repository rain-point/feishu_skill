
const lark = require('@larksuiteoapi/node-sdk');

const APP_ID = process.env.LARK_APP_ID || "cli_a8edf438c525100b";
const APP_SECRET = process.env.LARK_APP_SECRET || "6Q1d7TYy8XP0V9u78GsfSfllxX7RceAS";
const WIKI_TOKEN = "WU5mw4JKdiem2IkX5xCczBK0nCe"; // The guide document

async function main() {
    const client = new lark.Client({
        appId: APP_ID,
        appSecret: APP_SECRET,
        loggerLevel: lark.LoggerLevel.ERROR
    });

    try {
        // 1. Get Node Info to find the obj_token
        const nodeRes = await client.wiki.space.getNode({
            params: { token: WIKI_TOKEN }
        });

        if (nodeRes.code !== 0) {
            console.error(`Failed to get node: ${nodeRes.msg}`);
            return;
        }

        const objToken = nodeRes.data.node.obj_token;
        const objType = nodeRes.data.node.obj_type;

        console.log(`Found Object: ${objToken} (${objType})`);

        // 2. Get Doc Content
        if (objType === 'docx') {
            const docRes = await client.docx.document.get({
                path: { document_id: objToken }
            });
            
            if (docRes.code === 0) {
                 // Simple text extraction for analysis
                 const blocks = docRes.data.document.body.blocks;
                 blocks.forEach(b => {
                     if (b.block_type === 2) { // Text
                         const text = b.text.elements.map(e => e.text_run?.content || "").join("");
                         console.log(text);
                     } else if (b.block_type === 3) { // Heading 1
                         const text = b.heading1.elements.map(e => e.text_run?.content || "").join("");
                         console.log(`# ${text}`);
                     } else if (b.block_type === 4) { // Heading 2
                         const text = b.heading2.elements.map(e => e.text_run?.content || "").join("");
                         console.log(`## ${text}`);
                     } else if (b.block_type === 14) { // Code
                        const text = b.code.elements.map(e => e.text_run?.content || "").join("");
                        console.log("```\n" + text + "\n```");
                     }
                 });
            }
        } else {
            console.log("Not a docx, cannot read content easily via this script.");
        }

    } catch (e) {
        console.error(e);
    }
}

main();
