# Perlego Download - Paywall Edition

# 付费墙版本 - 每本书收费 ¥25 人民币

这是一个带付费功能的Chrome扩展，用于下载Perlego图书内容。

## 付费功能说明

- **价格**: 每本书需支付 ¥25 人民币
- **付费方式**: 点击下载按钮时，如果该书未付费，会自动弹出付费对话框
- **已购书籍管理**: 扩展会自动记录已购买的书籍，无需重复付费
- **付费状态查看**: 在扩展弹出窗口中可以查看当前书籍的付费状态和已购书籍总数

## 使用前提

An active Perlego account is required.

-  **To install this extension in chrome please follow the steps indicated [here](https://dev.to/ben/how-to-install-chrome-extensions-manually-from-github-1612).**

After finishing the script, a ".html" file is generated in which it is possible to print in PDF

In the PDF version, as it does not scroll automatically, I suggest pressing the scroll button and moving the mouse down slightly, or pressing the "Page Down" button to speed up the process.

It is very important to go to the end of the page of the saved .html file if you are going to print PDF, as very large files will not load completely until they reach the end of the page. ePUB books can be translated into other languages directly in the .html file

If the file is so large that the browser cannot process it, you can edit the .html and cut it into parts to split the process, or use another browser to open the .html, I recommend Firefox which uses less memory.

> # New function to continue where you left off:
Now you can reload the page if it's stuck, then just click again to start and continue where you left off, and just below there is a button to reset this continuity if necessary.

> # To use offline:
It is very important to convert the .html to PDF otherwise it will not be possible to use it offline and also the images have an expiration date, so it is necessary to convert to PDF, if you don't know how to do this, just press "Ctrl + P" with the open .html file and select "Save as PDF"

# *Read the description of each format to avoid browser crashes*
<p align="start">
<img src="https://github.com/GladistonXD/perlego-download/assets/50533550/bfed5fbc-2122-4ab8-b948-e64619ad9b7d" alt="Description" width="50%" height="50%"/>
</p>

*After accessing the book normally via: `https://ereader.perlego.com/1/book/(ID*)` you can start the automation.*

## 付费流程

1. 访问Perlego书籍页面
2. 点击扩展图标，查看付费状态
3. 点击"ePUB (auto)"或"PDF (manual)"按钮
4. 如果未付费，会弹出付费对话框
5. 点击"立即付费"按钮（演示版本，无需真实付款）
6. 付费成功后，自动开始下载

## 注意事项

- 这是演示版本，付费功能仅作展示用途
- 已购买的书籍信息存储在浏览器本地
- 每本书的付费信息通过书籍ID识别
- 可以在扩展弹出窗口中查看已购买的书籍数量

>*There are no guarantees of functionality, feel free to take this code and use it as you see fit, there will probably be no updates as I am in the 7 day free period, some books may have specific bugs because I didn't have time to test all the possibilities.*

[<img src="https://github.com/user-attachments/assets/d8c9ad65-1188-4f4a-9cd5-433f5e8de31f" width="250" alt="Donate with PayPal">](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=8BGXZC3GHQBL2)
