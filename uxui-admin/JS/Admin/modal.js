document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modal");
  const openBtn = document.getElementById("openModal");
  const closeBtn = document.getElementById("closeModal");
  const modalTitle = document.getElementById("modalTitle"); 

  let placeInput = document.getElementById("modalPlace");
  let timeInput = document.getElementById("modalTime");

  let currentSessionId = null;

  if (!modal || !openBtn || !closeBtn) {
    console.error("modal 基本元件缺失");
    return;
  }

  // ========= 打開（新增模式）=========
  openBtn.addEventListener("click", () => {
    currentSessionId = null;

    if (modalTitle) modalTitle.textContent = "新增場次";
    placeInput = document.getElementById("modalPlace");
    timeInput = document.getElementById("modalTime");

    if (placeInput) placeInput.value = "";
    if (timeInput) timeInput.value = "";

    modal.classList.add("show");
  });

  // ========= 關閉 =========
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("show");
  });

  // ========= 編輯模式（給 session 用）=========
  window.openSessionModal = function(sessionId, data) {
    currentSessionId = sessionId;

    if (modalTitle) modalTitle.textContent = "修改場次";
    placeInput = document.getElementById("modalPlace");
    timeInput = document.getElementById("modalTime");

    if (placeInput) placeInput.value = data.place;
    if (timeInput) timeInput.value = data.time;

    modal.classList.add("show");
  };
});