console.log("Email Writer Extension - Content Script Loaded");

const TONES = [
    { label: 'Professional', value: 'professional' },
    { label: 'Casual', value: 'casual' },
    { label: 'Friendly', value: 'friendly' },
    { label: 'Formal', value: 'formal' },
    { label: 'Short & Direct', value: 'concise' }
];

let selectedTone = 'professional';

function createAIButton() {
    const button = document.createElement('div');
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-main';
    button.style.borderTopRightRadius = '0';
    button.style.borderBottomRightRadius = '0';
    button.style.marginRight = '0';
    button.innerHTML = 'AI Reply';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    return button;
}

function createToneDropdownButton() {
    const arrowBtn = document.createElement('div');
    arrowBtn.className = 'T-I J-J5-Ji T-I-atl L3 ai-tone-arrow';
    arrowBtn.setAttribute('role', 'button');
    arrowBtn.setAttribute('data-tooltip', 'Select tone');
    arrowBtn.style.borderTopLeftRadius = '0';
    arrowBtn.style.borderBottomLeftRadius = '0';
    arrowBtn.style.borderLeft = '1px solid rgba(255,255,255,0.4)';
    arrowBtn.style.marginLeft = '0';
    arrowBtn.style.minWidth = '24px';
    arrowBtn.style.padding = '0 6px';
    arrowBtn.style.display = 'inline-flex';
    arrowBtn.style.alignItems = 'center';
    arrowBtn.style.justifyContent = 'center';

    // small down arrow (white, like Gmail's Send dropdown)
    arrowBtn.innerHTML =
        '<div style="width:0;height:0;border-left:4px solid transparent;' +
        'border-right:4px solid transparent;border-top:4px solid #fff;"></div>';
    return arrowBtn;
}

function closeToneMenu() {
    const menu = document.querySelector('.ai-tone-menu');
    if (menu) menu.remove();
    document.removeEventListener('click', closeToneMenu, true);
}

function openToneMenu(anchor) {
    // toggle
    if (document.querySelector('.ai-tone-menu')) {
        closeToneMenu();
        return;
    }

    const menu = document.createElement('div');
    menu.className = 'ai-tone-menu';
    Object.assign(menu.style, {
        position: 'fixed',
        background: '#fff',
        color: '#202124',
        border: '1px solid #dadce0',
        borderRadius: '4px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
        padding: '6px 0',
        minWidth: '160px',
        zIndex: '2147483647',
        fontFamily: 'Google Sans, Roboto, Arial, sans-serif',
        fontSize: '14px'
    });

    TONES.forEach(tone => {
        const item = document.createElement('div');
        const isSelected = tone.value === selectedTone;
        item.textContent = (isSelected ? '✓  ' : '\u00A0\u00A0\u00A0\u00A0') + tone.label;
        Object.assign(item.style, {
            padding: '8px 16px',
            cursor: 'pointer',
            fontWeight: isSelected ? '600' : '400',
            whiteSpace: 'nowrap'
        });
        item.addEventListener('mouseenter', () => item.style.background = '#f1f3f4');
        item.addEventListener('mouseleave', () => item.style.background = 'transparent');
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            selectedTone = tone.value;
            console.log('Tone selected:', selectedTone);
            closeToneMenu();
        });
        menu.appendChild(item);
    });

    document.body.appendChild(menu);

    // position above or below the button depending on available space
    const rect = anchor.getBoundingClientRect();
    const menuHeight = menu.offsetHeight;
    const spaceBelow = window.innerHeight - rect.bottom;
    menu.style.left = rect.left + 'px';
    menu.style.top = (spaceBelow > menuHeight + 8
        ? rect.bottom + 4
        : rect.top - menuHeight - 4) + 'px';

    // close when clicking anywhere else
    setTimeout(() => document.addEventListener('click', closeToneMenu, true), 0);
}

function getEmailContent() {
    const selectors = [
        '.h7',
        '.a3s.aiL',
        '.gmail_quote',
        '[role="presentation"]'
    ];
    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) {
            return content.innerText.trim();
        }
    }
    return '';
}

function findComposeToolbar() {
    const selectors = [
        '.btC',
        '.aDh',
        '[role="toolbar"]',
        '.gU.Up'
    ];
    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) {
            return toolbar;
        }
    }
    return null;
}

function injectButton() {
    const existing = document.querySelector('.ai-reply-container');
    if (existing) existing.remove();
    closeToneMenu();

    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log("Toolbar not found");
        return;
    }

    console.log("Toolbar found, creating AI button");

    // wrapper keeps the two buttons joined like Gmail's Send split button
    const container = document.createElement('div');
    container.className = 'ai-reply-container';
    container.style.display = 'inline-flex';
    container.style.alignItems = 'center';
    container.style.marginRight = '8px';

    const button = createAIButton();
    const arrowBtn = createToneDropdownButton();

    arrowBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openToneMenu(container);
    });

    let isGenerating = false;

    button.addEventListener('click', async () => {
        if (isGenerating) return;
        try {
            isGenerating = true;
            button.innerHTML = 'Generating...';
            button.style.opacity = '0.7';

            const emailContent = getEmailContent();
            const response = await fetch('http://localhost:8080/api/email/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    emailContent: emailContent,
                    tone: selectedTone
                })
            });

            if (!response.ok) {
                throw new Error('API Request Failed');
            }

            const generatedReply = await response.text();
            const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');

            if (composeBox) {
                composeBox.focus();
                document.execCommand('insertText', false, generatedReply);
            } else {
                console.error('Compose box was not found');
            }
        } catch (error) {
            console.error(error);
            alert('Failed to generate reply');
        } finally {
            isGenerating = false;
            button.innerHTML = 'AI Reply';
            button.style.opacity = '1';
        }
    });

    container.appendChild(button);
    container.appendChild(arrowBtn);
    toolbar.insertBefore(container, toolbar.firstChild);
}

const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );

        if (hasComposeElements) {
            console.log("Compose Window Detected");
            setTimeout(injectButton, 500);
        }
    }
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});