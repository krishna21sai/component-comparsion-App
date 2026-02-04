const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get('/api/code', (req, res) => {
  const { library, component } = req.query;

  if (!library || !component) {
    return res.status(400).json({ error: 'Library and component are required' });
  }

  const libFileMap = {
    'Shadcn': 'ShadcnLibrary.tsx',
    'Mui': 'MuiLibrary.tsx',
    'AntD': 'AntDLibrary.tsx',
    'MaterialUI': 'MuiLibrary.tsx',
    'Chakra': 'ChakraLibrary.tsx'
  };

  const filename = libFileMap[library];
  if (!filename) {
    return res.status(404).json({ error: 'Library not found' });
  }

  const filePath = path.join(__dirname, '../frontend/src/components', filename);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading file:', err);
      return res.status(500).json({ error: 'Failed to read library file' });
    }

    let prefix = library;
    if (library === 'Mui') prefix = 'MaterialUI';

    const componentName = `${prefix}${component}`;

    const funcRegex = new RegExp(`export function ${componentName}\\s*\\(.*?\\)\\s*{([\\s\\S]*?)^}`, 'm');
    const match = data.match(funcRegex);

    if (!match) {
      return res.status(404).json({ error: `Component ${componentName} not found in ${filename}` });
    }

    let rawBody = match[0];

    // Strip "box" wrapper logic
    let returnRegex = /return\s*\(\s*([\s\S]*?)\s*\);/s;
    let returnMatch = rawBody.match(returnRegex);

    if (returnMatch) {
      const returnContent = returnMatch[1];
      if (returnContent.trim().startsWith('<div')) {
        const firstTagOrComponentStart = returnContent.indexOf('>');
        const lastTagStart = returnContent.lastIndexOf('</div>');

        if (firstTagOrComponentStart !== -1 && lastTagStart !== -1) {
          const innerContent = returnContent.substring(firstTagOrComponentStart + 1, lastTagStart).trim();
          const newReturn = `return (\n        ${innerContent}\n    );`;
          rawBody = rawBody.replace(returnMatch[0], newReturn);
        }
      }
    }

    // Strip MuiThemeProvider logic
    if (rawBody.includes('<MuiThemeProvider>')) {
      rawBody = rawBody.replace(/<MuiThemeProvider>\s*/g, '').replace(/\s*<\/MuiThemeProvider>/g, '');
    }

    // Strip AntDThemeProvider logic
    if (rawBody.includes('<AntDThemeProvider>')) {
      rawBody = rawBody.replace(/<AntDThemeProvider>\s*/g, '').replace(/\s*<\/AntDThemeProvider>/g, '');
    }

    // Strip ChakraThemeProvider logic
    if (rawBody.includes('<ChakraThemeProvider>')) {
      rawBody = rawBody.replace(/<ChakraThemeProvider>\s*/g, '').replace(/\s*<\/ChakraThemeProvider>/g, '');
    }

    // Filter imports logic
    const importRegex = /import\s+(?:([\w*\s{},]*)\s+from\s+)?['"](.*?)['"];?/gm;
    const allImports = [...data.matchAll(importRegex)];
    const usedImports = [];

    // Tokens: Split by non-word chars. 
    // Optimization: Also strip comments from rawBody before tokenizing to avoid false positive imports
    const bodyWithoutComments = rawBody.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const bodyTokens = new Set(bodyWithoutComments.split(/[^a-zA-Z0-9_$]/));

    allImports.forEach(match => {
      const fullStatement = match[0];
      const importClause = match[1];
      const modulePath = match[2];

      if (!importClause) {
        // Side-effect imports, e.g. import './style.css'; keep them?
        // For component code, usually not needed if it's global css, but maybe yes.
        // Let's assume we keep them if they are not global styles that we stripped?
        // Safer to keep side-effects unless we know otherwise.
        usedImports.push(fullStatement);
        return;
      }

      const keptSpecifiers = [];
      const parts = [];
      let currentPart = '';
      let braceLevel = 0;

      for (const char of importClause) {
        if (char === '{') braceLevel++;
        if (char === '}') braceLevel--;
        if (char === ',' && braceLevel === 0) {
          if (currentPart.trim()) parts.push(currentPart.trim());
          currentPart = '';
        } else {
          currentPart += char;
        }
      }
      if (currentPart.trim()) parts.push(currentPart.trim());

      parts.forEach(part => {
        if (!part.startsWith('{')) {
          const name = part.startsWith('* as ') ? part.split(' as ')[1].trim() : part.trim();
          // Special handling for React: always keep if we use JSX, or if explicitly used
          if (bodyTokens.has(name) || name === 'React') {
            keptSpecifiers.push(part);
          }
        } else {
          const content = part.replace(/^\{\s*|\s*\}$/g, '');
          const namedList = content.split(',').map(s => s.trim()).filter(Boolean);
          const keptNamed = [];

          namedList.forEach(specifier => {
            const aliasMatch = specifier.split(/\s+as\s+/);
            const localName = aliasMatch.length > 1 ? aliasMatch[1].trim() : aliasMatch[0].trim();
            if (bodyTokens.has(localName)) {
              keptNamed.push(specifier);
            }
          });

          if (keptNamed.length > 0) {
            keptSpecifiers.push(`{ ${keptNamed.join(', ')} }`);
          }
        }
      });

      if (keptSpecifiers.length > 0) {
        usedImports.push(`import ${keptSpecifiers.join(', ')} from "${modulePath}";`);
      }
    });

    const finalCode = `${usedImports.join('\n')}\n\n${rawBody}`;
    res.json({ code: finalCode });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}).on('error', (err) => {
  console.error('Server failed to start:', err);
});
