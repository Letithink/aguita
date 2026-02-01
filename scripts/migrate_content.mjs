
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Helper to format date "DD . MM . YYYY" to YYYY-MM-DD
function parseDate(dateStr) {
    if (!dateStr) return new Date().toISOString().split('T')[0];
    const parts = dateStr.split('.').map(s => s.trim());
    if (parts.length === 3) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return new Date().toISOString().split('T')[0];
}

// Helper to slugify
function slugify(text) {
    if (!text) return 'untitled';
    return text.toString().toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
}

async function transformAndImport(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');

        // Remove interfaces (assuming simplified structure from known files)
        // Matches "export interface Name { ... }"
        content = content.replace(/export interface \w+\s*\{[\s\S]*?\n\}/gm, '');

        // Remove type annotations in variable declarations
        // Matches ": Type =" or ": Type<...> =" including Record<...>
        // We look for export const X(: type) = 
        content = content.replace(/(export const \w+)(:\s*[^=]+)(\s*=)/g, '$1$3');

        // Remove any other TypeScript specific syntax if needed
        // (The provided files look clean otherwise)

        // Write to a temp file
        const tempFilename = `temp_${path.basename(filePath, '.ts')}_${Date.now()}.mjs`;
        const tempFile = path.join(__dirname, tempFilename);
        fs.writeFileSync(tempFile, content);

        const moduleUrl = new URL(`file://${tempFile}`).href;
        const module = await import(moduleUrl);
        return { module, tempFile };
    } catch (e) {
        console.error(`Error transforming ${filePath}:`, e);
        return { module: null, tempFile: null };
    }
}

async function migrate() {
    const pressPath = path.join(process.cwd(), 'src/data/PressData.ts');
    const blogPath = path.join(process.cwd(), 'src/data/BlogArticles.ts');
    const tempFiles = [];

    // 1. Migrate Press Data
    if (fs.existsSync(pressPath)) {
        console.log('Migrating PressData...');
        const { module, tempFile } = await transformAndImport(pressPath);
        if (tempFile) tempFiles.push(tempFile);

        if (module && module.pressReleases) {
            const outDir = path.join(process.cwd(), 'src/content/noticias');
            if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

            module.pressReleases.forEach(item => {
                const slug = slugify(item.title);
                const filePath = path.join(outDir, `${slug}.md`);
                const date = parseDate(item.date);

                // Escape quotes for YAML frontmatter
                const safeTitle = item.title.replace(/"/g, '\\"');

                const fileContent = `---
title: "${safeTitle}"
description: "${safeTitle}"
pubDate: ${date}
image: "${item.image}"
tags: ["${item.category}"]
---

${item.title}
`;
                fs.writeFileSync(filePath, fileContent);
                console.log(`Created content/noticias/${slug}.md`);
            });
        }
    }

    // 2. Migrate Blog Data
    if (fs.existsSync(blogPath)) {
        console.log('Migrating BlogArticles...');
        const { module, tempFile } = await transformAndImport(blogPath);
        if (tempFile) tempFiles.push(tempFile);

        const articles = [];
        if (module && module.blogArticles) {
            // It's a Record<category, array> or just array depending on how it interpreted
            // The file has export const blogArticles = { defence: [...], ... }
            Object.values(module.blogArticles).flat().forEach(a => articles.push(a));
        }

        if (articles.length > 0) {
            const outDir = path.join(process.cwd(), 'src/content/blog');
            if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

            articles.forEach(item => {
                const slug = slugify(item.title);
                const filePath = path.join(outDir, `${slug}.md`);
                const date = parseDate(item.date);

                const safeTitle = item.title.replace(/"/g, '\\"');

                const fileContent = `---
title: "${safeTitle}"
description: "${safeTitle}"
pubDate: ${date}
author: "Indra Expert"
image: "${item.image}"
tags: ["${item.category}"]
---

# ${item.title}

Artículo sobre ${item.category}...
`;
                fs.writeFileSync(filePath, fileContent);
                console.log(`Created content/blog/${slug}.md`);
            });
        }
    }

    // Cleanup
    for (const f of tempFiles) {
        try {
            if (fs.existsSync(f)) fs.unlinkSync(f);
        } catch (e) {
            console.error('Error cleaning up:', e);
        }
    }
    console.log('Migration complete.');
}

migrate();
