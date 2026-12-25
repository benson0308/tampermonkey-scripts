// ==UserScript==
// @name         知乎排版(zhihu)
// @namespace    https://github.com/benson0308/tampermonkey-scripts
// @version      1.0.0
// @author       Benson
// @description  修改知乎排版样式并自适应浏览器宽度
// @icon         https://github.com/benson0308/tampermonkey-scripts/blob/main/icon.png?raw=true
// @homepageURL  https://github.com/benson0308/tampermonkey-scripts
// @supportURL   https://github.com/benson0308/tampermonkey-scripts/issues
// @downloadURL  https://raw.githubusercontent.com/benson0308/tampermonkey-scripts/main/zhihu-typography.user.js
// @updateURL    https://raw.githubusercontent.com/benson0308/tampermonkey-scripts/main/zhihu-typography.user.js
// @license      MIT
// @match        https://www.zhihu.com/*
// @match        https://zhuanlan.zhihu.com/p/*
// @grant        none
// @run-at       document-start
// ==/UserScript==
// 感谢https://github.com/chthub/changeZhiHuCSS，本文在此基础上做的优化

(function () {
    'use strict';

    const STYLE_ID = 'zhihu-layout-fix-style';
    const PAGE_WIDTH = '80%';

    const CSS = `
        /* ========== 通用：解除知乎固定宽度限制 ========== */
        html[data-zh-page] {
            --zh-page-width: 80%;
            --zh-image-width: 40%;
            --zh-image-max-height: 70vh;

            /* 主文字号：在这里调 */
            --zh-font-size: 20px;
            --zh-font-size-question: 24px;
            --zh-font-size-article: 24px;
            --zh-font-size-search: 22px;
            --zh-title-size: 22px;
            --zh-search-rich-text-size: 20px;
        }

        html[data-zh-page],
        html[data-zh-page] body,
        html[data-zh-page] #root {
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            box-sizing: border-box !important;
        }

        html[data-zh-page] .App-main,
        html[data-zh-page] .Topstory-container,
        html[data-zh-page] .Question-main,
        html[data-zh-page] .Search-container,
        html[data-zh-page] .Post-content,
        html[data-zh-page] .Post-Main,
        html[data-zh-page] .Post-NormalSub,
        html[data-zh-page] .Post-RichTextContainer,
        html[data-zh-page] .Topstory-mainColumn,
        html[data-zh-page] .Question-mainColumn,
        html[data-zh-page] .SearchMain,
        html[data-zh-page] .Recommendations-Main,
        html[data-zh-page] .Comments-container,
        html[data-zh-page] .CommentsV2 {
            max-width: none !important;
            box-sizing: border-box !important;
        }

        /* 页面主体宽度：80%，居中 */
        html[data-zh-page] .Topstory-container,
        html[data-zh-page] .Question-main,
        html[data-zh-page] .Search-container,
        html[data-zh-page] .Post-content {
            width: var(--zh-page-width, 80%) !important;
            max-width: none !important;
            margin-left: auto !important;
            margin-right: auto !important;
            justify-content: flex-start !important;
            padding-left: 0 !important;
            padding-right: 0 !important;
            box-sizing: border-box !important;
        }

        html[data-zh-page] .App-main {
            width: 100% !important;
            max-width: none !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            box-sizing: border-box !important;
        }

        html[data-zh-page] .Topstory-mainColumn,
        html[data-zh-page] .Question-mainColumn,
        html[data-zh-page] .SearchMain,
        html[data-zh-page] .Post-Main,
        html[data-zh-page] .Post-RichTextContainer,
        html[data-zh-page] .Post-NormalSub,
        html[data-zh-page] .Recommendations-Main,
        html[data-zh-page] .Comments-container {
            width: 100% !important;
            max-width: none !important;
            flex: 1 1 auto !important;
            min-width: 0 !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            box-sizing: border-box !important;
        }

        /* 正文图片：最大 40% 宽、最大 70vh 高，按原比例缩放并居中 */
        html[data-zh-page] .RichText img,
        html[data-zh-page] .Post-RichTextContainer img,
        html[data-zh-page] .ContentItem-content img,
        html[data-zh-page] .origin_image,
        html[data-zh-page] .TitleImage {
            max-width: var(--zh-image-width, 40%) !important;
            max-height: var(--zh-image-max-height, 70vh) !important;
            width: auto !important;
            height: auto !important;
            object-fit: contain !important;
            display: block !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }

        html[data-zh-page] .RichText-video {
            max-width: 100% !important;
            height: auto !important;
        }

        html[data-zh-page] .highlight pre {
            font-size: medium !important;
            background-color: #cbde8c !important;
        }

        /* ========== 隐藏侧栏、悬浮按钮 ========== */
        html[data-zh-page] .CornerButtons,
        html[data-zh-page] [class*="sideColumn"],
        html[data-zh-page] [class*="SideColumn"],
        html[data-zh-page] [class*="SideBar"],
        html[data-zh-page] [class*="sidebar"],
        html[data-zh-page="home"] .GlobalSideBar,
        html[data-zh-page="home"] .css-1qyytj7,
        html[data-zh-page="question"] .AppHeader,
        html[data-zh-page="article"] .ColumnPageHeader-Wrapper,
        html[data-zh-page="search"] .SearchSideBar {
            display: none !important;
        }

        /* ========== 首页 / 关注 / 热榜 ========== */
        html[data-zh-page="home"] .Topstory-container {
            background-color: #d8e2c8 !important;
        }

        html[data-zh-page="home"] .Topstory-mainColumn {
            width: 100% !important;
            font-family: "Times New Roman", "楷体", KaiTi, serif !important;
            font-size: var(--zh-font-size, 20px) !important;
        }

        html[data-zh-page="home"] .RichContent-actions {
            height: 12px !important;
        }

        html[data-zh-page="home"] .Topstory-noMarginCard,
        html[data-zh-page="home"] .TopstoryItem-isRecommend,
        html[data-zh-page="home"] .ContentItem-actions,
        html[data-zh-page="home"] .AppHeader,
        html[data-zh-page="home"] #root,
        html[data-zh-page="home"] .TopstoryItem,
        html[data-zh-page="home"] .HotItem,
        html[data-zh-page="home"] .HotListNav-wrapper,
        html[data-zh-page="home"] .CommentsV2,
        html[data-zh-page="home"] .Topbar,
        html[data-zh-page="home"] .CommentsV2-footer {
            background-color: #d8e2c8 !important;
        }

        html[data-zh-page="home"] .VoteButton {
            color: #999 !important;
            background: #d8e2c8 !important;
            height: 12px !important;
        }

        html[data-zh-page="home"] .ContentItem-title {
            font-size: var(--zh-title-size, 22px) !important;
        }

        html[data-zh-page="home"] .HotListNav-item {
            background-color: #bad889 !important;
        }

        /* ========== 专栏文章 ========== */
        html[data-zh-page="article"] .Post-content {
            background-color: #d8e2c8 !important;
        }

        html[data-zh-page="article"] .Post-Main {
            width: 100% !important;
            max-width: none !important;
            flex: 1 1 auto !important;
            min-width: 0 !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            box-sizing: border-box !important;
        }

        html[data-zh-page="article"] .Post-RichTextContainer {
            width: 100% !important;
            font-size: var(--zh-font-size-article, 26px) !important;
            font-family: "Times New Roman", "楷体", KaiTi, serif !important;
            background-color: #d8e2c8 !important;
        }

        html[data-zh-page="article"] .Post-NormalSub > div.Recommendations-Main,
        html[data-zh-page="article"] .Post-NormalSub > div.Comments-container {
            width: 100% !important;
            background-color: #d8e2c8 !important;
        }

        html[data-zh-page="article"] .CommentsV2-withPagination {
            background-color: #d8e2c8 !important;
        }

        html[data-zh-page="article"] .RichContent-actions {
            bottom: auto !important;
            background-color: #d8e2c8 !important;
        }

        html[data-zh-page="article"] .VoteButton,
        html[data-zh-page="article"] .ContentItem-actions,
        html[data-zh-page="article"] .Topbar,
        html[data-zh-page="article"] .CommentsV2-footer,
        html[data-zh-page="article"] .App-main {
            background-color: #d8e2c8 !important;
        }

        /* ========== 问题 / 回答页 ========== */
        html[data-zh-page="question"] .Question-main {
            width: var(--zh-page-width, 80%) !important;
            max-width: none !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }

        html[data-zh-page="question"] .Question-mainColumn {
            width: 100% !important;
            font-size: var(--zh-font-size-question, 26px) !important;
            font-family: "Times New Roman", "楷体", KaiTi, serif !important;
        }

        html[data-zh-page="question"] .RichContent-actions {
            bottom: auto !important;
        }

        html[data-zh-page="question"] .VoteButton {
            color: #999 !important;
            background: none !important;
        }

        html[data-zh-page="question"] .QuestionHeader,
        html[data-zh-page="question"] .QuestionHeader-footer,
        html[data-zh-page="question"] #root,
        html[data-zh-page="question"] .List,
        html[data-zh-page="question"] .ContentItem-actions,
        html[data-zh-page="question"] .CommentsV2,
        html[data-zh-page="question"] .Topbar,
        html[data-zh-page="question"] .CommentsV2-footer {
            background-color: #d8e2c8 !important;
        }

        /* ========== 搜索页 ========== */
        html[data-zh-page="search"] .Search-container {
            width: var(--zh-page-width, 80%) !important;
            max-width: none !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }

        html[data-zh-page="search"] .SearchMain {
            width: 100% !important;
            font-family: "Times New Roman", "楷体", KaiTi, serif !important;
            font-size: var(--zh-font-size-search, 22px) !important;
        }

        html[data-zh-page="search"] .RichContent-actions {
            height: 12px !important;
        }

        html[data-zh-page="search"] .Topstory-noMarginCard,
        html[data-zh-page="search"] .TopstoryItem-isRecommend,
        html[data-zh-page="search"] .ContentItem-actions,
        html[data-zh-page="search"] .AppHeader,
        html[data-zh-page="search"] #root,
        html[data-zh-page="search"] .TopstoryItem,
        html[data-zh-page="search"] .SearchTabs,
        html[data-zh-page="search"] .HotItem,
        html[data-zh-page="search"] .HotListNav-wrapper,
        html[data-zh-page="search"] .CommentsV2,
        html[data-zh-page="search"] .Topbar,
        html[data-zh-page="search"] .CommentsV2-footer,
        html[data-zh-page="search"] .SearchResult-Card {
            background-color: #d8e2c8 !important;
        }

        html[data-zh-page="search"] .VoteButton {
            color: #999 !important;
            background: #d8e2c8 !important;
            height: 12px !important;
        }

        html[data-zh-page="search"] .ContentItem-title {
            font-size: var(--zh-title-size, 22px) !important;
        }

        html[data-zh-page="search"] .RichText {
            font-size: var(--zh-search-rich-text-size, 20px) !important;
        }

        html[data-zh-page="search"] .HotListNav-item {
            background-color: #bad889 !important;
        }
    `;

    function detectPage() {
        const host = location.hostname;
        const path = location.pathname;

        if (host === 'www.zhihu.com') {
            if (path === '/' || path === '/follow' || path === '/hot') {
                return 'home';
            }
            if (/^\/question\/\d+/.test(path)) {
                return 'question';
            }
            if (path === '/search' || path.startsWith('/search/')) {
                return 'search';
            }
            if (path === '/column' || path.startsWith('/column/')) {
                return 'column';
            }
            // /ring-feeds 圈子页已取消适配，不再返回 ring
        }

        if (host === 'zhuanlan.zhihu.com' && /^\/p\/\d+/.test(path)) {
            return 'article';
        }

        return 'other';
    }

    function injectCSS() {
        if (document.getElementById(STYLE_ID)) {
            return;
        }
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS;
        (document.head || document.documentElement).appendChild(style);
    }

    // 专栏列表页的通用主栏查找
    function findGenericRoot() {
        const knownSelectors = [
            '.ColumnPage-mainColumn',
            '.ColumnPage-main',
            '.ColumnPageMain',
            '.ColumnHome-main',
            '.ColumnHomeMain',
            '.Feed-mainColumn',
            '.FeedMain',
            '.Topstory-mainColumn',
            '.Question-mainColumn',
            '.Post-Main',
            '.Post-RichTextContainer',
            'main',
            '[role="main"]'
        ];

        for (let i = 0; i < knownSelectors.length; i++) {
            const el = document.querySelector(knownSelectors[i]);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.width > 300 && rect.height > 100) {
                    return el;
                }
            }
        }

        const appMain =
            document.querySelector('.App-main') ||
            document.querySelector('#root') ||
            document.body;

        if (!appMain) {
            return null;
        }

        let current = appMain;

        for (let depth = 0; depth < 8; depth++) {
            const currentClass = (current.className || '').toString();

            if (depth > 0 &&
                /mainColumn|MainColumn|main-column|ColumnPage|FeedMain|Feed-main/i.test(currentClass)) {
                return current;
            }

            const children = Array.from(current.children).filter(function (el) {
                const rect = el.getBoundingClientRect();
                const style = getComputedStyle(el);
                return rect.width > 300 &&
                       rect.height > 100 &&
                       style.display !== 'none' &&
                       style.visibility !== 'hidden';
            });

            if (children.length === 0) {
                return current;
            }

            const totalText = (current.innerText || '').trim().length || 1;
            let topEl = null;
            let topLen = 0;

            children.forEach(function (el) {
                const len = (el.innerText || '').trim().length;
                if (len > topLen) {
                    topLen = len;
                    topEl = el;
                }
            });

            if (topEl && topLen > 100 && topLen / totalText > 0.8) {
                current = topEl;
                continue;
            }

            return current;
        }

        return current;
    }

    function getPageRoot(page) {
        if (page === 'home') {
            return document.querySelector('.Topstory-container') ||
                   document.querySelector('.Topstory-mainColumn');
        }

        if (page === 'question') {
            return document.querySelector('.Question-main') ||
                   document.querySelector('.Question-mainColumn');
        }

        if (page === 'article') {
            return document.querySelector('.Post-content') ||
                   document.querySelector('.Post-Main') ||
                   document.querySelector('.Post-RichTextContainer');
        }

        if (page === 'search') {
            return document.querySelector('.Search-container') ||
                   document.querySelector('.SearchMain');
        }

        if (page === 'column') {
            return findGenericRoot();
        }

        return null;
    }

    // 把页面主体的所有祖先容器解除固定宽度，全部设为 100%
    function expandAncestors(root) {
        let el = root.parentElement;

        while (el && el !== document.body) {
            const computed = getComputedStyle(el);

            el.style.setProperty('width', '100%', 'important');
            el.style.setProperty('max-width', 'none', 'important');
            el.style.setProperty('min-width', '0', 'important');
            el.style.setProperty('margin-left', '0', 'important');
            el.style.setProperty('margin-right', '0', 'important');
            el.style.setProperty('box-sizing', 'border-box', 'important');

            if (computed.display.includes('flex') &&
                computed.flexDirection.includes('row')) {
                el.style.setProperty('justify-content', 'flex-start', 'important');
                el.style.setProperty('align-items', 'stretch', 'important');
            }

            el = el.parentElement;
        }
    }

    // 专栏文章页：从正文节点向下到页面主体之间，逐层解除内层固定宽度
    function expandArticleInner(root) {
        if (detectPage() !== 'article') {
            return;
        }

        const content =
            document.querySelector('.Post-RichTextContainer') ||
            document.querySelector('.Post-RichText') ||
            document.querySelector('article .RichText');

        if (!content) {
            return;
        }

        let el = content;

        while (el && el !== root && el !== document.body) {
            const computed = getComputedStyle(el);

            el.style.setProperty('width', '100%', 'important');
            el.style.setProperty('max-width', 'none', 'important');
            el.style.setProperty('min-width', '0', 'important');
            el.style.setProperty('margin-left', '0', 'important');
            el.style.setProperty('margin-right', '0', 'important');
            el.style.setProperty('box-sizing', 'border-box', 'important');
            el.style.setProperty('flex', '1 1 auto', 'important');

            if (computed.display.includes('flex') &&
                computed.flexDirection.includes('row')) {
                el.style.setProperty('justify-content', 'flex-start', 'important');
                el.style.setProperty('align-items', 'stretch', 'important');
            }

            el = el.parentElement;
        }
    }

    function hideSideSiblings(node, hideLeftNarrow) {
        const parent = node.parentElement;
        if (!parent) {
            return;
        }

        const nodeRect = node.getBoundingClientRect();
        if (nodeRect.width === 0) {
            return;
        }

        Array.from(parent.children).forEach(function (sibling) {
            if (sibling === node ||
                sibling.contains(node) ||
                node.contains(sibling)) {
                return;
            }

            const style = getComputedStyle(sibling);
            if (style.display === 'none' || style.visibility === 'hidden') {
                return;
            }

            const rect = sibling.getBoundingClientRect();

            if (rect.width === 0 || rect.height === 0) {
                return;
            }

            const isRightSide = rect.left >= nodeRect.right - 20;
            const isLeftSide =
                hideLeftNarrow &&
                rect.right <= nodeRect.left + 20 &&
                rect.width < 500;

            if (isRightSide || isLeftSide) {
                sibling.style.setProperty('display', 'none', 'important');
            }
        });
    }

    function hideSideColumns(root) {
        const page = detectPage();

        if (page !== 'home' && page !== 'column') {
            return;
        }

        let start = root;

        if (page === 'home') {
            start = document.querySelector('.Topstory-mainColumn') || root;
        }

        if (!start) {
            return;
        }

        const hideLeftNarrow = page === 'column';
        let node = start;
        let depth = 0;

        while (node && node !== document.body && depth < 15) {
            hideSideSiblings(node, hideLeftNarrow);
            node = node.parentElement;
            depth += 1;
        }
    }

    function applyPageWidth() {
        const page = detectPage();

        if (page === 'other') {
            return;
        }

        const root = getPageRoot(page);
        if (!root) {
            return;
        }

        // 文章页先处理正文到页面主体之间的内层容器
        if (page === 'article') {
            expandArticleInner(root);
        }

        expandAncestors(root);

        const parent = root.parentElement;
        let isRowFlex = false;

        if (parent) {
            const parentComputed = getComputedStyle(parent);
            isRowFlex =
                parentComputed.display.includes('flex') &&
                parentComputed.flexDirection.includes('row');
        }

        root.style.setProperty('width', PAGE_WIDTH, 'important');
        root.style.setProperty('max-width', 'none', 'important');
        root.style.setProperty('min-width', '0', 'important');
        root.style.setProperty('margin-left', 'auto', 'important');
        root.style.setProperty('margin-right', 'auto', 'important');
        root.style.setProperty('box-sizing', 'border-box', 'important');

        if (isRowFlex) {
            root.style.setProperty('flex', '0 1 ' + PAGE_WIDTH, 'important');
        }

        hideSideColumns(root);
    }

    function applyPage() {
        const page = detectPage();

        if (page === 'other') {
            document.documentElement.removeAttribute('data-zh-page');
        } else {
            document.documentElement.setAttribute('data-zh-page', page);
        }

        applyPageWidth();
    }

    function onScroll() {
        const page = document.documentElement.getAttribute('data-zh-page');

        if (page === 'home') {
            const header = document.querySelector('header');
            if (header) {
                header.classList.add('Sticky', 'AppHeader');
            }

            const sticky = document.querySelector('.Sticky--holder');
            if (sticky) {
                sticky.style.position = 'absolute';
                sticky.style.height = '0';
            }
        } else if (page === 'article') {
            const side = document.querySelector('.Post-SideActions');
            if (side) {
                side.style.visibility = 'hidden';
            }
        }
    }

    injectCSS();
    applyPage();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', applyPage);
    window.addEventListener('load', function () {
        injectCSS();
        applyPage();
    });

    ['pushState', 'replaceState'].forEach(function (name) {
        const original = history[name];
        history[name] = function () {
            const result = original.apply(this, arguments);
            setTimeout(applyPage, 0);
            return result;
        };
    });

    let timer = null;
    function startObserver() {
        if (!document.documentElement) {
            return;
        }

        const observer = new MutationObserver(function () {
            if (timer) {
                return;
            }
            timer = setTimeout(function () {
                timer = null;

                if (!document.getElementById(STYLE_ID)) {
                    injectCSS();
                }

                const page = detectPage();
                const current = document.documentElement.getAttribute('data-zh-page') || 'other';

                if (page !== current) {
                    applyPage();
                } else {
                    applyPageWidth();
                }
            }, 120);
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

    if (document.documentElement) {
        startObserver();
    } else {
        document.addEventListener('DOMContentLoaded', startObserver);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            injectCSS();
            applyPage();
        });
    } else {
        injectCSS();
        applyPage();
    }
})();
