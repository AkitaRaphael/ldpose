/**
 * Hero Collage Configuration
 * 
 * 这个文件用于配置Hero区域的照片拼贴
 * 你可以在这里自定义图片路径、网格布局等
 */

// 配置选项
const collageConfig = {
    // 网格布局配置
    grid: {
        columns: 8,  // 列数
        rows: 3,     // 行数
        gap: 0       // 间距(px)
    },
    
    // 是否使用占位图片（用于测试，设为false使用真实图片）
    usePlaceholders: false,  // 改为 true 可以快速测试效果
    
    // 真实图片路径数组
    // 使用实际存在的图片路径
    images: [
        'images/Amputation_0148.jpg',
        'images/Amputation_0161.jpg',
        'images/Amputation_0165.jpg',
        'images/Amputation_0169.jpg',
        'images/Amputation_0170.jpg',
        'images/Amputation_0217.jpg',
        'images/Amputation_0230.jpg',
        'images/Amputee_0008.jpg',
        'images/Amputee_0015.jpg',
        'images/Amputee_0055.jpg',
        'images/ParaAthelet37.jpg',
        'images/ParaAthelet42.jpg',
        'images/ParaAthelet47.jpg',
        'images/ParaAthelet50.jpg',
        'images/para athlete_0012.jpg',
        'images/para athlete_0039.jpg',
        'images/para athlete_0107.jpg',
        'images/paralympic swimmer_0051.jpg',
        'images/paralympic swimmer_0060.jpg',
        'images/paralympic swimmer_0066.jpg',
        'images/paralympic swimmer_0067.jpg',
        'images/video_26_frame_005960.jpg',
        'images/video_26_frame_006850.jpg',
        'images/video_27_frame_008650.jpg'
    ],
    
    // 动画配置
    animation: {
        enabled: true,           // 是否启用动画
        staggerDelay: 30,        // 每个图片渐入延迟(ms)
        fadeDuration: 500        // 渐入持续时间(ms)
    },
    
    // 拼贴透明度
    opacity: 0.6,
    
    // 鼠标悬停时的缩放比例
    hoverScale: 1.3
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = collageConfig;
}

// 如果想在浏览器中直接使用，可以将配置附加到window对象
if (typeof window !== 'undefined') {
    window.collageConfig = collageConfig;
}
