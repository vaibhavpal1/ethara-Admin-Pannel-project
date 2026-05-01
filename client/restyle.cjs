const fs = require('fs');
const path = require('path');

function replaceInFile(filePath, replacements) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    for (const [search, replace] of replacements) {
        if (typeof search === 'string') {
            if (content.includes(search)) {
                content = content.split(search).join(replace);
                modified = true;
            }
        } else if (search instanceof RegExp) {
            if (search.test(content)) {
                content = content.replace(search, replace);
                modified = true;
            }
        }
    }
    if (modified) fs.writeFileSync(filePath, content);
}

// 1. index.html
replaceInFile('index.html', [
    ['class="dark"', ''],
]);

// 2. MainLayout.tsx
replaceInFile('src/components/layout/MainLayout.tsx', [
    ['bg-background text-on-surface antialiased flex h-screen overflow-hidden selection:bg-primary/30 selection:text-primary-fixed', 'w-full h-screen bg-slate-50 flex overflow-hidden font-sans text-slate-800'],
    ['bg-background relative', 'bg-slate-50 flex-1 flex flex-col relative'],
    ['<div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0"></div>', '']
]);

// 3. Sidebar.tsx
replaceInFile('src/components/layout/Sidebar.tsx', [
    ['bg-slate-950/90 backdrop-blur-lg shadow-2xl flex flex-col py-6 z-[60]', 'w-64 bg-white border-r border-slate-200 flex flex-col py-6 z-[60]'],
    ['border-white/5', 'border-slate-200'],
    ['text-white', 'text-slate-900'],
    ['bg-indigo-500/20', 'bg-indigo-600'],
    ['text-indigo-400 bg-indigo-500/10 border-l-4 border-indigo-500 rounded-l-none', 'bg-indigo-50 text-indigo-700 rounded-xl font-medium'],
    ['text-slate-500 hover:text-slate-200 hover:bg-white/5 active:translate-x-1', 'text-slate-500 hover:bg-slate-50 rounded-xl transition-colors font-medium'],
    ['from-indigo-500/10', 'from-indigo-50']
]);

// 4. Header.tsx
replaceInFile('src/components/layout/Header.tsx', [
    ['bg-slate-950/80 backdrop-blur-xl', 'bg-white'],
    ['border-white/10 shadow-[0_4_20px_rgba(0,0,0,0.3)]', 'border-slate-200 z-10'],
    ['bg-surface-container/50 border border-white/5', 'bg-slate-50 border border-slate-200'],
    ['focus:bg-surface-container', 'focus:bg-white focus:border-indigo-500 focus:ring-indigo-500'],
    ['text-white', 'text-slate-900'],
    ['border-white/10', 'border-slate-200'],
    ['hover:text-white', 'hover:text-indigo-600'],
    ['text-slate-400 hover:bg-white/5', 'text-slate-400 hover:bg-slate-50'],
    ['ring-transparent hover:ring-indigo-500/50', 'ring-white border-2 border-slate-200 shadow-sm']
]);

// 5. Dashboard.tsx
replaceInFile('src/pages/Dashboard.tsx', [
    // Cards
    ['glass-panel rounded-xl p-6 border border-primary/20 shadow-[inset_0_0_20px_rgba(208,188,255,0.05)] relative overflow-hidden group', 'bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group'],
    ['glass-panel rounded-xl p-6 border border-tertiary/20 shadow-[inset_0_0_20px_rgba(255,184,105,0.05)] relative overflow-hidden', 'bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden'],
    ['glass-panel rounded-xl p-6 border border-error/20 shadow-[inset_0_0_20px_rgba(255,180,171,0.05)] relative overflow-hidden', 'bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden'],
    ['bg-surface-container flex items-center justify-center border border-white/5', 'bg-indigo-50 flex items-center justify-center rounded-xl'],
    // Big list
    ['glass-panel rounded-xl border border-outline-variant overflow-hidden flex flex-col', 'bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col'],
    ['bg-surface-container-lowest/50', 'border-b border-slate-100'],
    ['bg-surface-container-highest/30 backdrop-blur-md border-b border-white/5', 'bg-slate-50 text-[11px] uppercase tracking-wider text-slate-400 font-bold'],
    ['border-white/5', 'border-slate-50'],
    ['hover:bg-white/[0.02]', 'hover:bg-slate-50'],
    ['even:bg-surface-container-low/30 odd:bg-transparent', 'odd:bg-white even:bg-slate-50/50'],
    ['bg-surface-container-high', 'bg-slate-100'],
    ['border-outline-variant', 'border-slate-200'],
    // Colors
    ['text-on-surface-variant', 'text-slate-500'],
    ['text-on-surface', 'text-slate-900'],
    ['text-outline', 'text-slate-400'],
    ['bg-secondary/10', 'bg-emerald-50'],
    ['text-secondary', 'text-emerald-600'],
    ['border-secondary/20', 'border-transparent'],
    ['bg-tertiary/10', 'bg-blue-50'],
    ['text-tertiary', 'text-blue-600'],
    ['border-tertiary/20', 'border-transparent'],
    ['bg-error/10', 'bg-red-50'],
    ['text-error', 'text-red-500'],
    ['border-error/20', 'border-transparent']
]);

// 6. TaskDetails.tsx
replaceInFile('src/pages/TaskDetails.tsx', [
    ['bg-surface-container-low/80 backdrop-blur-xl border border-outline-variant/30 rounded-xl p-gutter shadow-lg', 'bg-white p-6 rounded-3xl shadow-sm border border-slate-100'],
    ['border-outline-variant/20', 'border-slate-100'],
    ['text-on-surface-variant', 'text-slate-500'],
    ['text-on-surface', 'text-slate-900'],
    ['text-inverse-surface', 'text-slate-900'],
    ['bg-surface-container', 'bg-slate-50'],
    ['border-outline-variant/30', 'border-slate-200'],
    ['text-secondary-fixed', 'text-slate-800'],
    ['bg-primary/10', 'bg-emerald-50'],
    ['text-primary', 'text-indigo-600'],
    ['border-primary/30', 'border-emerald-200'],
    ['text-error', 'text-red-500'],
    ['bg-surface-container-high', 'bg-slate-100'],
    ['bg-outline-variant', 'bg-slate-200'],
    ['ring-surface-container-low', 'ring-white']
]);

// 7. Team.tsx
replaceInFile('src/pages/Team.tsx', [
    ['bg-surface-container rounded-xl p-6 border border-white/5', 'bg-white p-6 rounded-3xl shadow-sm border border-slate-100'],
    ['text-on-surface-variant', 'text-slate-500'],
    ['text-on-surface', 'text-slate-900'],
    ['bg-surface-container-low/50 backdrop-blur-sm border border-outline-variant', 'bg-white border border-slate-200 shadow-sm'],
    ['bg-surface-container-high', 'bg-slate-100'],
    ['border-white/5', 'border-slate-100'],
    ['bg-secondary/10', 'bg-emerald-50'],
    ['text-secondary', 'text-emerald-600'],
    ['border-secondary/20', 'border-emerald-100'],
    ['bg-tertiary/10', 'bg-amber-50'],
    ['text-tertiary', 'text-amber-600'],
    ['border-tertiary/20', 'border-amber-100'],
    // Table panel
    ['bg-surface-container-low rounded-xl border border-white/5 backdrop-blur-xl shadow-[0_8_32px_rgba(0,0,0,0.4)]', 'bg-white rounded-3xl shadow-sm border border-slate-100'],
    ['bg-surface border border-outline-variant/50', 'bg-white border border-slate-200'],
    ['text-outline', 'text-slate-400'],
    ['border-outline-variant/50', 'border-slate-200'],
    ['bg-surface-container/30', 'bg-slate-50 text-[11px] uppercase tracking-wider text-slate-400 font-bold'],
    ['hover:bg-white/[0.02]', 'hover:bg-slate-50'],
    ['bg-primary-container/20', 'bg-indigo-50'],
    ['border-primary/20', 'border-indigo-100'],
    ['text-primary', 'text-indigo-600'],
    ['border-white/10', 'border-white'],
    ['bg-surface-container-highest', 'bg-slate-200'],
    ['bg-surface-container-lowest/50', 'border-b border-slate-100 bg-white'],
    ['bg-surface-container-lowest/30', 'bg-slate-50'],
    ['bg-outline', 'bg-slate-300'],
    ['border-outline-variant', 'border-slate-300'],
    ['divide-white/5', 'divide-slate-50']
]);

// 8. AuthLayout.tsx & Login.tsx
replaceInFile('src/components/layout/AuthLayout.tsx', [
    ['bg-surface-container-lowest', 'bg-slate-50'],
    ['border-outline-variant/10', 'border-slate-200'],
    ['bg-surface-container/50 backdrop-blur-md border border-outline-variant/20', 'bg-indigo-600 border border-transparent text-white'],
    ['text-primary-container', 'text-white'],
    ['text-on-surface', 'text-slate-900'],
    ['text-on-background', 'text-slate-800'],
    ['bg-primary-container/10', 'bg-indigo-100']
]);

replaceInFile('src/pages/Login.tsx', [
    ['text-on-surface', 'text-slate-900'],
    ['text-on-surface-variant', 'text-slate-500'],
    ['bg-surface-container/30 border border-outline-variant/20', 'bg-white border border-slate-200 shadow-sm'],
    ['hover:bg-surface-container/60 hover:border-outline-variant/40', 'hover:bg-slate-50 hover:border-slate-300'],
    ['bg-outline-variant/20', 'bg-slate-200'],
    ['bg-surface-container/20 border-outline-variant/30', 'bg-white border-slate-200'],
    ['text-outline', 'text-slate-400'],
    ['text-primary-container', 'text-indigo-600'],
    ['hover:text-primary', 'hover:text-indigo-700'],
    ['focus:bg-surface-container/40 focus:border-primary-container focus:ring-primary-container/20', 'focus:bg-white focus:border-indigo-500 focus:ring-indigo-500'],
    ['bg-primary-container hover:bg-primary text-on-primary-container', 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200']
]);

console.log("Restyling complete.");
