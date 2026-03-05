# URL Validation & Mock Server Check

 I focused on creating a clean, modular implementation using  JavaScript without using any frameworks.

## Technical Overview

### 1. Modular Structure
I split the code into `api.js` and `main.js`. This separates the "backend" business logic (the URL check) from the "frontend" UI logic .

### 2. Efficiency with Throttling 
To prevent the application from firing a request for every single keystroke, I implemented a manual debounce using `setTimeout` and `clearTimeout`. The check only triggers once the user stops typing for 600ms, which is a standard practice to save server resources.

### 3. Data Integrity
* **Sanitization**: I used `.trim()` on the input to handle accidental whitespace during copy-paste.
* **Normalization**: The `checkUrl` function handles trailing slashes (e.g., `/about` vs `/about/`) to ensure the mock database match is accurate.

## Testing the Application

To verify the "Found" states, you can use the following test cases pre-loaded in the mock database:

| URL | Expected Result |
| `https://hanovre.com/about` | Found (Folder) |
| `https://hanovre.com/logo.png` | Found (File) |
| Any other valid URL | Not found on server |
