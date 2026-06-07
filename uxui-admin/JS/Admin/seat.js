function buildSeatGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // 清空容器，防止重複渲染
  container.innerHTML = '';

  // rows、cols 可改座位數（連資料庫），null 代表走道
  const rows = 5; 
  const cols = [1, 2, null, 3, 4, 5, 6, 7, null, 8, 9];

  // 動態建立橫向數字列 (seat-col-header) 
  const headerEl = document.createElement('div');
  headerEl.className = 'seat-col-header';
  
  // 在數字列（直的）最左邊塞一個隱形格子，用來推開空間（對齊左邊的直向數字欄）
  const cornerSpacer = document.createElement('div');
  cornerSpacer.className = 'seat-corner-spacer';
  headerEl.appendChild(cornerSpacer);

  // 根據 cols 陣列的設定，自動分配數字與走道
  let currentNum = 1;
  cols.forEach(c => {
    if (c === null) {
      // 如果是走道，就建立一個 col-aisle
      const aisle = document.createElement('div');
      aisle.className = 'col-aisle';
      headerEl.appendChild(aisle);
    } else {
      // 如果是座位，就填入當前數字
      const num = document.createElement('div');
      num.className = 'col-num';
      num.textContent = currentNum;
      headerEl.appendChild(num);
      currentNum++; // 數字自動累加
    }
  });
  container.appendChild(headerEl);


  // 主佈局（包裹左字欄與右白區）
  const mainLayout = document.createElement('div');
  mainLayout.className = 'seat-main-layout';

  // 左邊獨立的直向數字欄
  const labelCol = document.createElement('div');
  labelCol.className = 'seat-label-col';
  for (let r = 1; r <= rows; r++) {
    const label = document.createElement('span');
    label.className = 'seat-row-label';
    label.textContent = r;
    labelCol.appendChild(label);
  }
  mainLayout.appendChild(labelCol);

  // 座位區白底
  const seatArea = document.createElement('div');
  seatArea.className = 'seat-area';

  for (let r = 1; r <= rows; r++) {
    const rowEl = document.createElement('div');
    rowEl.className = 'seat-row';

    cols.forEach(c => {
      if (c === null) {
        const sp = document.createElement('div');
        sp.className = 'seat-aisle';
        rowEl.appendChild(sp);
      } else {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.title = `${r}-${c}`;

        seat.addEventListener('click', () => {
          seat.classList.toggle('blocked');
        });

        rowEl.appendChild(seat);
      }
    });

    seatArea.appendChild(rowEl);
  }

  mainLayout.appendChild(seatArea);
  container.appendChild(mainLayout);
}

document.addEventListener("DOMContentLoaded", () => {
  buildSeatGrid('seatGrid-add');
});