// DOM Elements
const profileUpload = document.getElementById('profile-upload');
const avatarPreviewImg = document.getElementById('avatar-preview-img');
const inputName = document.getElementById('input-name');
const inputIntro = document.getElementById('input-intro');

const btn1Text = document.getElementById('btn1-text');
const btn1Url = document.getElementById('btn1-url');
const btn2Text = document.getElementById('btn2-text');
const btn2Url = document.getElementById('btn2-url');
const btn3Text = document.getElementById('btn3-text');
const btn3Url = document.getElementById('btn3-url');
const btn4Text = document.getElementById('btn4-text');
const btn4Url = document.getElementById('btn4-url');

const themeOptions = document.querySelectorAll('.theme-option');
const previewFrame = document.getElementById('preview-frame');
const exportBtn = document.getElementById('export-html-btn');
const viewNewTabBtn = document.getElementById('view-new-tab-btn');
const printCardBtn = document.getElementById('print-card-btn');

// Mobile Responsive Tab Elements
const tabEditBtn = document.getElementById('tab-edit-btn');
const tabPreviewBtn = document.getElementById('tab-preview-btn');
const formPanel = document.getElementById('form-panel-element');
const previewPanel = document.getElementById('preview-panel-element');

// Global State
let currentTheme = 'charcoal';
let profileImageBase64 = ''; // Base64 encoding image string

// Default profile image detection
const defaultProfilePath = 'images/profile.png';

// 1. Mobile Tabs Controller
tabEditBtn.addEventListener('click', () => {
    tabEditBtn.classList.add('active');
    tabPreviewBtn.classList.remove('active');
    formPanel.classList.remove('hidden');
    previewPanel.classList.add('hidden');
});

tabPreviewBtn.addEventListener('click', () => {
    tabPreviewBtn.classList.add('active');
    tabEditBtn.classList.remove('active');
    previewPanel.classList.remove('hidden');
    formPanel.classList.add('hidden');
    updatePreview();
});

// 2. Profile Image Handler
profileUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            profileImageBase64 = event.target.result;
            avatarPreviewImg.src = profileImageBase64;
            updatePreview();
        };
        reader.readAsDataURL(file);
    }
});

// 3. Theme Selector
themeOptions.forEach(option => {
    option.addEventListener('click', () => {
        themeOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        currentTheme = option.dataset.theme;
        updatePreview();
    });
});

// 4. Live Sync Input Listeners
const syncInputs = [
    inputName, inputIntro,
    btn1Text, btn1Url,
    btn2Text, btn2Url,
    btn3Text, btn3Url,
    btn4Text, btn4Url
];

syncInputs.forEach(input => {
    input.addEventListener('input', updatePreview);
});

// 5. Template Engine (Outputs pure HTML/CSS code string)
function generateHTML() {
    const name = escapeHtml(inputName.value);
    const intro = escapeHtml(inputIntro.value).replace(/\n/g, '<br>');
    const imgSrc = profileImageBase64 || defaultProfilePath;

    const b1Text = escapeHtml(btn1Text.value);
    const b1Url = escapeHtml(btn1Url.value);
    const b2Text = escapeHtml(btn2Text.value);
    const b2Url = escapeHtml(btn2Url.value);
    const b3Text = escapeHtml(btn3Text.value);
    const b3Url = escapeHtml(btn3Url.value);
    const b4Text = escapeHtml(btn4Text.value);
    const b4Url = escapeHtml(btn4Url.value);

    // Theme CSS Preset mapping
    let themeCSS = '';
    if (currentTheme === 'charcoal') {
        themeCSS = `
            :root {
                --bg-color: #f4f4f7;
                --card-bg: #ffffff;
                --text-primary: #1a1a1a;
                --text-secondary: #767676;
                --btn-main-bg: #111111;
                --btn-main-text: #ffffff;
                --btn-sub-bg: #f5f5f7;
                --btn-sub-text: #1a1a1a;
            }
        `;
    } else if (currentTheme === 'dark') {
        themeCSS = `
            :root {
                --bg-color: #0d0d0d;
                --card-bg: #181818;
                --text-primary: #f3f4f6;
                --text-secondary: #9ca3af;
                --btn-main-bg: #f3f4f6;
                --btn-main-text: #111111;
                --btn-sub-bg: #2d2d2d;
                --btn-sub-text: #f3f4f6;
            }
        `;
    } else if (currentTheme === 'classic') {
        themeCSS = `
            :root {
                --bg-color: #ffffff;
                --card-bg: #ffffff;
                --text-primary: #000000;
                --text-secondary: #666666;
                --btn-main-bg: #000000;
                --btn-main-text: #ffffff;
                --btn-sub-bg: transparent;
                --btn-sub-text: #000000;
                --btn-sub-border: 1.5px solid #000000;
            }
        `;
    }

    return `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name} | 모바일 링크 명함</title>
    
    <!-- Pretendard 웹폰트 연동 -->
    <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" />
    
    <style>
        /* CSS Reset & Variable */
        ${themeCSS}

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif;
            background-color: var(--bg-color);
            color: var(--text-primary);
            width: 100%;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
            transition: background-color 0.3s ease;
        }

        /* PC View Card Container */
        .card-container {
            width: 100%;
            max-width: 450px;
            height: 100%;
            max-height: 800px;
            background-color: var(--card-bg);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
            border-radius: 32px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
            padding: 48px 24px;
            position: relative;
            transition: all 0.3s ease;
        }

        /* Profile Section */
        .profile-section {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            width: 100%;
            margin-top: 10px;
        }

        .profile-img-wrapper {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            overflow: hidden;
            border: 3px solid #ffffff;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.04);
            margin-bottom: 20px;
            background-color: #eaeaea;
        }

        .profile-img-wrapper img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .profile-name {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--text-primary);
            letter-spacing: -0.5px;
            margin-bottom: 8px;
        }

        .profile-intro {
            font-size: 0.95rem;
            color: var(--text-secondary);
            font-weight: 400;
            line-height: 1.45;
            max-width: 85%;
        }

        /* Links Section */
        .links-section {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 100%;
            gap: 12px;
            margin: auto 0;
        }

        .link-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 90%;
            height: 58px;
            border-radius: 16px;
            font-size: 1rem;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: pointer;
            box-sizing: border-box;
            border: var(--btn-sub-border, none);
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.01);
        }

        /* Main Link Highlight */
        .link-btn.main-link {
            background-color: var(--btn-main-bg);
            color: var(--btn-main-text);
        }

        /* Sub Links */
        .link-btn.sub-link {
            background-color: var(--btn-sub-bg);
            color: var(--btn-sub-text);
        }

        /* Hover & Active Effects */
        .link-btn:hover {
            opacity: 0.85;
            transform: translateY(-2px);
        }

        .link-btn.main-link:hover {
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        .link-btn.sub-link:hover {
            background-color: #eaeaea;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.03);
        }

        /* Adjust hover bg color specifically for classic theme outline buttons */
        body[style*="--btn-sub-bg: transparent"] .link-btn.sub-link:hover {
            background-color: rgba(0, 0, 0, 0.03) !important;
        }

        .link-btn:active {
            transform: translateY(0);
            opacity: 0.95;
        }

        /* Footer Section */
        .footer-section {
            font-size: 0.8rem;
            color: var(--text-secondary);
            letter-spacing: 0.5px;
            opacity: 0.7;
            margin-bottom: 5px;
        }

        /* Mobile View Optimization (under 450px) */
        @media (max-width: 450px) {
            body {
                background-color: var(--card-bg);
            }
            .card-container {
                max-height: 100vh;
                border-radius: 0;
                box-shadow: none;
                padding: 40px 20px 24px 20px;
            }
            .profile-img-wrapper {
                width: 95px;
                height: 95px;
            }
            .link-btn {
                width: 92%;
                height: 56px;
            }
        }

        /* Short Screen Height Optimization */
        @media (max-height: 680px) {
            .card-container {
                padding: 24px 20px 16px 20px;
            }
            .profile-img-wrapper {
                width: 80px;
                height: 80px;
                margin-bottom: 12px;
            }
            .profile-name {
                font-size: 1.3rem;
                margin-bottom: 4px;
            }
            .links-section {
                gap: 8px;
            }
            .link-btn {
                height: 48px;
                border-radius: 12px;
                font-size: 0.95rem;
            }
        }

        /* Print Media Style (Optimized for PDF export and A4 printing) */
        @media print {
            body {
                background-color: #ffffff !important;
                background: #ffffff !important;
                height: auto;
                overflow: visible;
            }
            .card-container {
                box-shadow: none !important;
                border: 1px solid #eaeaea !important;
                max-height: none !important;
                margin: 0 auto;
                page-break-inside: avoid;
            }
            .link-btn {
                border: 1px solid #111111 !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
            .link-btn.main-link {
                background-color: #111111 !important;
                color: #ffffff !important;
            }
            .link-btn.sub-link {
                background-color: #f5f5f7 !important;
                color: #1a1a1a !important;
            }
        }
    </style>
</head>
<body style="${currentTheme === 'classic' ? '--btn-sub-bg: transparent' : ''}">

    <div class="card-container">
        
        <!-- 상단 프로필 섹션 -->
        <header class="profile-section">
            <div class="profile-img-wrapper">
                <img src="${imgSrc}" alt="프로필 이미지">
            </div>
            <h1 class="profile-name">${name}</h1>
            <p class="profile-intro">${intro}</p>
        </header>

        <!-- 중앙 링크 섹션 -->
        <nav class="links-section">
            <!-- 메인 강조 링크 -->
            <a href="${b1Url || '#'}" class="link-btn main-link" id="notion-resume" target="_blank">${b1Text || '노션 이력서'}</a>
            
            <!-- 서브 링크들 -->
            <a href="${b2Url || '#'}" class="link-btn sub-link" id="portfolio" target="_blank">${b2Text || '포트폴리오'}</a>
            <a href="${b3Url || '#'}" class="link-btn sub-link" id="kakaotalk" target="_blank">${b3Text || '오픈카카오톡 문의'}</a>
            <a href="${b4Url || '#'}" class="link-btn sub-link" id="blog" target="_blank">${b4Text || '개인 블로그'}</a>
        </nav>

        <!-- 하단 푸터 섹션 -->
        <footer class="footer-section">
            <p>© 2026 ${name}. All rights reserved.</p>
        </footer>

    </div>

</body>
</html>`;
}

// 6. Preview Renderer
function updatePreview() {
    const htmlContent = generateHTML();
    const doc = previewFrame.contentDocument || previewFrame.contentWindow.document;
    doc.open();
    doc.write(htmlContent);
    doc.close();
}

// Helper: Escape HTML strings to prevent breaking layouts
function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// 7. Download Trigger
exportBtn.addEventListener('click', () => {
    const htmlContent = generateHTML();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    const username = inputName.value.replace(/[^a-zA-Z0-9ㄱ-ㅎㅏ-ㅣ가-힣]/g, "_").trim() || "link_card";
    link.href = url;
    link.setAttribute('download', `${username}_link_card.html`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

// 8. Open Result in New Tab
viewNewTabBtn.addEventListener('click', () => {
    const htmlContent = generateHTML();
    const newWindow = window.open('', '_blank');
    if (newWindow) {
        newWindow.document.open();
        newWindow.document.write(htmlContent);
        newWindow.document.close();
    } else {
        alert('팝업 차단이 설정되어 있을 수 있습니다. 팝업 차단을 해제한 후 다시 시도해 주세요.');
    }
});

// 9. Print Card (Triggers print window directly from Preview Iframe)
printCardBtn.addEventListener('click', () => {
    try {
        previewFrame.contentWindow.focus();
        previewFrame.contentWindow.print();
    } catch (e) {
        const htmlContent = generateHTML();
        const newWindow = window.open('', '_blank');
        if (newWindow) {
            newWindow.document.open();
            newWindow.document.write(htmlContent);
            newWindow.document.close();
            newWindow.onload = function() {
                newWindow.print();
            };
        }
    }
});

// Initialize preview panel
window.addEventListener('load', () => {
    if (window.innerWidth > 768) {
        previewPanel.classList.remove('hidden');
    }
    updatePreview();
});

// Watch window resizing
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        formPanel.classList.remove('hidden');
        previewPanel.classList.remove('hidden');
    } else {
        if (tabEditBtn.classList.contains('active')) {
            previewPanel.classList.add('hidden');
        } else {
            formPanel.classList.add('hidden');
        }
    }
});
