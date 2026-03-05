import { checkFormat, checkUrl } from './api.js';

const inputTag = document.getElementById('urlInput');
const statusText = document.getElementById('status');
let timer;

inputTag.oninput = function() {
    const val = inputTag.value.trim();

    if (timer) clearTimeout(timer);

    if (val === "") {
        statusText.innerText = "";
        return;
    }

    if (!checkFormat(val)) {
        statusText.innerText = "Invalid URL format ";
        statusText.style.color = "red";
        return;
    }

    statusText.innerText = "Format OK. Checking";
    statusText.style.color = "blue";

    timer = setTimeout(async () => {
        const currentRequestVal = val; 
        
        const result = await checkUrl(currentRequestVal);
        if (inputTag.value.trim() !== currentRequestVal) return;
       
        if (result.found) {
            statusText.innerText = "Exists/ Type: " + result.type;
            statusText.style.color = "green";
        } else {
            statusText.innerText = "Does not exist on server";
            statusText.style.color = "black";
        }
    }, 600);
};