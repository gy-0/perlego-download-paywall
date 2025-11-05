// Perlego付费墙核心模块
// 每本书收费: 25人民币

const BOOK_PRICE = 25; // 人民币

class PaywallManager {
  constructor() {
    this.storageKey = 'purchasedBooks';
  }

  // 从URL提取书籍ID
  extractBookIdFromUrl(url) {
    // URL格式: https://ereader.perlego.com/1/book/{bookId}/...
    const match = url.match(/\/book\/(\d+)/);
    return match ? match[1] : null;
  }

  // 获取当前书籍ID
  async getCurrentBookId() {
    return new Promise((resolve) => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0] && tabs[0].url) {
          const bookId = this.extractBookIdFromUrl(tabs[0].url);
          resolve(bookId);
        } else {
          resolve(null);
        }
      });
    });
  }

  // 获取已购买书籍列表
  async getPurchasedBooks() {
    return new Promise((resolve) => {
      chrome.storage.sync.get([this.storageKey], (result) => {
        resolve(result[this.storageKey] || []);
      });
    });
  }

  // 检查书籍是否已购买
  async isBookPurchased(bookId) {
    if (!bookId) return false;
    const purchasedBooks = await this.getPurchasedBooks();
    return purchasedBooks.includes(bookId);
  }

  // 添加已购买书籍
  async purchaseBook(bookId) {
    if (!bookId) return false;

    const purchasedBooks = await this.getPurchasedBooks();

    if (!purchasedBooks.includes(bookId)) {
      purchasedBooks.push(bookId);

      return new Promise((resolve) => {
        chrome.storage.sync.set({ [this.storageKey]: purchasedBooks }, () => {
          console.log(`Book ${bookId} purchased successfully!`);
          resolve(true);
        });
      });
    }

    return true;
  }

  // 获取已购买书籍数量
  async getPurchasedBooksCount() {
    const purchasedBooks = await this.getPurchasedBooks();
    return purchasedBooks.length;
  }

  // 清除所有购买记录（管理功能）
  async clearAllPurchases() {
    return new Promise((resolve) => {
      chrome.storage.sync.set({ [this.storageKey]: [] }, () => {
        console.log('All purchases cleared');
        resolve(true);
      });
    });
  }

  // 移除特定书籍的购买记录
  async removePurchase(bookId) {
    const purchasedBooks = await this.getPurchasedBooks();
    const filtered = purchasedBooks.filter(id => id !== bookId);

    return new Promise((resolve) => {
      chrome.storage.sync.set({ [this.storageKey]: filtered }, () => {
        console.log(`Book ${bookId} removed from purchases`);
        resolve(true);
      });
    });
  }

  // 获取书籍价格
  getBookPrice() {
    return BOOK_PRICE;
  }

  // 格式化价格显示
  formatPrice() {
    return `¥${BOOK_PRICE}`;
  }
}

// 导出单例
const paywallManager = new PaywallManager();
