(() => {
  "use strict";
  const search = document.getElementById("bth-search");
  const tbody = document.getElementById("bth-table-body");
  const count = document.getElementById("result-count");
  if (!search || !tbody || !count) return;
  const rows = Array.isArray(window.BTH_DEMO_DATA) ? window.BTH_DEMO_DATA : [];
  const render = (query = "") => {
    const q = query.trim().toLocaleLowerCase("vi");
    const filtered = rows.filter(item =>
      [item.name, item.role, item.place].join(" ").toLocaleLowerCase("vi").includes(q)
    );
    tbody.replaceChildren();
    filtered.forEach((item, index) => {
      const tr = document.createElement("tr");
      [String(index + 1), item.name, item.role, item.place].forEach(value => {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    count.textContent = filtered.length + " kết quả";
  };
  search.addEventListener("input", () => render(search.value));
  render();
  // v1: không gửi postMessage vì CMS hiện không có mã tiếp nhận ở trang cha.
})();