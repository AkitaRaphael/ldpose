# Hero区域照片拼贴功能说明

## 概述

Hero区域的照片拼贴功能可以在页面顶部展示一个由多张图片组成的漂亮背景拼贴效果。拼贴采用8列×3行的网格布局，共24张图片。

## 文件说明

### 1. HTML结构 (`index.html`)
```html
<div class="hero-collage" id="heroCollage">
    <!-- 照片网格将由JavaScript动态生成 -->
</div>
```

### 2. CSS样式 (`style.css`)
- `.hero-collage`: 拼贴容器，使用CSS Grid布局
- `.hero-collage-item`: 单个图片容器
- 包含hover效果和渐入动画

### 3. JavaScript功能 (`script.js`)
- `initHeroCollage()`: 初始化拼贴，动态生成图片网格
- `animateCollage()`: 添加渐入动画效果

### 4. 配置文件 (`collage-config.js`)
可自定义的配置选项：
- 网格尺寸（列数、行数、间距）
- 图片路径数组
- 动画效果
- 透明度和悬停效果

### 5. 图片准备工具 (`prepare_collage_images.py`)
Python脚本，用于：
- 批量调整图片大小
- 优化图片以提升加载速度
- 生成图片路径列表
- 创建测试用占位图片

## 使用方法

### 方法1: 使用真实图片

#### 步骤1: 准备图片
1. 将你的图片放到 `images/dataset/` 目录
2. 建议使用24张图片（或更多）
3. 图片会自动调整大小和裁剪

#### 步骤2: 运行准备脚本（可选，推荐）
```bash
# 安装依赖
pip install Pillow

# 运行脚本
python prepare_collage_images.py
```

脚本可以帮你：
- 批量调整图片大小到合适尺寸（减小文件大小）
- 自动生成图片路径列表
- 优化图片质量

#### 步骤3: 更新配置
编辑 `collage-config.js`，将图片路径更新为你的实际路径：

```javascript
images: [
    'images/dataset/photo1.jpg',
    'images/dataset/photo2.jpg',
    // ... 添加更多图片
]
```

或者使用准备脚本生成的路径列表（`image_list.txt`），直接复制到配置文件。

### 方法2: 使用占位图片（用于测试）

#### 快速测试
1. 编辑 `collage-config.js`:
```javascript
usePlaceholders: true
```

2. 或者运行准备脚本创建示例图片:
```bash
python prepare_collage_images.py
# 选择选项 3
```

### 方法3: 直接在代码中修改

编辑 `script.js` 中的 `initHeroCollage()` 函数：

```javascript
const imagePaths = [
    'your/image/path1.jpg',
    'your/image/path2.jpg',
    // ... 更多图片
];
```

## 自定义选项

### 修改网格布局

在 `style.css` 中修改:
```css
.hero-collage {
    grid-template-columns: repeat(8, 1fr);  /* 修改列数 */
    grid-template-rows: repeat(3, 1fr);     /* 修改行数 */
    gap: 2px;                                /* 修改间距 */
}
```

在 `collage-config.js` 中同步修改:
```javascript
grid: {
    columns: 8,  // 列数
    rows: 3,     // 行数
    gap: 2       // 间距
}
```

### 修改透明度

在 `style.css` 中:
```css
.hero-collage {
    opacity: 0.15;  /* 0-1之间，数值越大越不透明 */
}
```

### 修改悬停效果

在 `style.css` 中:
```css
.hero-collage-item:hover img {
    transform: scale(1.1);  /* 修改缩放比例 */
}
```

### 禁用动画

在 `collage-config.js` 中:
```javascript
animation: {
    enabled: false  // 设为false禁用动画
}
```

## 图片要求

- **格式**: JPG, PNG, WebP, GIF
- **推荐尺寸**: 400×300像素（宽×高）
- **文件大小**: 每张图片建议不超过100KB
- **数量**: 至少24张（对应8列×3行网格）

## 性能优化建议

1. **压缩图片**: 使用工具如TinyPNG或提供的Python脚本压缩图片
2. **懒加载**: 已内置，图片会延迟加载
3. **WebP格式**: 如果浏览器支持，使用WebP可以显著减小文件大小
4. **CDN**: 将图片托管到CDN以提升加载速度

## 响应式设计

拼贴在移动设备上会自动调整：
- 小屏幕设备上可能会隐藏或调整网格布局
- 可以在 `style.css` 的媒体查询中自定义移动端布局

```css
@media screen and (max-width: 768px) {
    .hero-collage {
        grid-template-columns: repeat(4, 1fr);  /* 移动端减少列数 */
        grid-template-rows: repeat(6, 1fr);     /* 增加行数 */
    }
}
```

## 故障排除

### 图片不显示
1. 检查图片路径是否正确
2. 检查图片文件是否存在
3. 检查浏览器控制台是否有错误
4. 验证图片格式是否支持

### 图片加载缓慢
1. 压缩图片大小
2. 减少图片数量
3. 使用CDN
4. 启用浏览器缓存

### 布局错乱
1. 检查CSS网格设置
2. 确保图片容器大小一致
3. 验证响应式断点

## 示例代码

### 最小化示例

如果你只想快速实现，最简单的方法：

```javascript
// 在 script.js 的 initHeroCollage() 函数中
const imagePaths = Array.from({length: 24}, (_, i) => 
    `https://picsum.photos/400/300?random=${i}`
);
```

这将使用随机占位图片快速测试效果。

## 许可和致谢

- 照片拼贴功能基于CSS Grid和原生JavaScript实现
- 无需额外依赖库
- 可自由修改和使用

## 需要帮助？

如果遇到问题：
1. 查看浏览器控制台错误信息
2. 确认所有文件路径正确
3. 验证JavaScript没有语法错误
4. 检查图片是否能正常访问

---

**提示**: 开始时建议先使用占位图片测试功能，确认效果满意后再替换为真实图片。
