// 付费管理模块
const BOOK_PRICE = 25; // 每本书25人民币

// 从URL获取书籍ID
function getBookIdFromUrl() {
    const url = window.location.href;
    const match = url.match(/\/book\/(\d+)/);
    return match ? match[1] : null;
}

// 检查书籍是否已付费
async function isBookPaid(bookId) {
    return new Promise((resolve) => {
        chrome.storage.local.get(['paidBooks'], (result) => {
            const paidBooks = result.paidBooks || [];
            resolve(paidBooks.includes(bookId));
        });
    });
}

// 标记书籍为已付费
async function markBookAsPaid(bookId) {
    return new Promise((resolve) => {
        chrome.storage.local.get(['paidBooks'], (result) => {
            const paidBooks = result.paidBooks || [];
            if (!paidBooks.includes(bookId)) {
                paidBooks.push(bookId);
                chrome.storage.local.set({ paidBooks: paidBooks }, () => {
                    resolve(true);
                });
            } else {
                resolve(false);
            }
        });
    });
}

// 获取所有已付费书籍
async function getPaidBooks() {
    return new Promise((resolve) => {
        chrome.storage.local.get(['paidBooks'], (result) => {
            resolve(result.paidBooks || []);
        });
    });
}

// 显示付费对话框
function showPaymentDialog(bookId) {
    // 创建遮罩层
    const overlay = document.createElement('div');
    overlay.id = 'payment-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        z-index: 999999;
        display: flex;
        justify-content: center;
        align-items: center;
    `;

    // 创建付费对话框
    const dialog = document.createElement('div');
    dialog.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        max-width: 400px;
        text-align: center;
        font-family: Arial, sans-serif;
    `;

    dialog.innerHTML = `
        <h2 style="margin-top: 0; color: #333;">付费下载</h2>
        <p style="color: #666; font-size: 16px;">此书籍需要付费才能下载</p>
        <p style="font-size: 24px; font-weight: bold; color: #4CAF50; margin: 20px 0;">
            ¥${BOOK_PRICE} 人民币
        </p>
        <p style="color: #999; font-size: 14px; margin-bottom: 25px;">
            书籍ID: ${bookId}
        </p>
        <div style="display: flex; gap: 10px; justify-content: center;">
            <button id="pay-button" style="
                background: #4CAF50;
                color: white;
                border: none;
                padding: 12px 30px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 16px;
                font-weight: bold;
            ">立即付费</button>
            <button id="cancel-button" style="
                background: #f44336;
                color: white;
                border: none;
                padding: 12px 30px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 16px;
                font-weight: bold;
            ">取消</button>
        </div>
        <p style="color: #999; font-size: 12px; margin-top: 20px;">
            提示：这是演示版本，点击"立即付费"即可解锁下载
        </p>
    `;

    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    return new Promise((resolve) => {
        // 付费按钮点击事件
        document.getElementById('pay-button').addEventListener('click', async () => {
            await markBookAsPaid(bookId);
            document.body.removeChild(overlay);

            // 显示付费成功提示
            showSuccessMessage();
            resolve(true);
        });

        // 取消按钮点击事件
        document.getElementById('cancel-button').addEventListener('click', () => {
            document.body.removeChild(overlay);
            resolve(false);
        });
    });
}

// 显示付费成功消息
function showSuccessMessage() {
    const successMsg = document.createElement('div');
    successMsg.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 1000000;
        font-family: Arial, sans-serif;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    `;
    successMsg.textContent = '付费成功！现在可以下载了';
    document.body.appendChild(successMsg);

    setTimeout(() => {
        document.body.removeChild(successMsg);
    }, 3000);
}

// 检查并处理付费流程
async function checkPaymentAndProceed() {
    const bookId = getBookIdFromUrl();

    if (!bookId) {
        console.error('无法获取书籍ID');
        return false;
    }

    const isPaid = await isBookPaid(bookId);

    if (isPaid) {
        console.log('书籍已付费，可以下载');
        return true;
    } else {
        console.log('书籍未付费，显示付费对话框');
        const paymentResult = await showPaymentDialog(bookId);
        return paymentResult;
    }
}
