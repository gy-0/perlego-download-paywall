// 全局变量
let currentBookId = null;
let isPurchased = false;

// 进度条功能
function updateProgressBar(progress) {
  const progressBar = document.getElementById('progress');
  progressBar.style.width = progress + '%';
}

function showProgressBar() {
  const progressBar = document.getElementById('progressBar');
  progressBar.style.display = 'block';
}

// 更新UI状态
async function updateUIState() {
  currentBookId = await paywallManager.getCurrentBookId();

  // 显示书籍ID
  const bookIdDisplay = document.getElementById('bookIdDisplay');
  if (currentBookId) {
    bookIdDisplay.textContent = currentBookId;
  } else {
    bookIdDisplay.textContent = '未检测到书籍';
  }

  // 检查购买状态
  isPurchased = await paywallManager.isBookPurchased(currentBookId);

  // 更新购买状态显示
  const purchaseStatus = document.getElementById('purchaseStatus');
  const purchaseBtn = document.getElementById('purchaseBtn');
  const executarBtn = document.getElementById('executar');
  const manualBtn = document.getElementById('manual');

  if (isPurchased) {
    purchaseStatus.textContent = '✓ 已购买此书籍';
    purchaseStatus.className = 'status purchased';
    purchaseBtn.textContent = '已购买';
    purchaseBtn.disabled = true;
    executarBtn.disabled = false;
    manualBtn.disabled = false;
  } else {
    purchaseStatus.textContent = '未购买此书籍';
    purchaseStatus.className = 'status not-purchased';
    purchaseBtn.textContent = '购买此书籍 (¥25)';
    purchaseBtn.disabled = !currentBookId;
    executarBtn.disabled = true;
    manualBtn.disabled = true;
  }

  // 更新统计信息
  const count = await paywallManager.getPurchasedBooksCount();
  document.getElementById('purchaseCount').textContent = count;
}

// 购买书籍
async function purchaseBook() {
  if (!currentBookId) {
    alert('无法获取书籍ID，请确保在Perlego阅读页面');
    return;
  }

  const confirmed = confirm(
    `确认购买此书籍？\n\n` +
    `书籍ID: ${currentBookId}\n` +
    `价格: ¥25\n\n` +
    `购买后即可下载此书籍。`
  );

  if (confirmed) {
    const success = await paywallManager.purchaseBook(currentBookId);
    if (success) {
      alert('购买成功！现在可以下载此书籍了。');
      await updateUIState();
    } else {
      alert('购买失败，请重试。');
    }
  }
}

// 管理已购书籍
async function manageBooks() {
  const purchasedBooks = await paywallManager.getPurchasedBooks();

  if (purchasedBooks.length === 0) {
    alert('您还没有购买任何书籍。');
    return;
  }

  const bookList = purchasedBooks.map((id, index) =>
    `${index + 1}. 书籍ID: ${id}`
  ).join('\n');

  const message = `已购买的书籍 (${purchasedBooks.length}本):\n\n${bookList}\n\n` +
    `点击"确定"查看详情，点击"取消"返回。`;

  const shouldManage = confirm(message);

  if (shouldManage) {
    const action = confirm(
      '选择操作:\n\n' +
      '确定 = 清除所有购买记录\n' +
      '取消 = 返回'
    );

    if (action) {
      const confirmClear = confirm(
        '⚠️ 警告：此操作将清除所有购买记录！\n\n' +
        '确定要继续吗？'
      );

      if (confirmClear) {
        await paywallManager.clearAllPurchases();
        alert('所有购买记录已清除。');
        await updateUIState();
      }
    }
  }
}

// 下载前检查
async function checkBeforeDownload(downloadType) {
  if (!currentBookId) {
    alert('无法获取书籍ID，请确保在Perlego阅读页面');
    return false;
  }

  const purchased = await paywallManager.isBookPurchased(currentBookId);
  if (!purchased) {
    alert('您尚未购买此书籍！\n\n请先购买（¥25）后再下载。');
    return false;
  }

  return true;
}

// 事件监听
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'progressUpdate') {
    updateProgressBar(message.progress);
  }
});

// ePUB下载按钮
document.getElementById('executar').addEventListener('click', async () => {
  if (await checkBeforeDownload('epub')) {
    chrome.runtime.sendMessage({ type: 'startScript', bookId: currentBookId });
    showProgressBar();
  }
});

// PDF下载按钮
document.getElementById('manual').addEventListener('click', async () => {
  if (await checkBeforeDownload('pdf')) {
    chrome.runtime.sendMessage({ type: 'startScriptmanual', bookId: currentBookId });
    console.log('Manual download started');
    showProgressBar();
  }
});

// 清除进度按钮
document.getElementById('clear').addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'resetAndStartCapture' });
  console.log('Cache cleared');
});

// 购买按钮
document.getElementById('purchaseBtn').addEventListener('click', purchaseBook);

// 管理按钮
document.getElementById('manageBtn').addEventListener('click', manageBooks);

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
  await updateUIState();

  // 监听标签页变化，实时更新UI
  chrome.tabs.onActivated.addListener(async () => {
    setTimeout(async () => {
      await updateUIState();
    }, 100);
  });

  chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.url) {
      await updateUIState();
    }
  });
});
