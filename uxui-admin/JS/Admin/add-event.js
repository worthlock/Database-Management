document.addEventListener("DOMContentLoaded", () => {

  const statusToggle = document.getElementById("statusToggle");
  const statusList = document.getElementById("statusList");
  const statusText = document.getElementById("statusText");

  statusToggle.addEventListener("click", () => {
    statusList.classList.toggle("show");
  });

  document.querySelectorAll(".status-item").forEach(item => {
    item.addEventListener("click", () => {
      statusText.textContent = item.textContent;
      statusList.classList.remove("show");
    });
  });

  /* ───── Enter 鍵結束並保存編輯狀態 ───── */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const el = document.activeElement;
      // 當在可編輯元件中敲擊 Enter 時，執行儲存並移除焦點
      if (el && (el.closest(".input-box") || el.tagName === "TEXTAREA")) {
        e.preventDefault();
        stopEdit(el);
        el.blur(); 
      }
    }
  });

  /* 點擊下拉選單外側自動關閉選單 */
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#statusToggle")) {
      statusList.classList.remove("show");
    }
  });
});

/* ───── 鉛筆點擊觸發編輯切換 ───── */
function goEdit(btn) {
  const el = btn.parentElement.querySelector("[data-key]");
  if (!el) return;

  if (el.tagName !== "TEXTAREA") {
    el.setAttribute("contenteditable", "true");
    el.focus();
  } else {
    el.focus();
  }
}

/* ───── 結束編輯並於主控台進行快取輸出 ───── */
function stopEdit(el) {
  if (el.tagName !== "TEXTAREA") {
    el.setAttribute("contenteditable", "false");
  }

  const newText =
    el.tagName === "TEXTAREA"
      ? el.value.trim()
      : el.innerText.trim();

  console.log("快取更新 key:", el.dataset.key);
  console.log("快取更新 value:", newText);
}