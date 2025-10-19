# Hero区域照片拼贴 - 快速开始

## 🎯 快速测试（1分钟上手）

### 选项1: 使用在线占位图片（最快）

1. 编辑 `collage-config.js`，设置:
```javascript
usePlaceholders: true
```

2. 刷新页面，就能看到效果了！

### 选项2: 直接在代码中启用占位图片

在 `script.js` 中的 `initHeroCollage()` 函数，找到这段代码并取消注释:

```javascript
// 取消下面的注释以使用在线占位图片进行测试
imagePaths = Array.from({length: 24}, (_, i) => 
    `https://picsum.photos/400/300?random=${i + Date.now()}`
);
```

改为:

```javascript
// 使用在线占位图片进行测试
imagePaths = Array.from({length: 24}, (_, i) => 
    `https://picsum.photos/400/300?random=${i + Date.now()}`
);
```

3. 保存并刷新页面

## 📁 使用真实图片（推荐流程）

### 步骤1: 准备图片目录
```bash
mkdir -p images/dataset
```

### 步骤2: 添加你的图片
将24张（或更多）图片复制到 `images/dataset/` 目录

### 步骤3: 使用Python工具优化（可选但推荐）

```bash
# 安装依赖
pip install Pillow

# 运行工具
python prepare_collage_images.py

# 选择选项1: 批量调整图片大小
# 选择选项2: 生成图片路径列表
```

### 步骤4: 更新配置

**方法A: 使用配置文件**
编辑 `collage-config.js`:
```javascript
usePlaceholders: false,  // 使用真实图片

images: [
    'images/dataset/your_photo1.jpg',
    'images/dataset/your_photo2.jpg',
    // ... 从 image_list.txt 复制路径
]
```

**方法B: 直接编辑脚本**
编辑 `script.js` 中的 `initHeroCollage()` 函数，更新 `imagePaths` 数组。

## 🎨 自定义样式

### 调整透明度
编辑 `style.css`:
```css
.hero-collage {
    opacity: 0.15;  /* 改为 0.2 会更明显，0.1 会更淡 */
}
```

### 改变网格布局
编辑 `style.css`:
```css
.hero-collage {
    grid-template-columns: repeat(6, 1fr);  /* 改为6列 */
    grid-template-rows: repeat(4, 1fr);     /* 改为4行 */
}
```

记得同步更新图片数量：6列 × 4行 = 24张图片

### 修改间距
```css
.hero-collage {
    gap: 4px;  /* 增加间距 */
}
```

## 📱 响应式调整

目前在移动设备上，拼贴会自动适应。如果想自定义移动端布局，在 `style.css` 末尾添加:

```css
@media screen and (max-width: 768px) {
    .hero-collage {
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: repeat(6, 1fr);
        opacity: 0.1;  /* 移动端可以设置更淡 */
    }
}
```

## ✅ 检查清单

- [ ] 已添加 `<div class="hero-collage" id="heroCollage"></div>` 到 HTML
- [ ] CSS 中包含 `.hero-collage` 样式
- [ ] JavaScript 中包含 `initHeroCollage()` 函数
- [ ] `initHeroCollage()` 在 `DOMContentLoaded` 中被调用
- [ ] 图片路径正确（或使用占位图片测试）
- [ ] 浏览器控制台无错误

## 🐛 常见问题

**Q: 看不到拼贴效果？**
- 检查浏览器控制台是否有JavaScript错误
- 确认 `heroCollage` 元素存在
- 检查CSS的 `opacity` 是否太低

**Q: 图片不显示？**
- 验证图片路径是否正确
- 检查图片文件是否存在
- 临时使用占位图片测试功能是否正常

**Q: 加载太慢？**
- 压缩图片（使用提供的Python工具）
- 减少图片数量
- 使用WebP格式

**Q: 移动端显示不正常？**
- 添加响应式媒体查询
- 调整移动端的列数和行数
- 降低移动端的透明度

## 🎬 效果预览

拼贴效果包括：
- ✨ 渐入动画（每张图片依次出现）
- 🖱️ 悬停放大效果
- 📱 响应式布局
- 🎨 半透明背景融合
- ⚡ 懒加载优化

## 下一步

1. 先用占位图片测试效果
2. 满意后替换为真实图片
3. 根据需要调整样式
4. 优化图片大小以提升性能

---

💡 **提示**: 建议图片尺寸为 400×300 像素，文件大小不超过 100KB，这样可以保证快速加载！
