
    

import React from 'react';
import MonacoEditor, { MonacoDiffEditor } from 'react-monaco-editor';

const DiffViewer = ({ oldValue, newValue }) => {
    const handleEditorDidMount = (diffEditor, monaco) => {
        // 建议：在这里再次确保 original 也就是左侧编辑器不可编辑
        const originalEditor = diffEditor.getOriginalEditor();
        const modifiedEditor = diffEditor.getModifiedEditor();

        originalEditor.updateOptions({ readOnly: true });
        modifiedEditor.updateOptions({ readOnly: true }); // 如果你想让整个 diff 都只读

        // 强制更新 Diff 配置
        diffEditor.updateOptions({
            renderSideBySide: true,
            readOnly: true,

            // 开启折叠未修改区域
            hideUnchangedRegions: {
                enabled: true,
                contextLineCount: 3, // 只显示变更点上下3行上下文
                minimumLineCount: 1, // 只要未修改区域超过1行就折叠
                revealLineCount: 20
            }
        });
        diffEditor.layout();

    };

    return (
        <MonacoDiffEditor
            width="100vw"
            height="600px"
            language="typescript"
            original={oldValue}
            value={newValue}
            theme="vs-dark"
            options={{
                automaticLayout: true,
                // 小地图
                minimap: {
                    enabled: true,
                    showSlider: 'always',
                },
            }}
            editorDidMount={handleEditorDidMount}
        />
    );
};

const CodeDiff = () => {
    const generateBigFile = (isNew) => {
        const lines = [];
        lines.push('// --- 文件头部 (第 1 行) ---');
        lines.push('import React from "react";');

        // 模拟中间 500 行没变的代码
        for (let i = 0; i < 500; i++) {
            lines.push(`// 这是一行没有变动的废话代码，行号 ${i + 3}`);
        }

        // --- 这里是变动点 ---
        if (isNew) {
            lines.push('const API_KEY = "NEW_SECRET_KEY_123"; // [变更] 新的 Key');
            lines.push('console.log("System initialized with secure mode."); // [新增] 这一行是新增的');
        } else {
            lines.push('const API_KEY = "old_key_xyz"; // [变更] 旧的 Key');
        }
        // -------------------

        // 模拟后面又是 500 行没变的代码
        for (let i = 0; i < 500; i++) {
            lines.push(`// 这是一行没有变动的废话代码，行号 ${i + 505}`);
        }

        lines.push('export default App;');
        return lines.join('\n');
    };

    const originalCode = generateBigFile(false); // 旧文件
    const modifiedCode = generateBigFile(true);  // 新文件

    return (
        <DiffViewer oldValue={originalCode} newValue={modifiedCode} />
    );
}
export default CodeDiff;