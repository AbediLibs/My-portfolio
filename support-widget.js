/* AbediLabs temporary on-site support widget. */
(() => {
  if (window.__alSupportLoaded) return;
  window.__alSupportLoaded = true;

  const API = "https://abedilabs-support.mehrzada9999.workers.dev/api/widget-ticket";
  const EMAIL = "mehrzada9999@gmail.com";
  const css = '#al-support,#al-support *{box-sizing:border-box}#al-support{font-family:Tahoma,Arial,sans-serif;direction:rtl;color:#26334d}#al-support .launch{position:fixed;z-index:99990;right:18px;bottom:18px;width:64px;height:64px;padding:0;border:2px solid #ffffffdd;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#405cf4,#7651ed);color:#fff;box-shadow:0 10px 30px #243d9c66,0 0 0 5px #405cf422;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}#al-support .launch:hover{transform:translateY(-3px);box-shadow:0 14px 34px #243d9c77,0 0 0 7px #405cf422}#al-support .launch svg{width:34px;height:34px;display:block}#al-support .avatar svg{width:28px;height:28px;display:block}#al-support .panel{position:fixed;z-index:99991;right:18px;bottom:76px;width:min(385px,calc(100vw - 24px));height:min(640px,calc(100dvh - 95px));min-height:390px;background:#fff;border:1px solid #e8ebf3;border-radius:22px;box-shadow:0 20px 60px #10264b44;overflow:hidden;display:flex;flex-direction:column;opacity:0;transform:translateY(12px);pointer-events:none;transition:.18s ease}#al-support .panel.open{opacity:1;transform:none;pointer-events:auto}#al-support .head{padding:15px;display:flex;align-items:center;gap:11px;color:#fff;background:linear-gradient(110deg,#3b5cf1,#7150eb)}#al-support .avatar{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#ffffff30;border:2px solid #ffffff70;font-weight:800}#al-support .titles{flex:1;min-width:0}#al-support h2{margin:0;color:#fff;font-size:15px;line-height:1.6}#al-support .sub{margin:2px 0 0;color:#ffffffdc;font-size:11px}#al-support .close{border:1px solid #ffffff55;border-radius:50%;width:33px;height:33px;background:#ffffff22;color:#fff;font-size:21px;cursor:pointer}#al-support .body{flex:1;overflow:auto;padding:14px 12px 10px;background:linear-gradient(#f6f8ff,#fff 60%);scroll-behavior:smooth}#al-support .bubble{width:fit-content;max-width:92%;margin:0 0 10px auto;padding:10px 12px;border:1px solid #e7ebf3;border-radius:15px 15px 5px 15px;background:#fff;color:#3c4964;box-shadow:0 3px 12px #17284d0b;font-size:12px;line-height:1.95;white-space:pre-wrap;overflow-wrap:anywhere}#al-support .bubble.user{margin-left:auto;margin-right:0;background:linear-gradient(130deg,#405cf4,#6250ef);border-color:transparent;color:#fff;border-radius:15px 15px 15px 5px}#al-support .quick-title{margin:3px 2px 8px;color:#77839a;font-size:11px}#al-support .quick{display:grid;gap:7px;margin-bottom:12px}#al-support .quick button{width:100%;padding:9px 11px;border:0;border-radius:11px;background:linear-gradient(110deg,#405cf4,#6250ef);color:#fff;text-align:right;font:600 12px/1.8 Tahoma;cursor:pointer}#al-support .formcard{margin:10px 0 12px;padding:12px;border:1px solid #e6eaf2;border-radius:16px;background:#fff;box-shadow:0 5px 18px #17284d0c}#al-support .formcard h3{margin:0 0 9px;font-size:13px;color:#27334c}#al-support .field{display:block;width:100%;margin:0 0 8px;padding:10px;border:1px solid #dfe5f0;border-radius:9px;background:#fff;color:#25304a;font:12px Tahoma;outline:none}#al-support .field:focus{border-color:#6578f4;box-shadow:0 0 0 3px #405cf41a}#al-support textarea.field{min-height:78px;resize:vertical;line-height:1.8}#al-support .submit{width:100%;padding:10px;border:0;border-radius:10px;background:linear-gradient(110deg,#405cf4,#6250ef);color:#fff;font:700 12px Tahoma;cursor:pointer}#al-support .submit:disabled{opacity:.6;cursor:wait}#al-support .status{min-height:17px;margin:7px 0 0;color:#7a849a;font-size:10px;line-height:1.7}#al-support .status.err{color:#bd3449}#al-support .status.ok{color:#16835a}#al-support .hp{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important}#al-support .compose{display:flex;gap:7px;padding:10px;border-top:1px solid #edf0f6;background:#fff}#al-support .compose input{flex:1;min-width:0;height:41px;padding:0 11px;border:1px solid #e0e6f0;border-radius:11px;background:#fafbff;color:#25304a;font:12px Tahoma;outline:none}#al-support .compose button{width:43px;flex:none;border:0;border-radius:11px;background:#405cf4;color:#fff;font-size:18px;cursor:pointer}#al-support .foot{margin:0;padding:0 8px 8px;background:#fff;text-align:center;color:#98a1b1;font-size:9px}@media(max-width:520px){#al-support .launch{right:12px;bottom:12px}#al-support .panel{right:9px;bottom:68px;width:calc(100vw - 18px);height:min(74dvh,680px);min-height:380px}}@media(prefers-reduced-motion:reduce){#al-support .panel{transition:none}#al-support .body{scroll-behavior:auto}}';
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.id = "al-support";
  root.innerHTML = '<button class="launch" type="button" aria-label="باز کردن پشتیبانی AbediLabs" title="پشتیبانی AbediLabs" aria-expanded="false"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M32 5v8" stroke="white" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="5" r="3" fill="#bff8ff"/><rect x="10" y="17" width="44" height="36" rx="13" fill="#fff" stroke="#dce8ff" stroke-width="2"/><rect x="16" y="23" width="32" height="23" rx="8" fill="#15264b"/><circle cx="25" cy="34" r="4" fill="#20d7f5"/><circle cx="39" cy="34" r="4" fill="#20d7f5"/><path d="M25 42q7 6 14 0" fill="none" stroke="#9eafff" stroke-width="2.8" stroke-linecap="round"/><path d="M5 31h5M54 31h5" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M22 56v3m20-3v3" stroke="white" stroke-width="3" stroke-linecap="round"/></svg></button><section class="panel" role="dialog" aria-label="پشتیبانی AbediLabs" aria-hidden="true"><header class="head"><div class="avatar" aria-hidden="true"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M32 5v8" stroke="white" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="5" r="3" fill="#bff8ff"/><rect x="10" y="17" width="44" height="36" rx="13" fill="#fff" stroke="#dce8ff" stroke-width="2"/><rect x="16" y="23" width="32" height="23" rx="8" fill="#15264b"/><circle cx="25" cy="34" r="4" fill="#20d7f5"/><circle cx="39" cy="34" r="4" fill="#20d7f5"/><path d="M25 42q7 6 14 0" fill="none" stroke="#9eafff" stroke-width="2.8" stroke-linecap="round"/><path d="M5 31h5M54 31h5" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M22 56v3m20-3v3" stroke="white" stroke-width="3" stroke-linecap="round"/></svg></div><div class="titles"><h2>پشتیبانی AbediLabs</h2><p class="sub">پاسخ به پرسش‌های رایج و ثبت درخواست</p></div><button class="close" type="button" aria-label="بستن">×</button></header><div class="body"><div class="transcript"><div class="bubble">سلام! خوش آمدی 🌱\nموضوعت را از گزینه‌های زیر انتخاب کن یا پیام خودت را بنویس تا فرم درخواست را باز کنم.</div></div><p class="quick-title">پرسش‌های پرتکرار</p><div class="quick"></div></div><form class="compose"><input maxlength="500" placeholder="پیامت را بنویس..." aria-label="متن پیام"><button type="submit" aria-label="ثبت پیام">➤</button></form><p class="foot">درخواست‌ها در سامانه پشتیبانی سایت ثبت می‌شوند.</p></section>';
  document.body.appendChild(root);

  const panel = root.querySelector(".panel");
  const launcher = root.querySelector(".launch");
  const body = root.querySelector(".body");
  const transcript = root.querySelector(".transcript");
  const quick = root.querySelector(".quick");
  const compose = root.querySelector(".compose");
  const composeInput = compose.querySelector("input");

  function addBubble(text, user = false) {
    const node = document.createElement("div");
    node.className = "bubble" + (user ? " user" : "");
    node.textContent = text;
    transcript.appendChild(node);
    body.scrollTop = body.scrollHeight;
  }

  function showForm(prefill = "") {
    root.querySelector(".formcard")?.remove();
    const form = document.createElement("form");
    form.className = "formcard";
    form.innerHTML = '<h3>ثبت درخواست پشتیبانی</h3><label class="hp">این قسمت را خالی بگذارید<input name="website" tabindex="-1" autocomplete="off"></label><input class="field" name="name" maxlength="80" placeholder="نام شما" autocomplete="name" required><input class="field" name="contact" maxlength="160" placeholder="شماره موبایل یا ایمیل برای پاسخ" autocomplete="email" required><textarea class="field" name="message" maxlength="2000" placeholder="توضیح درخواست یا مشکل شما..." required></textarea><button class="submit" type="submit">ثبت درخواست</button><p class="status">درخواست در پایگاه پشتیبانی سایت ذخیره می‌شود؛ پاسخ فوری تضمین نمی‌شود.</p>';
    body.insertBefore(form, quick);
    form.querySelector('[name="message"]').value = prefill;
    form.addEventListener("submit", submitTicket);
    body.scrollTop = body.scrollHeight;
  }

  async function submitTicket(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector(".submit");
    const status = form.querySelector(".status");
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      contact: String(data.get("contact") || "").trim(),
      message: String(data.get("message") || "").trim(),
      website: String(data.get("website") || "")
    };
    if (!payload.name || !payload.contact || payload.message.length < 5) {
      status.textContent = "نام، راه تماس و متن درخواست را کامل وارد کن.";
      status.className = "status err";
      return;
    }
    button.disabled = true;
    button.textContent = "در حال ثبت...";
    status.textContent = "در حال ارسال درخواست...";
    status.className = "status";
    try {
      const response = await fetch(API, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "ثبت درخواست انجام نشد.");
      status.textContent = "درخواست ثبت شد. کد پیگیری: " + (result.ticketId || "ثبت‌شده");
      status.className = "status ok";
      form.reset();
      button.textContent = "ثبت شد";
      addBubble("درخواستت با موفقیت ثبت شد ✅ کد پیگیری: " + (result.ticketId || "ثبت‌شده"));
    } catch (error) {
      status.textContent = error.message || "ارتباط با سامانه برقرار نشد.";
      status.className = "status err";
      addBubble("اگر ثبت آنلاین انجام نشد، می‌توانی از طریق ایمیل پیام بدهی: " + EMAIL);
      button.disabled = false;
      button.textContent = "ثبت درخواست";
    }
  }

  const faqs = [
    ["چطور سفارش طراحی سایت ثبت کنم؟", "نوع سایت، هدف و امکانات موردنیازت را در فرم درخواست بنویس. بعد از بررسی، برای هماهنگی با تو تماس می‌گیرم.", true],
    ["هزینه طراحی سایت چطور مشخص می‌شود؟", "هزینه به نوع سایت و امکانات موردنیاز بستگی دارد. برای برآورد دقیق، توضیحات پروژه‌ات را بفرست.", true],
    ["نمونه‌کارها را از کجا ببینم؟", "نمونه‌کارها در بخش پروژه‌های سایت قرار دارند.", false],
    ["می‌خواهم با پشتیبان انسانی صحبت کنم", "فرم زیر را تکمیل کن تا درخواستت در پایگاه پشتیبانی سایت ثبت شود. پاسخ فوری تضمین نمی‌شود.", true]
  ];
  faqs.forEach(([question, answer, formNeeded]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = question;
    button.addEventListener("click", () => {
      addBubble(question, true);
      addBubble(answer);
      if (formNeeded) showForm(question.includes("سفارش") ? "می‌خواهم درباره سفارش طراحی سایت مشاوره بگیرم." : question.includes("انسانی") ? "درخواست صحبت با پشتیبان انسانی دارم." : "");
      else addBubble("برای دیدن پروژه‌ها از بخش پروژه‌های سایت استفاده کن.", false);
    });
    quick.appendChild(button);
  });

  compose.addEventListener("submit", event => {
    event.preventDefault();
    const text = composeInput.value.trim();
    if (!text) return;
    addBubble(text, true);
    composeInput.value = "";
    addBubble("برای ثبت و پیگیری درخواستت، لطفاً فرم کوتاه زیر را تکمیل کن.");
    showForm(text);
  });

  launcher.addEventListener("click", () => {
    const open = panel.classList.toggle("open");
    panel.setAttribute("aria-hidden", String(!open));
    launcher.setAttribute("aria-expanded", String(open));
    if (open) composeInput.focus();
  });
  root.querySelector(".close").addEventListener("click", () => {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && panel.classList.contains("open")) {
      panel.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
      launcher.setAttribute("aria-expanded", "false");
    }
  });
})();