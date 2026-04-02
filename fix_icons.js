const fs = require('fs');
const path = require('path');

const rootDir = 'c:/Users/saini/OneDrive/Desktop/Portfolioweb/src/components';
const files = fs.readdirSync(rootDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const fullPath = path.join(rootDir, file);
  let content = fs.readFileSync(fullPath, 'utf8');
  
  if (content.includes(\"from 'lucide-react'\")) {
    content = content.replace(/import\s+\{([^}]+)\}\s+from\s+['\"]lucide-react['\"];/g, (match, p1) => {
      const imports = p1.split(',').map(s => s.trim()).filter(s => s);
      const newImports = imports.map(i => \Lu\\ as \\).join(', ');
      return \import { \ } from 'react-icons/lu';\;
    });
    fs.writeFileSync(fullPath, content);
  }
});
console.log('Fixed imports!');
