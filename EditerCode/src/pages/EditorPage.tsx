      
import React from 'react';
import { Editor } from '@monaco-editor/react'; // 导入新库
import type { Monaco } from '@monaco-editor/react'; // 类型定义

const CustomFoldEditor: React.FC = () => {
  const handleEditorDidMount = (
    editor: any, // 使用any类型避免monaco-editor类型依赖
    monaco: Monaco
  ) => {
    const model = editor.getModel();
    if (!model) return;
    console.log('✅ 编辑器已挂载');
    
    // 注册折叠范围提供器
    monaco.languages.registerFoldingRangeProvider('javascript', {
      provideFoldingRanges: (model, context, token) => {
        return [
          {
            startLineNumber: 5, // 正确的属性名
            endLineNumber: 7,   // 正确的属性名
            kind: monaco.languages.FoldingRangeKind.Comment,
          },
          {
            startLineNumber: 14, // 类定义开始行
            endLineNumber: 25    // 类定义结束行
          }
        ];
      },
    });

    // 延迟折叠
    setTimeout(() => {
      console.log('✅ 执行延迟折叠');
      // 尝试多种折叠方式
      if (editor.getAction('editor.foldAll')) {
        editor.getAction('editor.foldAll').run();
      } else {
        console.log('⚠️  editor.foldAll 动作不可用');
      }
    }, 1000);
  };

  const editorOptions = {
    // 折叠配置
    folding: true,
    foldingStrategy: 'auto',
    showFoldingControls: 'always',
    
    // 代码换行配置
    wordWrap: 'off',
    wordWrapColumn: 80,
    wrappingIndent: 'none',
    
    // 基本编辑器配置
    lineNumbers: 'on',
    minimap: { enabled: false },
    fontSize: 14,
    automaticLayout: true,
    scrollBeyondLastLine: false,
  };

  const testCode = `//
//  StickerApplyAILoraEffectHandler.h
//  AWEStudioRecordImpl
//
//  Created by Vashon on 2025/11/12.
//

import AWEStudioBizBasic
import AWEStudioInternalInterface
import AWEStudioRecordImpl_Private
import Foundation

@objc(AWEStickerApplyAILoraEffectHandler)
public class StickerApplyAILoraEffectHandler: AWEStickerApplyBaseHandler {
    override public func camera(_ cameraService: (any ACCCameraService)?, willApplySticker sticker: IESEffectModel?) {
        if
            let effectModel = sticker,
            effectModel.awe_mixin.aigcInfo.isAILoraUGC,
            effectModel.awe_mixin.aigcInfo.isAILoraDYEH
        {
            ACCAIGCDataManager.shared()?.preloadLoraProfileModel { _, _ in }
        }
    }
}`;

  return (
    <div style={{ height: '600px', border: '1px solid #ccc' }}>
      <Editor
        height="100%"
        language="javascript"
        theme="vs-dark"
        value={testCode}
        options={editorOptions}
        onMount={handleEditorDidMount}
      />
    </div>
  );
};

export default CustomFoldEditor;

    