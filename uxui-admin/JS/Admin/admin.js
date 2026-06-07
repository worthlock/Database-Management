/* ───── 狀態轉中文 ───── */
function statusText(status){
  switch(status){
    case "ongoing": return "進行中";
    case "not-started": return "未開始";
    case "sold-out": return "售罄";
    default: return "未知";
  }
}

/* ───── 渲染卡片 ───── */
function renderCards() {

   // 取得卡片容器 DOM
  const wrapper = document.getElementById("cardsWrapper");

  // 每次重新渲染前先清空內容（避免重複累加）
  wrapper.innerHTML = "";

  // 把 events 物件轉成陣列後逐筆處理
  Object.entries(events).forEach(([id, e]) => {
    // 判斷「活動狀態」顯示鎖頭or編輯按鈕：
    //非 "ongoing" 就顯示鎖頭；是 "ongoing" 就顯示編輯按鈕
    const lockIcon =
      e.status !== "ongoing"
        ? `<div class="icon-lock"><i class="fa-solid fa-lock"></i></div>`
        : "";
    const editBtn =
      e.status === "ongoing"
        ? `<button class="action-icon icon-edit" onclick="goEdit(${id})">
             <i class="fa-solid fa-pen"></i>
           </button>`
        : "";
    // 組合單張卡片 HTML
    const card = `
      <div class="activity-card">

        <h3 class="card-title">${e.title}</h3>
        <div class="card-time">活動時間：${e.time}</div>
        <div class="card-intro">${e.intro}</div>

        <div class="card-footer">
          ${lockIcon}
          ${editBtn}
          <button class="status-btn ${e.status}">
            ${statusText(e.status)}
          </button>
        </div>
      </div>
    `;
    // 把每一張卡片加到畫面上
    wrapper.innerHTML += card;
  });
}

/* ───── 導頁 ───── */
function goEdit(id){
  location.href = "edit-event.html?id=" + id;
}

function goAdd(){
  location.href = "add-event.html";
}

/* ───── 初始化 ───── */
renderCards();