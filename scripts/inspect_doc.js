
const lark = require('@larksuiteoapi/node-sdk');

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
        // 1. Get Node Info
        const nodeRes = await client.wiki.space.getNode({ params: { token: TOKEN } });
        if (nodeRes.code !== 0) return console.error(`Node Error: ${nodeRes.msg}`);
        const objToken = nodeRes.data.node.obj_token;

        console.log(`[Inspect] Doc Token: ${objToken}`);

        // 2. List Blocks (this gets the content)
        const blocksRes = await client.docx.documentBlock.list({
            path: { document_id: objToken },
            params: { page_size: 500 } // Get first 500 blocks
        });

        if (blocksRes.code === 0) {
            const blocks = blocksRes.data.items;
            let images = [];
            let tables = [];

            console.log(`[Inspect] Retrieved ${blocks.length} blocks.`);

            blocks.forEach(b => {
                // Image Block (27)
                if (b.block_type === 27) {
                    images.push({
                        id: b.block_id,
                        token: b.image.token
                    });
                }
                // Table Block (31)
                else if (b.block_type === 31) {
                    tables.push({
                        id: b.block_id,
                        rows: b.table.cells.length
                    });
                }
            });

            console.log(`[Result] Found ${images.length} images and ${tables.length} tables.`);
            
            if (images.length > 0) {
                console.log(`[Image Details]:`, JSON.stringify(images, null, 2));
                // Try to download the first image as proof of concept
                const imgToken = images[0].token;
                console.log(`[Action] Attempting to download first image: ${imgToken}`);
                
                const fileRes = await client.drive.media.download({
                    path: { file_token: imgToken }
                });
                
                if (fileRes.code === 0) {
                     console.log(`[Success] Image downloaded successfully! (Binary size: ${fileRes.writeFile ? 'Saved' : 'In Memory'})`);
                } else {
                     console.error(`[Error] Failed to download image: ${fileRes.msg}`);
                }
            }

            if (tables.length > 0) {
                console.log(`[Table Details]:`, JSON.stringify(tables, null, 2));
            }

        } else {
            console.error(`Blocks Error: ${blocksRes.msg}`);
        }

    } catch (e) {
        console.error(e);
    }
}

main();
