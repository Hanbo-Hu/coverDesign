
    

import React from 'react';
import MonacoEditor from 'react-monaco-editor';
import * as monacoType from 'monaco-editor';

type EditorInstance = any; // 简化的类型定义

const CodeEditor = ({ code }: { code: string }) => {
    const handleEditorDidMount = (editor: EditorInstance, monaco: typeof monacoType) => {
        // 设置编辑器为只读
        editor.updateOptions({ readOnly: true });

        // 开启折叠未修改区域功能
        editor.updateOptions({
            readOnly: true,
            // 代码折叠配置
            folding: true,
            foldingStrategy: 'indentation',
            foldingHighlight: true,
            foldingImportsByDefault: true,
            showFoldingControls: 'always'
        });
        editor.layout();
    };

    return (
        <MonacoEditor
            width="100vw"
            height="600px"
            language="typescript"
            value={code}
            theme="vs-dark"
            options={{
                automaticLayout: true,
                // 小地图
                minimap: {
                    enabled: true,
                    showSlider: 'always',
                },
                // 代码折叠配置
                folding: true,
                foldingStrategy: 'indentation',
                foldingHighlight: true,
                foldingImportsByDefault: true,
                showFoldingControls: 'always'
            }}
            editorDidMount={handleEditorDidMount}
        />
    );
};

const CodeDiff = () => {
    const generateFile = () => {
        const lines = [];
        lines.push('// --- 文件头部 (第 1 行) ---');
        lines.push('import React from "react";');

        // 模拟中间多行代码
        for (let i = 0; i < 500; i++) {
            lines.push(`// 这是一行示例代码，行号 ${i + 3}`);
        }

        // 代码内容
        lines.push('const API_KEY = "NEW_SECRET_KEY_123";');
        lines.push('console.log("System initialized with secure mode.");');
        
        // 模拟后面多行代码
        for (let i = 0; i < 500; i++) {
            lines.push(`// 这是一行示例代码，行号 ${i + 505}`);
        }

        lines.push('export default App;');
        return lines.join('\n');
    };

    const code = generateFile();

    return (
        <CodeEditor code={code} />
    );
}
export default CodeDiff;