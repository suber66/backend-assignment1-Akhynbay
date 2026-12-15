import { getInfo } from "./router.js";
import { sendJson } from "./utils.js";

export async function handleRoute(req, res) {
    if (req.url == "/") {
        getInfo(req, res);
    } else {
        sendJson(res, 200, "Hello world");
    }
}