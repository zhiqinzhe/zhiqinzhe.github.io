const menuButton = document.querySelector('.symbol');
const closeButton = document.querySelector('.close');
const masking = document.querySelector('.masking');
const navigationBar = document.querySelector('.navigationBar');

function debounce(task, delay) {
    let timer = 0;
    return function () {
        clearTimeout(timer);
        timer = setTimeout(task, delay);
    };
}

function setMaskingVisible(visible) {
    masking.style.display = visible ? 'block' : 'none';
    menuButton.setAttribute('aria-expanded', String(visible));
}

function changeNavigationBar() {
    const scrollTop = window.innerWidth <= 720
        ? (window.pageYOffset || document.documentElement.scrollTop || 0)
        : 0;
    navigationBar.classList.toggle('navigationBarWhite', scrollTop >= 512);
    navigationBar.classList.toggle('navigationBarTranslucent', scrollTop > 0 && scrollTop < 512);
}

const onScrollOrResize = debounce(changeNavigationBar, 12);

menuButton.addEventListener('click', function () {
    setMaskingVisible(true);
});

closeButton.addEventListener('click', function () {
    setMaskingVisible(false);
});

// 点击遮罩空白处关闭侧边菜单
masking.addEventListener('click', function (event) {
    if (event.target === masking) {
        setMaskingVisible(false);
    }
});

// Escape 键关闭侧边菜单
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && masking.style.display === 'block') {
        setMaskingVisible(false);
    }
});

// 图片按钮支持键盘操作（Enter / 空格）
[menuButton, closeButton].forEach(function (element) {
    element.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setMaskingVisible(element === menuButton);
        }
    });
});

window.addEventListener('scroll', onScrollOrResize, { passive: true });

window.addEventListener('resize', function () {
    if (window.innerWidth >= 720) {
        setMaskingVisible(false);
    }
    onScrollOrResize();
}, { passive: true });

document.addEventListener('DOMContentLoaded', function () {
    changeNavigationBar();

    document.querySelectorAll('img').forEach(function (image) {
        image.addEventListener('dragstart', function (event) {
            event.preventDefault();
        });
    });
});
