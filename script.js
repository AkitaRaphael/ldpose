// 文档加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initImageModal();
    initSmoothScroll();
    initCopyToClipboard();
    initScrollToTop();
    initLazyLoading();
    initAnimations();
    initHeroCollage(); // 初始化hero区域照片拼贴
});

// 初始化Hero区域照片拼贴
function initHeroCollage() {
    const collageContainer = document.getElementById('heroCollage');
    if (!collageContainer) return;
    
    // 定义照片路径数组 - 使用实际存在的图片
    let imagePaths = [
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
    ];
    
    // 检查是否有配置文件覆盖
    if (typeof window.collageConfig !== 'undefined' && window.collageConfig.usePlaceholders) {
        const totalImages = window.collageConfig.grid.columns * window.collageConfig.grid.rows;
        imagePaths = Array.from({length: totalImages}, (_, i) => 
            `https://picsum.photos/400/300?random=${i + Math.random()}`
        );
    } else if (typeof window.collageConfig !== 'undefined' && window.collageConfig.images && window.collageConfig.images.length > 0) {
        // 使用配置文件中的图片路径
        imagePaths = window.collageConfig.images;
    }
    
    // 清空容器
    collageContainer.innerHTML = '';
    
    // 生成拼贴网格
    imagePaths.forEach((path, index) => {
        const item = document.createElement('div');
        item.className = 'hero-collage-item';
        
        const img = document.createElement('img');
        img.src = path;
        img.alt = `Dataset sample ${index + 1}`;
        img.loading = 'lazy'; // 懒加载优化性能
        
        // 图片加载错误处理
        img.onerror = function() {
            // 如果图片加载失败，使用渐变背景作为占位
            this.style.display = 'none';
            item.style.background = `linear-gradient(${45 + index * 15}deg, 
                rgba(102, 126, 234, 0.3) 0%, 
                rgba(118, 75, 162, 0.3) 100%)`;
        };
        
        item.appendChild(img);
        collageContainer.appendChild(item);
    });
    
    // 添加动画效果
    animateCollage();
}

// 为拼贴添加动画效果
function animateCollage() {
    const collageItems = document.querySelectorAll('.hero-collage-item');
    
    // 获取动画配置
    const animConfig = (typeof window.collageConfig !== 'undefined' && window.collageConfig.animation) 
        ? window.collageConfig.animation 
        : { enabled: true, staggerDelay: 30, fadeDuration: 500 };
    
    if (!animConfig.enabled) return;
    
    collageItems.forEach((item, index) => {
        // 页面加载时的渐入动画
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transition = `opacity ${animConfig.fadeDuration}ms ease`;
            setTimeout(() => {
                item.style.opacity = '1';
            }, 50);
        }, index * animConfig.staggerDelay);
    });
}

// 导航菜单功能
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 汉堡菜单点击事件
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // 导航链接点击关闭菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // 滚动时导航栏样式变化
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = '#ffffff';
            navbar.style.backdropFilter = 'none';
        }
    });

    // 高亮当前章节的导航链接
    highlightActiveSection();
}

// 高亮当前活动章节
function highlightActiveSection() {
    const sections = document.querySelectorAll('.section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// 图片模态框功能
function initImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.querySelector('.modal-caption');
    
    // 为所有可点击图片添加事件监听器
    const clickableImages = document.querySelectorAll('img[onclick*="openModal"]');
    clickableImages.forEach(img => {
        img.addEventListener('click', function() {
            openModal(this);
        });
    });
}

// 打开图片模态框
function openModal(img) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.querySelector('.modal-caption');
    
    modal.style.display = 'block';
    modalImg.src = img.src;
    modalCaption.textContent = img.alt || '';
    
    // 防止背景滚动
    document.body.style.overflow = 'hidden';
    
    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // 点击背景关闭模态框
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// 关闭图片模态框
function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 平滑滚动
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // 考虑固定导航栏高度
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 复制到剪贴板功能
function initCopyToClipboard() {
    const copyButtons = document.querySelectorAll('.copy-btn');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            copyToClipboard(this);
        });
    });
}

// 复制文本到剪贴板
function copyToClipboard(button) {
    const citationBox = button.closest('.citation-box');
    const codeElement = citationBox.querySelector('code');
    const text = codeElement.textContent;
    
    navigator.clipboard.writeText(text).then(function() {
        // 显示复制成功反馈
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> Copied';
        button.style.backgroundColor = '#27ae60';
        
        setTimeout(function() {
            button.innerHTML = originalText;
            button.style.backgroundColor = '';
        }, 2000);
    }).catch(function(err) {
        console.error('Copy failed:', err);
        // 备用方案：选中文本
        selectText(codeElement);
    });
}

// 选中文本（备用复制方案）
function selectText(element) {
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
}

// 回到顶部按钮
function initScrollToTop() {
    // 创建回到顶部按钮
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(scrollToTopBtn);
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background-color: var(--secondary-color);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 18px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .scroll-to-top.visible {
            opacity: 1;
            visibility: visible;
        }
        
        .scroll-to-top:hover {
            background-color: #2980b9;
            transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
            .scroll-to-top {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
            }
        }
    `;
    document.head.appendChild(style);
    
    // 滚动事件监听
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    // 点击回到顶部
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 懒加载功能
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(function(img) {
            imageObserver.observe(img);
        });
    } else {
        // 备用方案：直接加载所有图片
        images.forEach(function(img) {
            img.src = img.dataset.src;
        });
    }
}

// 动画效果
function initAnimations() {
    // 滚动动画
    const animatedElements = document.querySelectorAll('.stat-card, .highlight-card, .method-card, .download-card, .step');
    
    if ('IntersectionObserver' in window) {
        const animationObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        animatedElements.forEach(function(element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            animationObserver.observe(element);
        });
    }
    
    // 数字计数动画
    animateCounters();
}

// 数字计数动画
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = counter.textContent;
        const numericTarget = parseInt(target.replace(/[^\d]/g, ''));
        
        if (numericTarget && numericTarget > 0) {
            counter.textContent = '0';
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        animateCounter(counter, numericTarget, target);
                        observer.unobserve(counter);
                    }
                });
            });
            
            observer.observe(counter);
        }
    });
}

// 单个计数器动画
function animateCounter(element, target, originalText) {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(function() {
        current += step;
        if (current >= target) {
            element.textContent = originalText;
            clearInterval(timer);
        } else {
            const suffix = originalText.replace(/[\d,]/g, '');
            element.textContent = Math.floor(current).toLocaleString() + suffix;
        }
    }, 16);
}

// 表格响应式处理
function initResponsiveTables() {
    const tables = document.querySelectorAll('.results-table');
    
    tables.forEach(table => {
        // 为小屏幕设备添加水平滚动提示
        if (window.innerWidth < 768) {
            const container = table.closest('.results-table-container');
            if (container) {
                container.style.position = 'relative';
                
                const hint = document.createElement('div');
                hint.textContent = '← Swipe left and right to see more →';
                hint.style.cssText = `
                    text-align: center;
                    color: #666;
                    font-size: 0.8rem;
                    margin-top: 10px;
                    font-style: italic;
                `;
                container.appendChild(hint);
            }
        }
    });
}

// 窗口大小改变时重新初始化响应式功能
window.addEventListener('resize', function() {
    initResponsiveTables();
});

// 代码高亮初始化
function initCodeHighlight() {
    // 如果Prism.js可用，手动高亮代码
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
}

// 图片加载错误处理
function initImageErrorHandling() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // 创建占位符
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: ${this.offsetWidth || 300}px;
                height: ${this.offsetHeight || 200}px;
                background-color: #f0f0f0;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #666;
                border: 2px dashed #ddd;
                border-radius: 8px;
                font-style: italic;
            `;
            placeholder.textContent = 'Image loading failed';
            
            this.parentNode.replaceChild(placeholder, this);
        });
    });
}

// 初始化所有功能
document.addEventListener('DOMContentLoaded', function() {
    initCodeHighlight();
    initImageErrorHandling();
    initResponsiveTables();
});

// 性能优化：防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 性能优化：节流函数
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 使用节流优化滚动事件
window.addEventListener('scroll', throttle(function() {
    // 滚动相关的性能敏感代码
}, 100));

// 页面可见性API - 优化性能
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面不可见时暂停动画等
        document.querySelectorAll('video, audio').forEach(media => {
            if (!media.paused) {
                media.pause();
                media.dataset.autoplay = 'true';
            }
        });
    } else {
        // 页面可见时恢复动画等
        document.querySelectorAll('video, audio').forEach(media => {
            if (media.dataset.autoplay === 'true') {
                media.play();
                delete media.dataset.autoplay;
            }
        });
    }
});

// 预加载关键资源
function preloadCriticalResources() {
    const criticalImages = [
        'images/method_architecture.png',
        'images/result_chart1.png',
        'images/result_chart2.png'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// 页面加载完成后预加载资源
window.addEventListener('load', function() {
    preloadCriticalResources();
});

// 错误处理
window.addEventListener('error', function(e) {
    console.error('Page error:', e.error);
    // 可以在这里添加错误报告逻辑
});

// 暴露全局函数供HTML调用
window.openModal = openModal;
window.closeModal = closeModal;
window.copyToClipboard = copyToClipboard;