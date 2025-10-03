document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');

    const observerOptions = {
        root: null, // 使用浏览器视口作为根
        rootMargin: '0px',
        threshold: 0.1 // 元素可见 10% 时触发
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 当元素进入视口时
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 触发后停止观察，动画只播放一次
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 观察每一个卡片
    featureCards.forEach(card => {
        observer.observe(card);
    });
});