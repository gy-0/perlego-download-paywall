const BOOK_PRICE = 25; // 每本书25人民币

// 从URL获取书籍ID
function getBookIdFromUrl(url) {
  const match = url.match(/\/book\/(\d+)/);
  return match ? match[1] : null;
}

// 检查并更新付费状态
async function updatePaymentStatus() {
  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const currentUrl = tabs[0].url;
    const bookId = getBookIdFromUrl(currentUrl);

    const bookInfoDiv = document.getElementById('bookInfo');
    const statusDiv = document.getElementById('paymentStatus');

    if (!bookId) {
      bookInfoDiv.textContent = '请在书籍页面使用此扩展';
      statusDiv.textContent = '未检测到书籍';
      statusDiv.className = 'unpaid';
      return;
    }

    bookInfoDiv.textContent = `书籍ID: ${bookId}`;

    chrome.storage.local.get(['paidBooks'], (result) => {
      const paidBooks = result.paidBooks || [];
      const isPaid = paidBooks.includes(bookId);

      if (isPaid) {
        statusDiv.textContent = '✓ 已付费 - 可以下载';
        statusDiv.className = 'paid';
      } else {
        statusDiv.textContent = `未付费 - 需支付 ¥${BOOK_PRICE}`;
        statusDiv.className = 'unpaid';
      }
    });

    // 更新已购买书籍数量
    chrome.storage.local.get(['paidBooks'], (result) => {
      const paidBooks = result.paidBooks || [];
      const countDiv = document.getElementById('paidBooksCount');
      countDiv.textContent = `已购买书籍: ${paidBooks.length} 本`;
    });
  } catch (error) {
    console.error('Error updating payment status:', error);
  }
}

function updateProgressBar(progress) {
  const progressBar = document.getElementById('progress');
  progressBar.style.width = progress + '%';
}

function showProgressBar() {
  const progressBar = document.getElementById('progressBar');
  progressBar.style.display = 'block';
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'progressUpdate') {
    updateProgressBar(message.progress);
  }
});

document.getElementById('executar').addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'startScript' });
  showProgressBar();
});

document.getElementById('manual').addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'startScriptmanual' });
  console.log('Manual');
  showProgressBar();
});

document.getElementById('clear').addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'resetAndStartCapture' });
  console.log('clear');
});

// 页面加载时检查付费状态
document.addEventListener('DOMContentLoaded', updatePaymentStatus);
