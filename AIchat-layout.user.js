// ==UserScript==
// @name         豆包(doubao)&DeepSeek 聊天窗口适配浏览器宽度
// @namespace    https://github.com/benson0308/tampermonkey-scripts
// @version      1.3.1
// @description  让豆包和 DeepSeek 的聊天窗口、输入框自适应浏览器宽度，并提供浅色/暗色护眼豆绿配色。
// @icon         https://img.remit.ee/i/m104V2J8MlrQ
// @author       Benson
// @homepageURL  https://github.com/benson0308/tampermonkey-scripts
// @supportURL   https://github.com/benson0308/tampermonkey-scripts/issues
// @downloadURL  https://raw.githubusercontent.com/benson0308/tampermonkey-scripts/main/AIchat-layout.user.js
// @updateURL    https://raw.githubusercontent.com/benson0308/tampermonkey-scripts/main/AIchat-layout.user.js
// @match        https://www.doubao.com/*
// @match        https://chat.deepseek.com/*
// @grant        GM_addStyle
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    const host = location.hostname;
    const isDoubao = host === 'doubao.com' || host.endsWith('.doubao.com');
    const isDeepSeek = host === 'chat.deepseek.com' || host.endsWith('.deepseek.com');

    if (isDoubao) {
        initDoubao();
    } else if (isDeepSeek) {
        initDeepSeek();
    }

    /* ===================== 豆包 ===================== */
    function initDoubao() {
        GM_addStyle(`
            /* 配色变量 */
            :root {
                --doubao-dynamic-width: min(calc(100vw - 40px), 2000px) !important;

                --receive-bg-color: #E6F4EA !important;
                --receive-border-color: #B2F0C6 !important;
                --send-bg-color: #F0F8FF !important;
                --send-border-color: #D6E4FF !important;
                --send-text-color: #1F2328 !important;

                --code-bg-color: #D6EADD !important;
                --code-banner-bg-color: #C9E3D3 !important;
                --code-border-color: #A9D9BD !important;
                --inline-code-bg-color: #CDE6D6 !important;
                --table-head-bg-color: #C9E3D3 !important;
                --table-border-color: #A9D9BD !important;

                --g-send-msg-bubble-bg: var(--send-bg-color) !important;
                --g-msg-bubble-bg: var(--send-bg-color) !important;
                --g-send-msg-bubble-text: var(--send-text-color) !important;
                --g-msg-bubble-text: var(--send-text-color) !important;
                --g-send-msg-bubble-coco-bg: var(--send-bg-color) !important;
                --g-send-msg-bubble-coco-text: var(--send-text-color) !important;
                --g-send-msg-bubble-radius: 12px !important;

                --self-message-box-max-width: 100% !important;
            }

            :root[data-theme="dark"],
            :root[data-theme-mode="dark"],
            :root[theme-mode="dark"],
            :root[theme="dark"] {
                --receive-bg-color: #1D2520 !important;
                --receive-border-color: #2C3A33 !important;
                --send-bg-color: #1F242A !important;
                --send-border-color: #2D3640 !important;
                --send-text-color: #E8EAED !important;

                --code-bg-color: #131A16 !important;
                --code-banner-bg-color: #18211C !important;
                --code-border-color: #2A3831 !important;
                --inline-code-bg-color: #16201B !important;
                --table-head-bg-color: #18211C !important;
                --table-border-color: #2A3831 !important;
            }

            /* 聊天区宽度 */
            #chat-route-layout,
            #chat-route-layout[style],
            #chat-route-layout [style*="--content-max-width"],
            #chat-route-layout [style*="--chat-area-max-width"] {
                --content-max-width: var(--doubao-dynamic-width) !important;
                --chat-area-max-width: var(--doubao-dynamic-width) !important;
            }

            .container-SrVXPg {
                --center-content-max-width: var(--doubao-dynamic-width) !important;
            }

            /* 助手气泡 */
            [class*="receiveMessage-"] .md-box-root,
            [class*="receiveMessage-"] [data-testid="message_text_content"] {
                max-width: 95% !important;
                box-sizing: border-box !important;
                background-color: var(--receive-bg-color) !important;
                border: 1px solid var(--receive-border-color) !important;
                border-radius: 12px !important;
                padding: 12px 16px !important;
            }

            /* 代码块 / 行内代码 / 表格变量 */
            [class*="receiveMessage-"] .md-box-root,
            [class*="receiveMessage-"] .md-box-root *,
            [class*="receiveMessage-"] [class*="code-block-element-"],
            [class*="receiveMessage-"] [class*="code-block-element-"] * {
                --md-box-color-bg: var(--code-bg-color) !important;
                --md-box-color-surface-muted: var(--inline-code-bg-color) !important;
                --md-box-color-surface-subtle: var(--table-head-bg-color) !important;
                --md-box-color-border: var(--table-border-color) !important;

                --appearance-code-bg: var(--code-bg-color) !important;
                --code-area-bg-color: var(--code-bg-color) !important;
                --code-header-bg-color: var(--code-banner-bg-color) !important;
                --code-block-header-backdrop: var(--code-banner-bg-color) !important;
                --chat-md-codeblock-bg-color: var(--code-bg-color) !important;
                --chat-md-codeblock-header-bg-color: var(--code-banner-bg-color) !important;
                --code-mask-bg-color: var(--code-bg-color) !important;
            }

            /* 代码块 */
            [class*="receiveMessage-"] [class*="code-block-element-"],
            [class*="receiveMessage-"] [class*="code-block-element-"] [class*="code-area-"],
            [class*="receiveMessage-"] [class*="code-block-element-"] [class*="content-"],
            [class*="receiveMessage-"] .md-box-root pre {
                background-color: var(--code-bg-color) !important;
                border-color: var(--code-border-color) !important;
            }

            [class*="receiveMessage-"] [class*="code-block-element-"],
            [class*="receiveMessage-"] [class*="code-block-element-"] [class*="code-area-"] {
                border-radius: 12px !important;
            }

            /* 代码块标题栏 */
            [class*="receiveMessage-"] [class*="code-block-element-"] [class*="header-wrapper-"],
            [class*="receiveMessage-"] [class*="code-block-element-"] [class*="header-wrapper-"] > [class*="header-"],
            [class*="receiveMessage-"] [class*="code-block-element-"] [class*="code-area-"] > [class*="header-"],
            [class*="receiveMessage-"] .md-box-root div:has(+ pre) {
                background-color: var(--code-banner-bg-color) !important;
                border-color: var(--code-border-color) !important;
            }

            [class*="receiveMessage-"] [class*="code-block-element-"] [class*="content-"] pre,
            [class*="receiveMessage-"] [class*="code-block-element-"] [class*="content-"] pre code,
            [class*="receiveMessage-"] .md-box-root pre code {
                background-color: transparent !important;
            }

            [class*="receiveMessage-"] .md-box-root code:not(pre code) {
                background-color: var(--inline-code-bg-color) !important;
            }

            /* 表格 */
            [class*="receiveMessage-"] [class*="table-header-"] {
                background-color: var(--table-head-bg-color) !important;
                border-color: var(--table-border-color) !important;
            }

            [class*="receiveMessage-"] [class*="table-wrapper-"],
            [class*="receiveMessage-"] [class*="table-body-"] {
                background-color: transparent !important;
            }

            [class*="receiveMessage-"] .md-box-root table,
            [class*="receiveMessage-"] .md-box-root [class*="mdbox-table-root"],
            [class*="receiveMessage-"] .md-box-root table th,
            [class*="receiveMessage-"] .md-box-root table td,
            [class*="receiveMessage-"] .md-box-root table tr {
                border-color: var(--table-border-color) !important;
            }

            [class*="receiveMessage-"] .md-box-root table,
            [class*="receiveMessage-"] .md-box-root [class*="mdbox-table-root"],
            [class*="receiveMessage-"] .md-box-root table td {
                background-color: transparent !important;
            }

            [class*="receiveMessage-"] .md-box-root table th {
                background-color: var(--table-head-bg-color) !important;
            }

            /* 用户气泡：宽度随内容，靠右 */
            .dsx-send-wrapper {
                width: 100% !important;
                max-width: 100% !important;
                align-items: flex-end !important;
                justify-content: flex-end !important;
                margin-left: auto !important;
            }

            .dsx-send-bubble {
                box-sizing: border-box !important;
                width: fit-content !important;
                max-width: 95% !important;
                margin-left: auto !important;
                align-self: flex-end !important;
            }

            .dsx-send-bubble * {
                max-width: 100% !important;
            }

            /* 输入区 */
            .chat-input-container,
            .input-container,
            .ProseMirror,
            .editor-container {
                max-width: 100% !important;
                width: 100% !important;
            }
        `);

        function markSendBubbles() {
            document.querySelectorAll('[class*="sendMessage-"]').forEach((row) => {
                const rowWidth = row.getBoundingClientRect().width;
                if (!rowWidth) return;

                const maxWidth = Math.max(120, Math.floor((rowWidth - 32) * 0.95));

                row.querySelectorAll('[class*="self-message-box-max-width"]').forEach((el) => {
                    el.classList.add('dsx-send-wrapper');
                    el.style.setProperty('width', '100%', 'important');
                    el.style.setProperty('max-width', '100%', 'important');
                    el.style.setProperty('align-items', 'flex-end', 'important');
                    el.style.setProperty('justify-content', 'flex-end', 'important');
                    el.style.setProperty('margin-left', 'auto', 'important');
                });

                const candidates = Array.from(
                    row.querySelectorAll('.max-w-450, [data-testid="message_text_content"], [class*="bg-g-send-msg-bubble-bg"]')
                );

                candidates.forEach((el) => {
                    const nested = candidates.some((other) => other !== el && other.contains(el));
                    if (nested) return;

                    el.classList.add('dsx-send-bubble');
                    el.style.setProperty('width', 'fit-content', 'important');
                    el.style.setProperty('max-width', maxWidth + 'px', 'important');
                    el.style.setProperty('min-width', '0', 'important');
                    el.style.setProperty('margin-left', 'auto', 'important');
                    el.style.setProperty('align-self', 'flex-end', 'important');
                });
            });
        }

        let timer = null;
        const schedule = () => {
            clearTimeout(timer);
            timer = setTimeout(markSendBubbles, 200);
        };

        const start = () => {
            markSendBubbles();
            new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
            window.addEventListener('resize', schedule);
            window.addEventListener('popstate', schedule);
            window.addEventListener('hashchange', schedule);
        };

        if (document.body) {
            start();
        } else {
            window.addEventListener('DOMContentLoaded', start, { once: true });
        }
    }

    /* ===================== DeepSeek ===================== */
    function initDeepSeek() {
        GM_addStyle(`
            :root {
                --dsx-receive-bg-color: #E6F4EA !important;
                --dsx-receive-border-color: #B2F0C6 !important;
                --dsx-send-bg-color: #F0F8FF !important;
                --dsx-send-border-color: #D6E4FF !important;

                --dsx-code-bg-color: #D6EADD !important;
                --dsx-code-banner-bg-color: #C9E3D3 !important;
                --dsx-code-border-color: #A9D9BD !important;
                --dsx-inline-code-bg-color: #CDE6D6 !important;
                --dsx-table-head-bg-color: #C9E3D3 !important;
                --dsx-table-border-color: #A9D9BD !important;

                --message-list-max-width: min(calc(100% - 40px), 2000px) !important;
            }

            body {
                --dsw-specific-bubble: var(--dsx-send-bg-color) !important;
            }

            body[data-ds-dark-theme],
            body.dark {
                --dsx-receive-bg-color: #1D2520 !important;
                --dsx-receive-border-color: #2C3A33 !important;
                --dsx-send-bg-color: #1F242A !important;
                --dsx-send-border-color: #2D3640 !important;

                --dsx-code-bg-color: #131A16 !important;
                --dsx-code-banner-bg-color: #18211C !important;
                --dsx-code-border-color: #2A3831 !important;
                --dsx-inline-code-bg-color: #16201B !important;
                --dsx-table-head-bg-color: #18211C !important;
                --dsx-table-border-color: #2A3831 !important;

                --dsw-specific-bubble: var(--dsx-send-bg-color) !important;
            }

            .fbb737a4,
            .dsx-user-bubble {
                max-width: 95% !important;
                background-color: var(--dsx-send-bg-color) !important;
                border: 1px solid var(--dsx-send-border-color) !important;
                border-radius: 12px !important;
            }

            .ds-assistant-message-main-content {
                max-width: 95% !important;
                box-sizing: border-box !important;
                background-color: var(--dsx-receive-bg-color) !important;
                border: 1px solid var(--dsx-receive-border-color) !important;
                border-radius: 12px !important;
                padding: 12px 16px !important;

                --dsw-alias-markdown-code-block: var(--dsx-code-bg-color) !important;
                --dsw-alias-markdown-code-block-banner: var(--dsx-code-banner-bg-color) !important;
                --dsw-alias-markdown-inline-code: var(--dsx-inline-code-bg-color) !important;
                --dsw-alias-bg-multi-select: var(--dsx-code-banner-bg-color) !important;
                --dsw-alias-border-l2: var(--dsx-table-border-color) !important;
                --dsw-alias-border-l3: var(--dsx-table-border-color) !important;
            }

            .ds-assistant-message-main-content .md-code-block {
                border: 1px solid var(--dsx-code-border-color) !important;
            }

            .ds-assistant-message-main-content .md-code-block pre,
            .ds-assistant-message-main-content .md-code-block code,
            .ds-assistant-message-main-content .md-code-block pre[class*="language-"],
            .ds-assistant-message-main-content .md-code-block code[class*="language-"] {
                background-color: transparent !important;
            }

            .ds-assistant-message-main-content .md-code-block-banner-wrap,
            .ds-assistant-message-main-content .md-code-block-banner-wrap::before {
                background-color: var(--dsx-code-bg-color) !important;
            }

            .ds-assistant-message-main-content .ds-markdown table {
                background-color: transparent !important;
            }

            .ds-assistant-message-main-content .ds-markdown th,
            .ds-assistant-message-main-content .ds-markdown thead {
                background-color: var(--dsx-table-head-bg-color) !important;
            }

            textarea.ds-textarea__textarea,
            .ds-textarea__textarea {
                width: 100% !important;
                max-width: 100% !important;
                box-sizing: border-box !important;
            }
        `);

        function findUserBubble(row) {
            const byClass = row.querySelector('.fbb737a4');
            if (byClass) return byClass;

            for (const el of row.querySelectorAll('div')) {
                if (!el.textContent.trim()) continue;
                const bg = getComputedStyle(el).backgroundColor;
                if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
                    return el;
                }
            }
            return null;
        }

        function markMessages() {
            document.querySelectorAll('[data-virtual-list-item-key]').forEach((row) => {
                const isAssistant = !!row.querySelector(
                    '.ds-assistant-message-main-content, .ds-markdown'
                );

                if (isAssistant) {
                    row.classList.add('dsx-assistant');
                    row.classList.remove('dsx-user');
                    return;
                }

                if (!row.textContent.trim() || row.querySelector('textarea, .ds-textarea')) {
                    return;
                }

                row.classList.add('dsx-user');
                const bubble = findUserBubble(row);
                if (bubble) {
                    bubble.classList.add('dsx-user-bubble');
                }
            });
        }

        let timer = null;
        const schedule = () => {
            clearTimeout(timer);
            timer = setTimeout(markMessages, 250);
        };

        const start = () => {
            markMessages();
            new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
            window.addEventListener('popstate', schedule);
            window.addEventListener('hashchange', schedule);
        };

        if (document.body) {
            start();
        } else {
            window.addEventListener('DOMContentLoaded', start, { once: true });
        }
    }
})();