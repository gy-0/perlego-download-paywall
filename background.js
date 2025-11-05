// 付费验证辅助函数
function extractBookIdFromUrl(url) {
  const match = url.match(/\/book\/(\d+)/);
  return match ? match[1] : null;
}

async function verifyPurchase(bookId) {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['purchasedBooks'], (result) => {
      const purchasedBooks = result.purchasedBooks || [];
      resolve(purchasedBooks.includes(bookId));
    });
  });
}

// 消息监听器
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'startScript') {
    chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
      const id = tabs[0].id;
      const url = tabs[0].url;
      const bookId = message.bookId || extractBookIdFromUrl(url);

      // 验证购买状态
      if (bookId) {
        const isPurchased = await verifyPurchase(bookId);
        if (!isPurchased) {
          console.warn(`Attempted to download unpurchased book: ${bookId}`);
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icon.png',
            title: '下载失败',
            message: '您尚未购买此书籍！请先购买（¥25）后再下载。'
          });
          return;
        }
      }

      // 执行下载脚本
      chrome.scripting.executeScript({
        target: { tabId: id, allFrames: true },
        files: ['content.js']
      });

      console.log(`Download started for book: ${bookId}`);
    });
  } else if (message.type === 'startScriptmanual') {
    chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
      const id = tabs[0].id;
      const url = tabs[0].url;
      const bookId = message.bookId || extractBookIdFromUrl(url);

      // 验证购买状态
      if (bookId) {
        const isPurchased = await verifyPurchase(bookId);
        if (!isPurchased) {
          console.warn(`Attempted to download unpurchased book: ${bookId}`);
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icon.png',
            title: '下载失败',
            message: '您尚未购买此书籍！请先购买（¥25）后再下载。'
          });
          return;
        }
      }

      // 执行下载脚本
      chrome.scripting.executeScript({
        target: { tabId: id, allFrames: true },
        files: ['contentmanual.js']
      });

      console.log(`Manual download started for book: ${bookId}`);
    });
  } else if (message.type === 'resetAndStartCapture') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const id = tabs[0].id;
      chrome.scripting.executeScript({
        target: { tabId: id, allFrames: true },
        files: ['resetcache.js']
      });
    });
  }
});

