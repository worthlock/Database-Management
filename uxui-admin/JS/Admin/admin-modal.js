document.addEventListener("DOMContentLoaded", () => {
  const userAvatarBtn = document.getElementById("userAvatarBtn");
  const userModal = document.getElementById("userModal");

  // 點擊頭像：切換顯示或隱藏
  userAvatarBtn.addEventListener("click", (e) => {
    e.stopPropagation(); 
    userModal.classList.toggle("show");
  });

  // 點擊 Modal 內部時：不關閉選單（除非點到按鈕）
  userModal.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // 點擊網頁任何其他地方：自動關閉選單
  document.addEventListener("click", () => {
    if (userModal.classList.contains("show")) {
      userModal.classList.remove("show");
    }
  });

  // 監聽選單內的按鈕點擊跳轉
  const menuButtons = userModal.querySelectorAll(".menu-btn");
  
  menuButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      // 取得按鈕上面的文字
      const btnText = e.target.textContent.trim();

      if (btnText === "管理員介面") {
        window.location.href = "admin.html";  
      } 
      else if (btnText === "訂單資料") {
        window.location.href = "orders.html";        
      } 
      else if (btnText === "登出") {
        // 如果登出需要清空 session 或 localstorage 可以寫在這
        window.location.href = "login.html";         
      }
    });
  });
});