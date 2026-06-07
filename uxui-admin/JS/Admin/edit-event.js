function renderSessions() {
  const box = document.querySelector("#sessionList");
  if (!window.sessions) return;
  box.innerHTML = ""; 

  Object.entries(sessions).forEach(([id, s]) => {
    const item = document.createElement("div");
    item.className = "session-item";
    
    item.innerHTML = `
      <div class="session-place">${s.place}</div>
      <div class="session-time">${s.time}</div>
    `;

    item.addEventListener("click", () => {
      openSessionModal(id, s);
    });

    box.appendChild(item);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderSessions();

  /* ───── 狀態下拉 ───── */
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

  /* ───── Enter 結束編輯 ───── */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const el = document.activeElement;
      if (el && (el.id === "title" || el.id === "time" || el.id === "intro")) {
        e.preventDefault();
        stopEdit(el);
      }
    }
  });

  /* 點外面自動存與關閉下拉選單 */
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#statusToggle")) {
      document.getElementById("statusList").classList.remove("show");
    }
    
    // 如果點擊了正在編輯元件以外的地方，觸發自動保存
    const activeEl = document.activeElement;
    if (activeEl && activeEl.getAttribute("contenteditable") === "true") {
      if (!activeEl.contains(e.target) && !e.target.closest(".action-icon")) {
        stopEdit(activeEl);
      }
    }
  });
});

/* ───── 從網址讀取資料庫資料 ───── */
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const data = events[id];
if (data) {
  document.getElementById("title").textContent = data.title;
  document.getElementById("time").textContent = data.time;
  document.getElementById("intro").textContent = data.intro;
}

/* ───── 鉛筆動態編輯切換 ───── */
function goEdit(btn) {
  const el = btn.parentElement.querySelector("[data-key]");
  if (!el) return;

  el.setAttribute("contenteditable", "true");
  el.focus();
  
  // 讓游標自動跳到文字最後面
  const range = document.createRange();
  const sel = window.getSelection();
  range.selectNodeContents(el);
  range.collapse(false);
  sel.removeAllRanges();
  sel.addRange(range);
}

/* ───── 結束編輯並儲存 ───── */
function stopEdit(el) {
  el.setAttribute("contenteditable", "false");
  const newText = el.innerText.trim();

  console.log("修改的 key:", el.dataset.key);
  console.log("修改的儲存值:", newText);
  
  // 直接串接後端 API 送出更新資料
}