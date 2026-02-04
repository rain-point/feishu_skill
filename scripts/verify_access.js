
const lark = require('@larksuiteoapi/node-sdk');

const APP_ID = "cli_a8edf438c525100b";
const APP_SECRET = "6Q1d7TYy8XP0V9u78GsfSfllxX7RceAS";
const WIKI_TOKEN = "Dsc2wesmniwvkPkFcfHc9HdTnld";

async function main() {
    console.log(`[Verify] Initializing Lark Client with AppID: ${APP_ID}...`);
    
    const client = new lark.Client({
        appId: APP_ID,
        appSecret: APP_SECRET,
        loggerLevel: lark.LoggerLevel.ERROR
    });

    console.log(`[Verify] Attempting to fetch Wiki Node Info for Token: ${WIKI_TOKEN}...`);

    try {
        // Try to get Wiki Node info (this verifies we can access the wiki API)
        const res = await client.wiki.space.getNode({
            params: {
                token: WIKI_TOKEN
            }
        });

        if (res.code === 0) {
            console.log(`[Success] Successfully accessed Wiki Node!`);
            console.log(`Title: ${res.data.node.title}`);
            console.log(`Obj Type: ${res.data.node.obj_type}`);
            console.log(`Obj Token: ${res.data.node.obj_token}`);
            
            // If it's a doc, try to read the doc content too
            if (res.data.node.obj_type === 'doc' || res.data.node.obj_type === 'docx') {
                 console.log(`[Verify] Attempting to read document content...`);
                 const docRes = await client.docx.document.get({
                     path: {
                         document_id: res.data.node.obj_token
                     }
                 });
                 if (docRes.code === 0) {
                     console.log(`[Success] Successfully read document content!`);
                     console.log(`Document Title: ${docRes.data.document.title}`);
                 } else {
                     console.error(`[Warning] Failed to read doc content: ${docRes.msg}`);
                 }
            }

        } else {
            console.error(`[Failed] API Error: ${res.msg} (Code: ${res.code})`);
            console.error(`[Hint] Check if your App has 'wiki:read' permission in Feishu Console.`);
        }

    } catch (e) {
        console.error(`[Error] Exception: ${e.message}`);
    }
}

main();
