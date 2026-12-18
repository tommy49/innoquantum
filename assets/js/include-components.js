// assets/js/include-components.js

/**
 * include-components.js
 * 공통 includeHTML 함수 및 페이지별 body 파일 포함 로직
 */

function includeHTML(file, containerId) {
    return fetch(file)
        .then(response => response.text())
        .then(html => {
            document.getElementById(containerId).innerHTML = html;
        })
        .catch(error => {
            console.error(`Error loading ${file}:`, error);
        });
}

function getBodyFile() {
    const cls = document.body.className;

   // console.log(cls);

    if (cls.includes('left-sidebar')) return 'left-sidebar-body.html';
    if (cls.includes('right-sidebar')) return 'right-sidebar-body.html';
    if (cls.includes('no-sidebar')) return 'no-sidebar-body.html';
    if (cls.includes('prod-solution')) return 'prod-solution-body.html';
    if (cls.includes('prod-perfect')) return 'prod-perfect-body.html';
    if (cls.includes('prod-air')) return 'prod-air-body.html';
    if (cls.includes('prod-touch')) return 'prod-touch-body.html';
    if (cls.includes('prod-personal')) return 'prod-personal-body.html';
    if (cls.includes('company-vision')) return 'company-vision-body.html';
    if (cls.includes('business')) return 'business-body.html';
    if (cls.includes('company-greeting')) return 'company-greeting-body.html';
    if (cls.includes('company-intro')) return 'company-intro-body.html';
    return 'body.html';
}

document.addEventListener('DOMContentLoaded', async function() {
    try {
        await includeHTML('include/top-header.html', 'top-header-container');
        await includeHTML('include/header.html', 'header-container');
        await includeHTML(getBodyFile(), 'body-container');
        await includeHTML('include/footer.html', 'footer-container');
        // 네비게이션 하이라이트
        const path = window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1);
        document.querySelectorAll('#nav li').forEach(li => {
            li.classList.remove('current');
            const a = li.querySelector('a');
            if (a) {
                const href = a.getAttribute('href');
                if (href === path || path.indexOf(href) === 0) {
                 //   if(path!=="index.html") li.classList.add('current');
                }
            }
        });
        console.log('All components loaded and nav highlight applied.');

        // --- 여기에 슬라이더 초기화 코드 삽입 ---
        (function() {
            let slider = document.getElementById('banner-slider');
            if (!slider) return;
            let slides = slider.querySelectorAll('.banner-slide');
            let current = 0;

            slider.style.position = 'relative';
            slides.forEach(function(slide, idx) {
                slide.style.position = 'absolute';
                slide.style.whiteSpace ="nowrap";
                slide.style.top = '0';
                slide.style.left = '70px';
                slide.style.width = '100%';
                slide.style.opacity = (idx === 0 ? '1' : '0');
                slide.style.transition = 'opacity 0.6s ease-in-out';

            });
            // 5초마다 페이드 전환
            setInterval(function() {
                slides[current].style.opacity = '0';
                current = (current + 1) % slides.length;
                slides[current].style.opacity = '1';
            }, 2500);
        })();

  /*      if (window.jQuery && $.fn.dropotron) {

            $('#nav > ul').dropotron({
			mode: 'fade',
			noOpenerFade: true,
			speed: 300
		    });

        }*/
        // Load util.js and main.js only after all includes and initializations
        (function loadDeferredScripts() {
            console.log('Loading util.js and main.js...');
            function loadScript(src, callback) {
                var s = document.createElement('script');

                // 여기에 charset 속성을 지정합니다.
                s.charset = 'utf-8';

                s.src = src;
                s.onload = callback;
                document.body.appendChild(s);
            }
            loadScript('assets/js/util.js', function() {
                loadScript('assets/js/main.js');
            });
        })();

    } catch (err) {
        console.error('Include-components error:', err);
    }
});