// 取得所有登入方式按鈕
const loginTabs = document.querySelectorAll(".loginCase");

// 取得兩種登入內容
const accountLogin = document.getElementById("accountLogin");
const phoneLogin = document.getElementById("phoneLogin");

// 監聽每個登入方式的點擊事件
loginTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        // 取得目前點擊的登入方式
        const selectedTab = this.dataset.tab;

        // 移除所有按鈕的 active 狀態
        loginTabs.forEach(function (item) {
            item.classList.remove("active");
        });

        // 將目前點擊的按鈕設為 active
        this.classList.add("active");

        // 根據選擇顯示對應的登入內容
        if (selectedTab === "account") {

            accountLogin.hidden = false;
            phoneLogin.hidden = true;

        } else if (selectedTab === "phone") {

            accountLogin.hidden = true;
            phoneLogin.hidden = false;

        }

    });

});

// 密碼眼睛圖示切換
document.querySelectorAll(".eyeIcon").forEach(button => {

    button.addEventListener("click", function () {

        // 找到眼睛按鈕對應的輸入框
        const input = this.parentElement.querySelector(".toggleInput");

        // 記錄目前的顯示狀態
        const isHidden = input.type === "password";

        // 切換顯示與隱藏
        if (isHidden) {
            input.type = "text";
        } else {
            input.type = "password";
        }

        // 更新眼睛圖示
        this.innerHTML = isHidden
            ? `
                <svg viewBox="0 0 24 24">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                    <circle cx="12" cy="12" r="3"/>
                </svg>
            `
            : `
                <svg viewBox="0 0 24 24">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M3 3L21 21"/>
                </svg>
            `;

        this.setAttribute(
            "aria-label",
            isHidden ? "隱藏內容" : "顯示內容"
        );

    });

});

// 一般登入按鈕
const loginBtn = document.getElementById("loginBtn");

// LINE 登入按鈕
const lineBtn = document.getElementById("line");

// 一般登入：跳出提示視窗
loginBtn.addEventListener("click", function (event) {
    event.preventDefault();

    alert("(ΦωΦ) 已獲取你的資料");
});

// LINE 登入：跳出相同提示視窗
lineBtn.addEventListener("click", function (event) {
    event.preventDefault();

    alert("(▼ω▼) 你的資料我收下了！");
});

// 取得 HTML 元素
const loginQRBtn = document.getElementById("loginQRBtn");
const qrModal = document.getElementById("qrModal");
const qrClose = document.getElementById("qrClose");
const qrRefresh = document.getElementById("qrRefresh");

const qrTimer = document.getElementById("qrTimer");
const qrCodeID = document.getElementById("qrCodeID");
const qrContainer = document.getElementById("qrcode");

// 倒數時間
let remainingTime = 180;
let qrCountdown = null;

// QR Code 內容
const qrLoginURL =
    "https://raw.githubusercontent.com/ChloeChongQ/FJ115_Web_Books/main/images.jpeg";

// 產生 QR Code
function generateQRCode() {

    // 清除舊 QR Code
    qrContainer.innerHTML = "";

    // 產生 QR Code
    new QRCode(qrContainer, {
        text: qrLoginURL,
        width: 280,
        height: 280,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // 隨機產生網頁識別碼
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let code = "";

    for (let i = 0; i < 4; i++) {
        code += characters.charAt(
            Math.floor(Math.random() * characters.length)
        );
    }

    qrCodeID.textContent = code;

    // 重設倒數
    remainingTime = 180;

    updateTimer();

}

// 更新倒數時間
function updateTimer() {

    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    qrTimer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

}

// 開始倒數
function startCountdown() {

    clearInterval(qrCountdown);

    qrCountdown = setInterval(function () {

        remainingTime--;

        updateTimer();

        if (remainingTime <= 0) {

            clearInterval(qrCountdown);

            qrTimer.textContent = "00:00";

        }

    }, 1000);

}

// 點擊 QR Code 登入按鈕
loginQRBtn.addEventListener("click", function (event) {

    event.preventDefault();

    qrModal.style.display = "flex";

    generateQRCode();

    startCountdown();

});

// 點擊叉叉關閉
qrClose.addEventListener("click", function () {

    qrModal.style.display = "none";

    clearInterval(qrCountdown);

});

// 點擊重新產生
qrRefresh.addEventListener("click", function () {

    generateQRCode();

    startCountdown();

});