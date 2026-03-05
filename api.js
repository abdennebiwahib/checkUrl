export function checkFormat(input) {
    try {
        new URL(input);
        return true;
    } catch (e) {
        return false;
    }
}

const existingPaths = [
    { url: "https://hanovre.com/about", isFolder: true },
    { url: "https://hanovre.com/logo.png", isFolder: false }
];
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// Mock Server Call
export async function checkUrl(userInput) {
    await sleep(1000);
    const cleanUrl = userInput.replace(/\/$/, "");
    const match = existingPaths.find(item => item.url === cleanUrl);

    if (match) {
        return { 
            found: true, 
            type: match.isFolder ? "folder" : "file" 
        };
    } else {
        return { found: false, type: null };
    }
}