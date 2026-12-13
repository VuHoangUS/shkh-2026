/*!
 * Nút 9 chấm (chuyển ứng dụng) + nút tài khoản của Cổng Khoa học – Đào tạo, Viện ARiHA.
 * Một tệp dùng chung cho các trang tra cứu (Sinh hoạt khoa học, CME): tự chèn giao diện, không cần thư viện.
 * Dùng: <script src="ung-dung-ariha.js" data-dang-mo="hoi-thao|cme" defer></script>
 * Trang này không có đăng nhập riêng nên nút tài khoản dẫn về NCCCS (https://nckh.bvtn.edu.vn) để đăng nhập.
 */
(function () {
  "use strict";
  if (window.__ungDungAriha) return;
  window.__ungDungAriha = true;

  var GOC = "https://nckh.bvtn.edu.vn";
  var DANG_MO = (document.currentScript && document.currentScript.getAttribute("data-dang-mo")) || "";
  var ICON = {
    chamLuoi: "M72,60A12,12,0,1,1,60,48,12,12,0,0,1,72,60Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,128,48Zm68,24a12,12,0,1,0-12-12A12,12,0,0,0,196,72ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Zm68,0a12,12,0,1,0,12,12A12,12,0,0,0,128,116Zm68,0a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,184a12,12,0,1,0,12,12A12,12,0,0,0,60,184Zm68,0a12,12,0,1,0,12,12A12,12,0,0,0,128,184Zm68,0a12,12,0,1,0,12,12A12,12,0,0,0,196,184Z",
    nha: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z",
    binh: "M221.69,199.77,160,96.92V40h8a8,8,0,0,0,0-16H88a8,8,0,0,0,0,16h8V96.92L34.31,199.77A16,16,0,0,0,48,224H208a16,16,0,0,0,13.72-24.23ZM110.86,103.25A7.93,7.93,0,0,0,112,99.14V40h32V99.14a7.93,7.93,0,0,0,1.14,4.11L183.36,167c-12,2.37-29.07,1.37-51.75-10.11-15.91-8.05-31.05-12.32-45.22-12.81ZM48,208l28.54-47.58c14.25-1.74,30.31,1.85,47.82,10.72,19,9.61,35,12.88,48,12.88a69.89,69.89,0,0,0,19.55-2.7L208,208Z",
    huyChuong: "M216,96A88,88,0,1,0,72,163.83V240a8,8,0,0,0,11.58,7.16L128,225l44.43,22.21A8.07,8.07,0,0,0,176,248a8,8,0,0,0,8-8V163.83A87.85,87.85,0,0,0,216,96ZM56,96a72,72,0,1,1,72,72A72.08,72.08,0,0,1,56,96ZM168,227.06l-36.43-18.21a8,8,0,0,0-7.16,0L88,227.06V174.37a87.89,87.89,0,0,0,80,0ZM128,152A56,56,0,1,0,72,96,56.06,56.06,0,0,0,128,152Zm0-96A40,40,0,1,1,88,96,40,40,0,0,1,128,56Z",
    hoiThao: "M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,136H40V56H216V176ZM104,120v24a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm32-16v40a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32-16v56a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Z",
    muTotNghiep: "M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z",
    nguoi: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z",
    thongTin: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z",
    banhRang: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z",
    tinNhan: "M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z",
    khoa: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z",
    dangNhap: "M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"
  };
  // Giống lưới 3×3 trong NCCCS (web/src/lib/chuyenUngDung.ts). Ô cần đăng nhập có ổ khoá.
  var MUC = [
    { ma: "tai-khoan", ten: "Tài khoản", href: GOC + "/ho-so", icon: "nguoi", khoa: true },
    { ma: "cong", ten: "Trang chủ", href: GOC + "/", icon: "nha" },
    { ma: "co-so", ten: "Cấp cơ sở", href: GOC + "/trang-chu", icon: "binh", khoa: true },
    { ma: "cac-cap", ten: "Đề tài các cấp", href: GOC + "/de-tai-cac-cap", icon: "huyChuong", khoa: true },
    { ma: "hoi-thao", ten: "Sinh hoạt khoa học", href: "https://vuhoangus.github.io/shkh-2026/", icon: "hoiThao" },
    { ma: "cme", ten: "CME", href: "https://cme.ariha.org.vn/", icon: "muTotNghiep" },
    { ma: "huong-dan", ten: "Hướng dẫn", href: GOC + "/huong-dan", icon: "thongTin", khoa: true },
    { ma: "cai-dat", ten: "Cài đặt", href: GOC + "/cai-dat", icon: "banhRang", khoa: true },
    { ma: "gop-y", ten: "Góp ý", href: GOC + "/gop-y", icon: "tinNhan", khoa: true }
  ];

  var svg = function (ten, co) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="' + co + '" height="' + co + '" fill="currentColor" aria-hidden="true" focusable="false"><path d="' + ICON[ten] + '"/></svg>';
  };

  var css = [
    ".ua-bo{position:fixed;top:10px;right:12px;z-index:2000;display:flex;align-items:center;gap:4px;font-family:'Be Vietnam Pro','Segoe UI',Roboto,Arial,sans-serif;font-size:15px;line-height:1.4}",
    ".ua-o{position:relative}",
    ".ua-nut{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.94);color:#0f3d66;cursor:pointer;box-shadow:0 1px 6px rgba(15,61,102,.25);transition:background .15s,transform .15s}",
    ".ua-nut:hover{background:#eaf2fa}.ua-nut:active{transform:scale(.94)}.ua-nut[aria-expanded=true]{background:#cfe2f3}",
    ".ua-nut:focus-visible,.ua-mo:focus-visible,.ua-btn:focus-visible{outline:3px solid #2a9df4;outline-offset:2px}",
    ".ua-bang{position:absolute;top:calc(100% + 6px);right:0;background:#fff;border:1px solid #dbe1e8;border-radius:20px;box-shadow:0 12px 32px rgba(15,61,102,.22);color:#1f2937;animation:ua-hien .15s ease-out}",
    "@keyframes ua-hien{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}",
    ".ua-luoi{width:min(336px,calc(100vw - 16px));padding:12px;box-sizing:border-box}",
    ".ua-luoi ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}",
    ".ua-mo{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:92px;padding:12px 4px 8px;border-radius:14px;color:#374151;text-align:center;text-decoration:none}",
    ".ua-mo:hover,.ua-mo.ua-dang{background:#eaf2fa}.ua-mo.ua-dang{color:#0f3d66}",
    ".ua-bieu{position:relative;display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:#eaf2fa;color:#0f3d66}",
    ".ua-ten{font-size:13px;font-weight:600;line-height:1.25}",
    ".ua-khoa{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#fff;border:1px solid #dbe1e8;color:#6b7280}",
    ".ua-tk{width:min(320px,calc(100vw - 16px));padding:20px 20px 16px;box-sizing:border-box;text-align:center}",
    ".ua-tk b{display:block;margin-top:8px;font-size:17px}.ua-tk p{margin:6px 0 12px;color:#4b5563;font-size:14px}",
    ".ua-btn{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 14px;border-radius:12px;font-weight:700;text-decoration:none;box-sizing:border-box}",
    ".ua-btn.ua-chinh{background:#1a5b96;color:#fff}.ua-btn.ua-chinh:hover{background:#0f3d66}",
    ".ua-btn.ua-phu{margin-top:6px;color:#1a5b96;font-weight:600}.ua-btn.ua-phu:hover{background:#eaf2fa}",
    ".ua-anh{display:grid;place-items:center;width:72px;height:72px;margin:0 auto;border-radius:50%;background:#eaf2fa;color:#0f3d66}",
    "@media (max-width:600px){.ua-bo,.ua-o{position:static}.ua-bo{position:fixed}.ua-bang{position:fixed;left:8px;right:8px;top:62px;width:auto}.ua-luoi,.ua-tk{width:auto}}",
    "@media (max-width:820px){body{padding-top:56px}}",
    "@media (prefers-reduced-motion:reduce){.ua-bang{animation:none}}"
  ].join("");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var bo = document.createElement("div");
  bo.className = "ua-bo";
  var luoiHtml = MUC.map(function (m) {
    return '<li><a class="ua-mo' + (m.ma === DANG_MO ? " ua-dang" : "") + '" href="' + m.href + '"' + (m.ma === DANG_MO ? ' aria-current="page"' : "") + ">" +
      '<span class="ua-bieu">' + svg(m.icon, 28) + (m.khoa ? '<span class="ua-khoa" aria-hidden="true">' + svg("khoa", 12) + "</span>" : "") + "</span>" +
      '<span class="ua-ten">' + m.ten + "</span>" + (m.khoa ? '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"> (cần đăng nhập)</span>' : "") + "</a></li>";
  }).join("");
  bo.innerHTML =
    '<div class="ua-o"><button type="button" class="ua-nut" data-noi="luoi" aria-label="Các ứng dụng của Viện ARiHA" aria-haspopup="true" aria-expanded="false" aria-controls="ua-luoi" title="Các ứng dụng">' + svg("chamLuoi", 24) + "</button>" +
    '<div class="ua-bang ua-luoi" id="ua-luoi" role="group" aria-label="Các ứng dụng" hidden><ul>' + luoiHtml + "</ul></div></div>" +
    '<div class="ua-o"><button type="button" class="ua-nut" data-noi="tk" aria-label="Tài khoản — đăng nhập" aria-haspopup="true" aria-expanded="false" aria-controls="ua-tk" title="Tài khoản">' + svg("nguoi", 24) + "</button>" +
    '<div class="ua-bang ua-tk" id="ua-tk" role="group" aria-label="Tài khoản" hidden><div class="ua-anh">' + svg("nguoi", 40) + "</div><b>Chưa đăng nhập</b>" +
    "<p>Đăng nhập tài khoản NCCCS để vào Cấp cơ sở, Đề tài các cấp và xem hồ sơ của bạn. Trang tra cứu này dùng được không cần đăng nhập.</p>" +
    '<a class="ua-btn ua-chinh" href="' + GOC + '/dang-nhap">' + svg("dangNhap", 18) + " Đăng nhập</a>" +
    '<a class="ua-btn ua-phu" href="' + GOC + '/">Về Cổng ứng dụng</a></div></div>';
  document.body.appendChild(bo);

  var nut = bo.querySelectorAll(".ua-nut");
  function dong(traLaiTieuDiem) {
    for (var i = 0; i < nut.length; i++) {
      var b = nut[i];
      if (b.getAttribute("aria-expanded") === "true" && traLaiTieuDiem) b.focus();
      b.setAttribute("aria-expanded", "false");
      document.getElementById(b.getAttribute("aria-controls")).hidden = true;
    }
  }
  for (var i = 0; i < nut.length; i++) {
    nut[i].addEventListener("click", function (e) {
      var b = e.currentTarget, mo = b.getAttribute("aria-expanded") === "true";
      dong(false);
      if (!mo) {
        b.setAttribute("aria-expanded", "true");
        document.getElementById(b.getAttribute("aria-controls")).hidden = false;
      }
    });
  }
  document.addEventListener("pointerdown", function (e) { if (!bo.contains(e.target)) dong(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") dong(true); });
})();
