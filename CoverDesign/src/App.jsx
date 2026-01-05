import React, { useState, useEffect, useRef } from 'react'
import './index.css'

function App() {
  // 状态管理
  const [title, setTitle] = useState('防抖/节流')
  const [subtitle, setSubtitle] = useState('添加补充性信息')
  const [author, setAuthor] = useState('作者名称')
  const [selectedBg, setSelectedBg] = useState('#10b981')
  const [customSolidColor, setCustomSolidColor] = useState('#10b981')
  const [gradStart, setGradStart] = useState('#064e3b')
  const [gradEnd, setGradEnd] = useState('#10b981')
  const [gradAngle, setGradAngle] = useState(135)
  const [promptText, setPromptText] = useState('')
  const [previewOpen, setPreviewOpen] = useState(false)
  const angleDialRef = useRef(null)
  const previewRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const authorRef = useRef(null)
  const [titlePos, setTitlePos] = useState({ x: null, y: null })
  const [subtitlePos, setSubtitlePos] = useState({ x: null, y: null })
  const [authorPos, setAuthorPos] = useState({ x: null, y: null })
  const [titleDragged, setTitleDragged] = useState(false)
  const [subtitleDragged, setSubtitleDragged] = useState(false)
  const [authorDragged, setAuthorDragged] = useState(false)
  const [editing, setEditing] = useState(null) // 'title' | 'subtitle' | 'author' | null

  const computePromptBg = (text) => {
    const dict = [
      { k: ['沉稳','商务','深灰'], v: 'linear-gradient(135deg, #111827 0%, #374151 100%)' },
      { k: ['绿色','自然','生态','治愈'], v: 'linear-gradient(135deg, #064e3b 0%, #10b981 100%)' },
      { k: ['蓝紫','科技','未来','酷'], v: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)' },
      { k: ['热情','活力','橙红'], v: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)' },
      { k: ['清新','海洋','青绿'], v: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)' }
    ]
    const t = text.trim()
    for (const item of dict) {
      if (item.k.some(w => t.includes(w))) return item.v
    }
    let h1 = 0; for (let i = 0; i < t.length; i++) h1 = (h1 * 31 + t.charCodeAt(i)) % 360
    let h2 = (h1 + 40) % 360
    const c1 = `hsl(${h1}, 65%, 48%)`
    const c2 = `hsl(${h2}, 70%, 52%)`
    return `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`
  }

  useEffect(() => {
    if (!promptText.trim()) return
    const timer = setTimeout(() => {
      setSelectedBg(computePromptBg(promptText))
    }, 300)
    return () => clearTimeout(timer)
  }, [promptText])

  useEffect(() => {
    if (!previewOpen) return
    const handler = (e) => { if (e.key === 'Escape') setPreviewOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [previewOpen])

  const updateAngleFromPointer = (clientX, clientY) => {
    const el = angleDialRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = clientX - cx
    const dy = clientY - cy
    const rad = Math.atan2(dy, dx)
    const deg = Math.round((rad * 180) / Math.PI)
    const normalized = (deg + 360) % 360
    setGradAngle(normalized)
    setSelectedBg(`linear-gradient(${normalized}deg, ${gradStart} 0%, ${gradEnd} 100%)`)
  }

  const handleDialPointerDown = (e) => {
    updateAngleFromPointer(e.clientX, e.clientY)
    const move = (evt) => updateAngleFromPointer(evt.clientX, evt.clientY)
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val))

  const startDrag = (e, ref, setPos, setDragged) => {
    const container = previewRef.current
    const el = ref.current
    if (!container || !el) return
    e.preventDefault()
    if (e.pointerId != null) {
      try { el.setPointerCapture(e.pointerId) } catch {}
    }
    const crect = container.getBoundingClientRect()
    const firstRect = el.getBoundingClientRect()
    const offsetX = e.clientX - firstRect.left
    const offsetY = e.clientY - firstRect.top
    let rafId = null
    const onMove = (evt) => {
      const currentRect = el.getBoundingClientRect()
      const nx = clamp(evt.clientX - crect.left - offsetX, 0, crect.width - currentRect.width)
      const ny = clamp(evt.clientY - crect.top - offsetY, 0, crect.height - currentRect.height)
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        setPos({ x: nx, y: ny })
        setDragged(true)
      })
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      if (e.pointerId != null) {
        try { el.releasePointerCapture(e.pointerId) } catch {}
      }
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }
  const [ratio, setRatio] = useState('vertical') // 默认竖版3:4
  const [titleAlignH, setTitleAlignH] = useState('center') // 标题水平位置: left/center/right
  const [titleAlignV, setTitleAlignV] = useState('top') // 标题垂直位置: top/middle/bottom
  const [threeLines, setThreeLines] = useState(false) // 三行展示
  const [titleWidthPercent, setTitleWidthPercent] = useState(80) // 标题宽度百分比
  const [customWidth, setCustomWidth] = useState(300)
  const [customHeight, setCustomHeight] = useState(400)

  // 颜色模板选项
  const colorTemplates = [
    // 纯色
    { id: 'solid-blue', label: '蓝色', value: '#3b82f6', style: { backgroundColor: '#3b82f6' }, ringColor: '#3b82f6' },
    { id: 'solid-red', label: '红色', value: '#ef4444', style: { backgroundColor: '#ef4444' }, ringColor: '#ef4444' },
    { id: 'solid-green', label: '绿色', value: '#10b981', style: { backgroundColor: '#10b981' }, ringColor: '#10b981' },
    { id: 'solid-purple', label: '紫色', value: '#8b5cf6', style: { backgroundColor: '#8b5cf6' }, ringColor: '#8b5cf6' },
    { id: 'solid-pink', label: '粉色', value: '#ec4899', style: { backgroundColor: '#ec4899' }, ringColor: '#ec4899' },
    { id: 'solid-cyan', label: '青色', value: '#06b6d4', style: { backgroundColor: '#06b6d4' }, ringColor: '#06b6d4' },
    { id: 'solid-lime', label: '浅绿', value: '#84cc16', style: { backgroundColor: '#84cc16' }, ringColor: '#84cc16' },
    { id: 'solid-deeppurple', label: '深紫', value: '#a855f7', style: { backgroundColor: '#a855f7' }, ringColor: '#a855f7' },
    { id: 'solid-orange', label: '橙色', value: '#f97316', style: { backgroundColor: '#f97316' }, ringColor: '#f97316' },
    { id: 'solid-lightblue', label: '浅蓝', value: '#60a5fa', style: { backgroundColor: '#60a5fa' }, ringColor: '#60a5fa' },
    // 渐变
    { id: 'grad-deepgreen', label: '深绿色渐变', value: 'linear-gradient(135deg, #064e3b 0%, #10b981 100%)', style: { backgroundImage: 'linear-gradient(135deg, #064e3b 0%, #10b981 100%)' }, ringColor: '#10b981' },
    { id: 'grad-deepgray', label: '深灰色渐变', value: 'linear-gradient(135deg, #111827 0%, #374151 100%)', style: { backgroundImage: 'linear-gradient(135deg, #111827 0%, #374151 100%)' }, ringColor: '#374151' },
    { id: 'grad-bluepurple', label: '蓝紫渐变', value: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', style: { backgroundImage: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)' }, ringColor: '#8b5cf6' },
    { id: 'grad-orangered', label: '橙红渐变', value: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)', style: { backgroundImage: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)' }, ringColor: '#ef4444' },
    { id: 'grad-tealgreen', label: '青绿渐变', value: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)', style: { backgroundImage: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)' }, ringColor: '#10b981' },
    { id: 'grad-sunset', label: '日落渐变', value: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)', style: { backgroundImage: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)' }, ringColor: '#feb47b' },
    { id: 'grad-night', label: '夜色渐变', value: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)', style: { backgroundImage: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)' }, ringColor: '#2c5364' }
  ]

  // 比例选项
  const ratioOptions = [
    { id: 'vertical', label: '竖版 3:4（通用）', width: 300, height: 400 },
    { id: 'horizontal', label: '横版 4:3（通用）', width: 400, height: 300 },
    { id: 'square', label: '方形 1:1（通用）', width: 300, height: 300 },
    { id: 'widescreen', label: '通用 16:9', width: 320, height: 180 },
    { id: 'wechat', label: '公众号封面 900×500', width: 360, height: 200 },
    { id: 'xhs', label: '小红书封面 1080×1440', width: 300, height: 400 },
    { id: 'zhihu', label: '知乎封面 1200×675', width: 320, height: 180 },
    { id: 'douyin', label: '短视频封面 9:16', width: 270, height: 480 },
    { id: 'custom', label: '自定义尺寸', width: customWidth, height: customHeight }
  ]

  // 获取当前比例的尺寸
  const currentRatio = ratioOptions.find(r => r.id === ratio)

  // 恢复初始值
  const resetValues = () => {
    setTitle('防抖/节流')
    setSubtitle('添加补充性信息')
    setAuthor('作者名称')
    setSelectedBg('#10b981')
    setRatio('vertical')
    setTitleAlignH('center')
    setTitleAlignV('top')
    setThreeLines(false)
    setTitleWidthPercent(80)
    setCustomWidth(300)
    setCustomHeight(400)
  }

  // 下载封面图
  const downloadCover = () => {
    // 这里可以添加下载功能，例如使用html2canvas库将预览区域转换为图片下载
    alert('下载功能开发中...')
  }

  return (
    <div className="container">
      <h1 className="text-2xl font-bold mb-6 text-center">封面制作工具</h1>
      <div className="flex flex-col md:flex-row gap-8">
        {/* 左侧控制面板 */}
        <div className="w-full md:w-2/3 bg-white p-6 rounded-lg shadow-lg">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">主标题</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="请输入主标题"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">副标题</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="请输入副标题"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">作者</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="请输入作者名称"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">选择模板</label>
            <div className="color-palette flex flex-wrap gap-3">
              {colorTemplates.map(tpl => (
                <button
                  key={tpl.id}
                  style={{ ...tpl.style, '--ring-color': tpl.ringColor }}
                  className={selectedBg === tpl.value ? 'active' : ''}
                  onClick={() => setSelectedBg(tpl.value)}
                  title={tpl.label}
                />
              ))}
            </div>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-xs text-gray-600">当前背景</span>
              <span className="bg-swatch" style={{ background: selectedBg }} />
              <span className="text-xs text-gray-700">
                {colorTemplates.find(t => t.value === selectedBg)?.label || (selectedBg.startsWith('linear-gradient') ? '自定义渐变' : selectedBg)}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">自定义背景</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <span className="block text-xs text-gray-600 mb-1">纯色（实时）</span>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={customSolidColor}
                    onChange={(e) => {
                      const v = e.target.value
                      setCustomSolidColor(v)
                      setSelectedBg(v)
                    }}
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <span className="block text-xs text-gray-600 mb-1">渐变</span>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-600">起始</span>
                  <input
                    type="color"
                    value={gradStart}
                    onChange={(e) => {
                      const v = e.target.value
                      setGradStart(v)
                      setSelectedBg(`linear-gradient(${gradAngle}deg, ${v} 0%, ${gradEnd} 100%)`)
                    }}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-600">结束</span>
                  <input
                    type="color"
                    value={gradEnd}
                    onChange={(e) => {
                      const v = e.target.value
                      setGradEnd(v)
                      setSelectedBg(`linear-gradient(${gradAngle}deg, ${gradStart} 0%, ${v} 100%)`)
                    }}
                  />
                </div>
                <div className="col-span-2 flex items-center gap-3">
                  <div
                    className="angle-dial"
                    ref={angleDialRef}
                    onPointerDown={handleDialPointerDown}
                    style={{ cursor: 'grab' }}
                  >
                    <div className="needle" style={{ transform: `rotate(${gradAngle}deg)` }} />
                  </div>
                  <input
                    className="w-16 px-2 py-1 border border-gray-300 rounded-md text-sm"
                    type="number"
                    min={0}
                    max={360}
                    value={gradAngle}
                    onChange={(e) => {
                      const v = Math.max(0, Math.min(360, Number(e.target.value)))
                      setGradAngle(v)
                      setSelectedBg(`linear-gradient(${v}deg, ${gradStart} 0%, ${gradEnd} 100%)`)
                    }}
                  />
                  <span className="text-xs text-gray-600">{gradAngle}°</span>
                </div>
                <div className="col-span-2">
                  <div className="gradient-preview" style={{ background: `linear-gradient(${gradAngle}deg, ${gradStart} 0%, ${gradEnd} 100%)` }} />
                </div>
              </div>
            </div>
          </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">根据文本生成配色（实时）</label>
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="输入关键词自动生成，如：沉稳 商务 蓝紫 科技"
            />
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">封面尺寸比例</label>
            <div className="ratio-buttons flex flex-wrap">
              {ratioOptions.map(option => (
                <button
                  key={option.id}
                  className={`${ratio === option.id ? 'active' : ''} m-1`}
                  onClick={() => setRatio(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {ratio === 'custom' && (
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">宽度（px）</label>
                  <input type="number" min={100} value={customWidth} onChange={(e) => setCustomWidth(Number(e.target.value))} />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">高度（px）</label>
                  <input type="number" min={100} value={customHeight} onChange={(e) => setCustomHeight(Number(e.target.value))} />
                </div>
              </div>
            )}
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">标题排版</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs text-gray-600 mb-1">水平位置</span>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={titleAlignH}
                  onChange={(e) => setTitleAlignH(e.target.value)}
                >
                  <option value="left">左对齐</option>
                  <option value="center">居中</option>
                  <option value="right">右对齐</option>
                </select>
              </div>
              <div>
                <span className="block text-xs text-gray-600 mb-1">垂直位置</span>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={titleAlignV}
                  onChange={(e) => setTitleAlignV(e.target.value)}
                >
                  <option value="top">顶部</option>
                  <option value="middle">中部</option>
                  <option value="bottom">底部</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <span className="block text-xs text-gray-600 mb-1">标题宽度（换行控制）：{titleWidthPercent}%</span>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={titleWidthPercent}
                  onChange={(e) => setTitleWidthPercent(Number(e.target.value))}
                />
              </div>
              <div className="md:col-span-2 flex items-center justify-between">
                <span className="text-sm">三行展示主标题</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={threeLines}
                    onChange={(e) => setThreeLines(e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="btn-primary flex-1" onClick={downloadCover}>
              下载封面图
            </button>
            <button className="btn-secondary flex-1" onClick={resetValues}>
              恢复初始值
            </button>
            <button className="btn-secondary" onClick={() => setPreviewOpen(true)}>预览模式</button>
          </div>
        </div>

        {/* 右侧预览区域 */}
        <div className="w-full md:w-1/3">
          <div className="preview-container">
            <div
              className="preview-content"
              style={{
                background: selectedBg,
                width: `${currentRatio?.width}px`,
                height: `${currentRatio?.height}px`,
                margin: '0 auto'
              }}
            >
              <div ref={previewRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
                {(() => {
                  const style = { position: 'absolute' }
                  if (titleDragged && titlePos.x != null && titlePos.y != null) {
                    style.left = 0
                    style.top = 0
                    style.transform = `translate(${titlePos.x}px, ${titlePos.y}px)`
                  } else {
                    const transforms = []
                    if (titleAlignH === 'center') { style.left = '50%'; transforms.push('translateX(-50%)') }
                    else if (titleAlignH === 'left') { style.left = '24px' }
                    else if (titleAlignH === 'right') { style.right = '24px' }
                    if (titleAlignV === 'middle') { style.top = '50%'; transforms.push('translateY(-50%)') }
                    else if (titleAlignV === 'top') { style.top = '24px' }
                    else if (titleAlignV === 'bottom') { style.bottom = '24px' }
                    if (transforms.length) style.transform = transforms.join(' ')
                  }
                  style.width = `${(currentRatio?.width || 300) * (titleWidthPercent / 100)}px`
                  style.textAlign = titleAlignH === 'left' ? 'left' : (titleAlignH === 'right' ? 'right' : 'center')
                  return (
                    <div
                      ref={titleRef}
                      className="title-block text-white draggable"
                      style={style}
                      onPointerDown={(e) => startDrag(e, titleRef, setTitlePos, setTitleDragged)}
                      onDoubleClick={() => setEditing('title')}
                    >
                      {editing === 'title' ? (
                        <input
                          className="inline-input"
                          value={title}
                          autoFocus
                          onChange={(e) => setTitle(e.target.value)}
                          onBlur={() => setEditing(null)}
                          onKeyDown={(e) => e.key === 'Enter' && setEditing(null)}
                          style={{ width: '100%' }}
                        />
                      ) : (
                        <h2 className={`preview-title ${threeLines ? 'clamp-3' : ''}`}>{title}</h2>
                      )}
                    </div>
                  )
                })()}

                {subtitle && (() => {
                  const style = { position: 'absolute' }
                  if (subtitleDragged && subtitlePos.x != null && subtitlePos.y != null) {
                    style.left = 0
                    style.top = 0
                    style.transform = `translate(${subtitlePos.x}px, ${subtitlePos.y}px)`
                  } else {
                    // 默认跟随标题块下方
                    if (titleDragged && titlePos.x != null && titlePos.y != null) {
                      style.left = 0
                      style.top = 0
                      style.transform = `translate(${titlePos.x}px, ${(titlePos.y || 0) + 40}px)`
                    } else {
                      style.left = '24px'
                      style.top = '72px'
                    }
                  }
                  style.width = `${(currentRatio?.width || 300) * (titleWidthPercent / 100)}px`
                  return (
                    <div
                      ref={subtitleRef}
                      className="text-white draggable"
                      style={style}
                      onPointerDown={(e) => startDrag(e, subtitleRef, setSubtitlePos, setSubtitleDragged)}
                      onDoubleClick={() => setEditing('subtitle')}
                    >
                      {editing === 'subtitle' ? (
                        <input
                          className="inline-input"
                          value={subtitle}
                          autoFocus
                          onChange={(e) => setSubtitle(e.target.value)}
                          onBlur={() => setEditing(null)}
                          onKeyDown={(e) => e.key === 'Enter' && setEditing(null)}
                          style={{ width: '100%' }}
                        />
                      ) : (
                        <p className="preview-subtitle">{subtitle}</p>
                      )}
                    </div>
                  )
                })()}

                {author && (() => {
                  const style = { position: 'absolute' }
                  if (authorDragged && authorPos.x != null && authorPos.y != null) {
                    style.left = 0
                    style.top = 0
                    style.transform = `translate(${authorPos.x}px, ${authorPos.y}px)`
                  } else {
                    style.left = '24px'
                    style.bottom = '24px'
                  }
                  return (
                    <div
                      ref={authorRef}
                      className="text-white draggable"
                      style={style}
                      onPointerDown={(e) => startDrag(e, authorRef, setAuthorPos, setAuthorDragged)}
                      onDoubleClick={() => setEditing('author')}
                    >
                      {editing === 'author' ? (
                        <input
                          className="inline-input"
                          value={author}
                          autoFocus
                          onChange={(e) => setAuthor(e.target.value)}
                          onBlur={() => setEditing(null)}
                          onKeyDown={(e) => e.key === 'Enter' && setEditing(null)}
                          style={{ minWidth: 120 }}
                        />
                      ) : (
                        <p className="preview-author text-white">{author}</p>
                      )}
                    </div>
                  )
                })()}
              </div>
            </div>
          </div>
        </div>
      </div>
      {previewOpen && (
        <div className="preview-overlay" onKeyDown={(e) => e.key === 'Escape' && setPreviewOpen(false)} tabIndex={-1} onClick={() => setPreviewOpen(false)}>
          <button className="preview-close" onClick={() => setPreviewOpen(false)}>关闭</button>
          <div
            className="preview-content"
            style={{
              background: selectedBg,
              width: `${(currentRatio?.width || 300) * 1.5}px`,
              height: `${(currentRatio?.height || 400) * 1.5}px`,
              margin: '0 auto'
            }}
          onClick={(e) => e.stopPropagation()}>
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              {(() => {
                const style = { position: 'absolute' }
                if (titleDragged && titlePos.x != null && titlePos.y != null) {
                  style.left = 0
                  style.top = 0
                  style.transform = `translate(${titlePos.x}px, ${titlePos.y}px)`
                } else {
                  const transforms = []
                  if (titleAlignH === 'center') { style.left = '50%'; transforms.push('translateX(-50%)') }
                  else if (titleAlignH === 'left') { style.left = '24px' }
                  else if (titleAlignH === 'right') { style.right = '24px' }
                  if (titleAlignV === 'middle') { style.top = '50%'; transforms.push('translateY(-50%)') }
                  else if (titleAlignV === 'top') { style.top = '24px' }
                  else if (titleAlignV === 'bottom') { style.bottom = '24px' }
                  if (transforms.length) style.transform = transforms.join(' ')
                }
                style.width = `${(currentRatio?.width || 300) * (titleWidthPercent / 100)}px`
                style.textAlign = titleAlignH === 'left' ? 'left' : (titleAlignH === 'right' ? 'right' : 'center')
                return (
                  <div className="title-block text-white" style={style}>
                    <h2 className={`preview-title ${threeLines ? 'clamp-3' : ''}`}>{title}</h2>
                    {subtitle && <p className="preview-subtitle">{subtitle}</p>}
                  </div>
                )
              })()}

              {subtitle && (() => {
                const style = { position: 'absolute' }
                if (subtitleDragged && subtitlePos.x != null && subtitlePos.y != null) {
                  style.left = 0
                  style.top = 0
                  style.transform = `translate(${subtitlePos.x}px, ${subtitlePos.y}px)`
                } else {
                  if (titleDragged && titlePos.x != null && titlePos.y != null) {
                    style.left = 0
                    style.top = 0
                    style.transform = `translate(${titlePos.x}px, ${(titlePos.y || 0) + 40}px)`
                  } else {
                    style.left = '24px'
                    style.top = '72px'
                  }
                }
                style.width = `${(currentRatio?.width || 300) * (titleWidthPercent / 100)}px`
                return (
                  <div className="text-white" style={style}>
                    <p className="preview-subtitle">{subtitle}</p>
                  </div>
                )
              })()}

              {author && (() => {
                const style = { position: 'absolute' }
                if (authorDragged && authorPos.x != null && authorPos.y != null) {
                  style.left = 0
                  style.top = 0
                  style.transform = `translate(${authorPos.x}px, ${authorPos.y}px)`
                } else {
                  style.left = '24px'
                  style.bottom = '24px'
                }
                return (
                  <div className="text-white" style={style}>
                    <p className="preview-author text-white">{author}</p>
                  </div>
                )
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
