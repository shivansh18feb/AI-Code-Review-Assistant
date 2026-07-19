const fs = require('fs');
const path = require('path');

function findAndReplace(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            findAndReplace(fullPath);
        } else if (fullPath.endsWith('.js') || fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            // Try matching both variations to be safe
            const target1 = 'const API = "http://localhost:8080/api";';
            const replacement1 = 'const API = import.meta.env.VITE_API_URL || "http://localhost:8080/api";';
            
            if (content.includes(target1)) {
                content = content.replaceAll(target1, replacement1);
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated: ${fullPath}`);
            }
        }
    }
}

findAndReplace(path.join(__dirname, 'frontend/src'));
console.log('Finished updating frontend URLs.');
