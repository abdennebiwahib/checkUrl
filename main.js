import { checkFormat, askServer } from './api.js';

const inputTag = document.getElementById('urlInput');
const statusText = document.getElementById('status');
let timer;

inputTag.oninput = function() {
    const val = inputTag.value.trim();

    // Reset the throttle timer on every key press
    if (timer) clearTimeout(timer);

    if (val === "") {
        statusText.innerText = "";
        return;
    }

    // Step 1: Immediate validation
    if (!checkFormat(val)) {
        statusText.innerText = "Invalid URL format...";
        statusText.style.color = "red";
        return;
    }

    statusText.innerText = "Format OK. Checking...";
    statusText.style.color = "blue";

    // Step 2: Throttled async call
    timer = setTimeout(async () => {
        const result = await checkUrl(val);
        
        if (result.found) {
            statusText.innerText = "Exists! Type: " + result.type;
            statusText.style.color = "green";
        } else {
            statusText.innerText = "Does not exist on server";
            statusText.style.color = "black";
        }
    }, 600);
};