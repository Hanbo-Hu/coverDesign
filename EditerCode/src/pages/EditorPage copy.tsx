
import React, { useState, useRef, useEffect } from 'react';
import { Editor } from '@monaco-editor/react'; // 导入新库
import type { Monaco } from '@monaco-editor/react'; // 类型定义

const codeDiff = `//
//  AWENewsAISmartABConfig.m
//  AWEDiscoverDImpl
//
//  Created by ByteDance on 2025/8/11.
//

#import "AWENewsAISmartABConfig.h"
#import "AWENewsAISmartDefines.h"

#import <ByteDanceKit/NSDictionary+BTDAdditions.h>

#import <AWEAppSettings/AWEAppSettings.h>
#import <AWESettingsService/AWEDiscoverDABTestServiceObjCImpl.h>
#import <AWEDiscoverDCaCSubscriber/AWEDiscoverDABTestService_CaC.h>

@implementation AWENewsAISmartABConfig

+ (NSString *)headerTitle
{
    return [[AWEAppSettings awemeSettings] stringForKeyPath:@"news_ai_smart_header_title" defaultValue:@"AI智选资讯"];;
}

+ (NSString *)discoverTabTitle
{
    return [[[self mainTabConfig] btd_dictionaryValueForKey:kAWENewsAiSmartDiscoverTabName] btd_stringValueForKey:@"title"] ?: @"发现";
}

+ (NSString *)trackTabTitle
{
    return [[[self mainTabConfig] btd_dictionaryValueForKey:kAWENewsAiSmartTrackTabName] btd_stringValueForKey:@"title"] ?: @"追踪";
}

+ (NSInteger)tabIndexWithTitle:(NSString *)title
{
    return [[[self mainTabConfig] btd_dictionaryValueForKey:title] btd_intValueForKey:@"index"] ?: 0;
}

+ (NSArray<NSString *> *)containerBackgroundURLs
{
    NSDictionary *uiConfig = [self containerUIConfig];
    NSDictionary *backgroundConfig = [uiConfig btd_dictionaryValueForKey:@"background_config"];
    NSString *lightImageURL = [backgroundConfig btd_stringValueForKey:@"light"];
    
    return lightImageURL ? @[lightImageURL] : @[];
}

+ (NSDictionary *)mainTabConfig
{
    NSDictionary *uiConfig = [self containerUIConfig];
    return [uiConfig btd_dictionaryValueForKey:@"tab_config"];
}

+ (NSDictionary *)containerUIConfig
{
    static NSDictionary *uiConfig;
    static dispatch_once_t onceToken;
    dispatch_once(&onceToken, ^{
        uiConfig = [[AWEAppSettings awemeSettings] dictionaryForKeyPath:@"news_smart_ui_config" defaultValue:@{
            @"background_config": @{
                @"light": @"https://lf3-static.bytednsdoc.com/obj/eden-cn/jpwva_upfbvk/ljhwZthlaukjlkulzlp/ai_news/ai_news_bg.png",
            },
            @"tab_config": @{
                kAWENewsAiSmartDiscoverTabName: @{
                    @"title": @"发现",
                    @"index": @(0),
                },
                kAWENewsAiSmartTrackTabName:  @{
                    @"title": @"追踪",
                    @"index": @(1),
                },
            },
        }];
    });
    return uiConfig;
}

+ (NSArray<NSString *> *)trackDetailBackgroundURLs
{
    NSDictionary *uiConfig = [self trackDetailUIConfig];
    NSDictionary *backgroundConfig = [uiConfig btd_dictionaryValueForKey:@"track_detail_background_config"];
    NSString *lightImageURL = [backgroundConfig btd_stringValueForKey:@"light"];

    return lightImageURL ? @[lightImageURL] : @[];
}

+ (NSDictionary *)trackDetailUIConfig
{
    static NSDictionary *uiConfig;
    static dispatch_once_t onceToken;
    dispatch_once(&onceToken, ^{
        uiConfig = [[AWEAppSettings awemeSettings] dictionaryForKeyPath:@"news_smart_track_detail_ui_config" defaultValue:@{
            @"track_detail_background_config": @{
                @"light": @"https://lf3-static.bytednsdoc.com/obj/eden-cn/jpwva_upfbvk/ljhwZthlaukjlkulzlp/ai_news/ai_news_bg.png",
            },
        }];
    });
    return uiConfig;
}

+ (BOOL)enableAINewsPersonalRecomWithDup
{
    return AWEABTestExperiment.syncGetAINewsPersonalRecomWithDup.rawValue;
}

+ (BOOL)enableAINewsLynxCardPreCreate
{
    return AWEABTestExperiment.syncGetEnableAINewsLynxCardPreCreate.rawValue;
}

+ (BOOL)enableAINewsLynxCardPreCreateCount
{
    return AWEABTestExperiment.syncGetEnableAINewsLynxCardPreCreateCount.rawValue;
}

+ (BOOL)enableUpdateHeightWithDislike
{
    return [AWEDiscoverDABTestServiceObjc enableNewsAiSmartUpdateHeightWithDislike];
}

+ (BOOL)enablePreloadImage
{
    return [AWEDiscoverDABTestServiceObjc enableNewsAiSmartPreloadImage];
}

+ (BOOL)resolveNewsAiSmartInsertCrash
{
    return [AWEDiscoverDABTestServiceObjc resolveNewsAiSmartInsertCrash];
}

@end`
const CustomFoldEditor: React.FC = () => {
  const [lineNumber, setLineNumber] = useState<string>('100');
  const [editorInstance, setEditorInstance] = useState<any>(null); // 使用state而不是ref来存储编辑器实例
  
  const handleEditorDidMount = (
    editor: any,
    monaco: Monaco
  ) => {
    // 关键修改：使用state而不是ref，这样可以触发重新渲染和effect
    setEditorInstance(editor);
    console.log('✅ 编辑器实例已保存到state');
    
    // 原有的初始化代码
    const model = editor.getModel();
    if (!model) return;
    
    // 注册 Provider
    monaco.languages.registerFoldingRangeProvider('javascript', {
      provideFoldingRanges: (model, context, token) => {
        return [
          {
            start: 50,
            end: 100,
            kind: monaco.languages.FoldingRangeKind.Comment
          }
        ];
      },
    });

    // 延迟折叠
    setTimeout(() => {
      console.log('✅ 延迟折叠执行');
      editor.getAction('editor.foldAll')?.run();
    }, 1000);
  };

  const editorOptions = {
readOnly: true,
    folding: true,
    foldingStrategy: 'auto',
    showFoldingControls: 'always',
    'editor.folding.enable': true, // 显式启用折叠
  'editor.folding.autoFoldOnOpen': false, // 关闭默认自动折叠，避免冲突
    lineNumbers: 'on',
    minimap: { enabled: true },
    fontSize: 14,
  };


  return (
    <div>
      <div style={{ marginBottom: '10px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <label htmlFor="lineNumber">跳转到行号：</label>
        <input
          id="lineNumber"
          type="number"
          min="1"
          value={lineNumber}
          onChange={(e) => setLineNumber(e.target.value)}
          style={{
            padding: '8px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            width: '100px'
          }}
        />
        <button
          style={{
            padding: '8px 16px',
            backgroundColor: '#0078d4',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          滚动到该行
        </button>
      </div>
      <div style={{ height: '600px', border: '1px solid #ccc' }}>
        <Editor
          width={800}
          height="100%"
          language="javascript" // 与 Provider 语言一致
          theme="vs-dark"
          value={codeDiff}
          options={editorOptions as any}
          // 只保留一个onMount属性
          onMount={(editor, monaco) => {
            // 添加额外的属性以确保更好的渲染和事件处理
            handleEditorDidMount(editor, monaco);
          }}
        />
      </div>
    </div>
  );
};

export default CustomFoldEditor;
      
import React from 'react';
import { Editor } from '@monaco-editor/react'; // 导入新库
import type { Monaco } from '@monaco-editor/react'; // 类型定义
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';

const CustomFoldEditor: React.FC = () => {
  const handleEditorDidMount = (
    editor: monaco.editor.IStandaloneCodeEditor,
    monaco: Monaco
  ) => {
      const model = editor.getModel();
    if (!model) return;
    console.log('✅ 新库 onMount 执行');
    // 注册 Provider（逻辑不变，指定具体语言）
    monaco.languages.registerFoldingRangeProvider('javascript', {
      provideFoldingRanges: (model, context, token) => {
        return [
          {
            start: 5,
            end: 7,
            kind: monaco.languages.FoldingRangeKind.Comment,
          }
        ];
      },
    });


    // 延迟折叠
    setTimeout(() => {
      console.log('✅ 延迟折叠执行');
      console.log(editor.getAction('editor.foldAll'))
      editor.getAction('editor.foldAll')?.run();
    }, 1000);
  };

  const editorOptions = {
    folding: true,
    foldingStrategy: 'auto',
    showFoldingControls: 'always',
    'editor.folding.enable': true, // 显式启用折叠
  'editor.folding.autoFoldOnOpen': false, // 关闭默认自动折叠，避免冲突
    lineNumbers: 'on',
    minimap: { enabled: false },
    fontSize: 14,
  };

  const testCode = `// #region 工具函数
function formatDate(date) {
  // 123
  return date.toLocaleString();
  // 456
}
// #endregion

console.log('测试');`;

  return (
    <div style={{ height: '600px', border: '1px solid #ccc' }}>
      <Editor
        height="100%"
        language="javascript" // 与 Provider 语言一致
        theme="vs-dark"
        value={testCode}
        options={editorOptions as any}
        onMount={handleEditorDidMount}
      />
    </div>
  );
};

export default CustomFoldEditor;

    

// import React, { useRef, useEffect, useState } from 'react';

// // 注意: 为了绕开模块依赖错误，我们假设 monaco 库已通过 <script> 标签全局加载。
// // 在浏览器环境中，monaco 对象将直接在 window 上可用。
// // 这里的类型声明用于提高开发体验，但在实际编译中依赖于全局对象。
// // const monaco = window.monaco; 

// const SmartContextFold = () => {
//   const editorRef = useRef(null);
//   const monacoRef = useRef(null);
//   const containerRef = useRef(null);
//   const [isLoaded, setIsLoaded] = useState(false);

//   // 1. 模拟代码内容
//   const code = `// Line 1: 文件开始
// // Line 2
// function heavyLogic() { // Symbol Start: Line 3
//     // Line 4 (begin_line + 1)
//     // Line 5 (begin_line + 2) -> 上部折叠开始
//     // Line 6
//     // Line 7
//     // Line 8
//     // Line 9
//     // Line 10
//     // Line 11
//     // Line 12
//     // Line 13 (first_line - 2) -> 上部折叠结束
//     // Line 14 (first_line - 1)
//     const a = "Changed Here"; // [变更行] Line 15 (first_line)
//     // Line 16
//     // Line 17
//     // ... 中间可能还有其他变更 ...
//     // Line 30
//     // Line 31
//     // Line 32
//     // Line 33
//     // Line 34 (last_line - 1)
//     const b = "Changed Here Too"; // [变更行] Line 35 (last_line)
//     // Line 36 (last_line + 1)
//     // Line 37 (last_line + 2) -> 下部折叠开始
//     // Line 38
//     // Line 39
//     // Line 40
//     // Line 41
//     // Line 42 (end_line - 2) -> 下部折叠结束
//     // Line 43 (end_line - 1)
// } // Symbol End: Line 44
// // Line 45
// `;

//   // 2. 模拟数据结构
//   const fileLineHighlightsDiff = { 15: true, 35: true };
//   const symbols = [{ name: 'heavyLogic', begin_line: 3, end_line: 44 }];

//   // 3. 核心初始化逻辑
//   useEffect(() => {
//     // 检查 monaco 是否在 window 上可用
//     if (typeof window.monaco === 'undefined' || !containerRef.current) {
//         console.error("Monaco Editor is not loaded or container is unavailable.");
//         // 在实际项目中，您需要确保 monaco 脚本已经加载
//         return;
//     }
    
//     monacoRef.current = window.monaco;
//     const monaco = monacoRef.current;
    
//     // 初始化编辑器
//     editorRef.current = monaco.editor.create(containerRef.current, {
//       value: code,
//       language: 'javascript',
//       theme: 'vs-dark', // 使用 vs-dark
//       automaticLayout: true,
//       folding: false, // 禁用原生折叠
//       lineNumbers: 'on',
//       minimap: { enabled: false },
//       readOnly: true,
//     });

//     setIsLoaded(true);
    
//     // 执行折叠逻辑
//     applySmartFolding(editorRef.current, monaco);

//     // 清理函数
//     return () => {
//       editorRef.current?.dispose();
//     };
//   }, []);

//   // 4. 应用智能折叠 (HiddenAreas + ViewZones)
//   const applySmartFolding = (editor, monaco) => {
//     const allChangedLines = Object.keys(fileLineHighlightsDiff).map(Number).sort((a, b) => a - b);
//     const hiddenRanges = [];
//     const viewZonesData = [];

//     symbols.forEach(symbol => {
//       const begin_line = Number(symbol.begin_line);
//       const end_line = Number(symbol.end_line);
//       const changesInSymbol = allChangedLines.filter(l => l >= begin_line && l <= end_line);

//       if (changesInSymbol.length > 0) {
//         const first_line = changesInSymbol[0];
//         const last_line = changesInSymbol[changesInSymbol.length - 1];

//         // 区间 1: 上部折叠 [begin_line + 2, first_line - 2]
//         const topStart = begin_line + 2;
//         const topEnd = first_line - 2;
//         if (topStart <= topEnd) {
//           hiddenRanges.push(new monaco.Range(topStart, 1, topEnd, 1));
//           viewZonesData.push({
//             afterLineNumber: topStart - 1,
//             linesCount: topEnd - topStart + 1,
//             foldStartLine: topStart,
//             foldEndLine: topEnd,
//           });
//         }

//         // 区间 2: 下部折叠 [last_line + 2, end_line - 2]
//         const bottomStart = last_line + 2;
//         const bottomEnd = end_line - 2;
//         if (bottomStart <= bottomEnd) {
//           hiddenRanges.push(new monaco.Range(bottomStart, 1, bottomEnd, 1));
//           viewZonesData.push({
//             afterLineNumber: bottomStart - 1,
//             linesCount: bottomEnd - bottomStart + 1,
//             foldStartLine: bottomStart,
//             foldEndLine: bottomEnd,
//           });
//         }
//       }
//     });

//     // A. 隐藏行
//     editor.setHiddenAreas(hiddenRanges);

//     // B. 插入自定义 ViewZone
//     editor.changeViewZones(changeAccessor => {
//       viewZonesData.forEach(zoneData => {
//         const domNode = document.createElement('div');
//         domNode.className = 'monaco-hidden-lines-indicator';
        
//         // 确保点击时能知道要展开哪个区域
//         const linesToUnfold = zoneData.linesCount;
//         domNode.innerText = `... ${linesToUnfold} hidden lines ...`;
        
//         // 点击事件：展开隐藏的区域
//         domNode.onclick = () => {
//           // 这里是 ViewZone 模式下展开的核心逻辑：
//           // 1. 移除当前的 ViewZone
//           // 2. 移除对应的 hiddenAreas
//           // 为了简化，我们只实现一个简单的提示
//           alert(`正在尝试展开 ${linesToUnfold} 行。在实际应用中，您需要重新计算并应用新的 hiddenAreas。`);
//         };

//         changeAccessor.addZone({
//           afterLineNumber: zoneData.afterLineNumber,
//           heightInLines: 1, // 确保高度一致
//           domNode: domNode,
//         });
//       });
//     });
//   };

//   return (
//     <div style={{ padding: '20px', background: '#252526', minHeight: '100vh' }}>
//       <h3 style={{ color: '#fff' }}>Monaco Editor - ViewZone 带行数提示折叠</h3>
//       <p style={{ color: '#aaa' }}>使用 `setHiddenAreas` 和 `changeViewZones` 实现了仿 GitHub 的智能折叠，并显示了折叠的行数。</p>
      
//       {/* CSS 样式块，用于 ViewZone 提示条 */}
//       <style>
//         {`
//           .monaco-hidden-lines-indicator {
//             background: #444; 
//             color: #ddd;
//             text-align: center;
//             line-height: 20px;
//             font-size: 13px;
//             cursor: pointer;
//             border-top: 1px solid #333;
//             border-bottom: 1px solid #333;
//             font-family: monospace;
//             border-radius: 4px;
//             margin: 2px 0;
//             transition: background 0.2s;
//           }
//           .monaco-hidden-lines-indicator:hover {
//             background: #555;
//             color: #fff;
//           }
//           .editor-container {
//              height: 600px; 
//              border: 1px solid #333; 
//              border-radius: 8px; 
//              overflow: hidden; 
//              position: relative;
//           }
//         `}
//       </style>

//       {/* 5. 渲染编辑器容器 */}
//       <div className="editor-container" ref={containerRef}>
//         {/* 如果 monaco 尚未加载，可以显示加载提示 */}
//         {!isLoaded && <div style={{ color: '#fff', textAlign: 'center', padding: '50px' }}>正在加载编辑器...</div>}
//       </div>
//     </div>
//   );
// };

// // 6. 确保 Monaco 脚本加载
// // 由于我们不能直接在 React 组件外部添加 <script>，
// // 且无法在 Canvas 环境中保证 'monaco-editor' 的 npm 包可用，
// // 我们必须假设 Canvas 环境已经或将要加载 Monaco 的核心脚本。
// // 为了代码可运行性，在实际项目中您必须使用以下方式加载：
// /*
//   <script src="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.46.0/min/vs/loader.min.js"></script>
//   <script>
//     require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.46.0/min/vs' }});
//     require(['vs/editor/editor.main'], function() {
//       // 此时 window.monaco 可用，React 组件可以开始初始化
//       console.log("Monaco Editor Core Loaded.");
//     });
//   </script>
// */

// export default SmartContextFold;
