const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    if (fs.statSync(dirFile).isDirectory()) {
      filelist = walkSync(dirFile, filelist);
    } else {
      if (dirFile.endsWith('.css') || dirFile.endsWith('.jsx')) {
        filelist.push(dirFile);
      }
    }
  });
  return filelist;
};

const files = walkSync('./src');
const replacements = {
  '#cad2c5': 'var(--c1)',
  '#84a98c': 'var(--c2)',
  '#52796f': 'var(--c3)',
  '#354f52': 'var(--c4)',
  '#2f3e46': 'var(--c5)'
};

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  for (const [hex, cssVar] of Object.entries(replacements)) {
    if (content.includes(hex)) {
      // Need to replace globally
      content = content.split(hex).join(cssVar);
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated ' + file);
  }
});
