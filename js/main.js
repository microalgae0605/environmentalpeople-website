/* 환경을 생각하는 사람들 — 화면 동작 (모든 페이지 공용)
   내용은 js/data.js 에서 바꿉니다. 각 부분은 그 자리가 있는 페이지에서만 그려집니다. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const has = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const H = EP.history;
  const latest = H[0], first = H[H.length - 1];
  const partnersTotal = EP.partners.mou.length + EP.partners.coop.length + EP.partners.support.length;

  const photo = (p, lazy = true) => `
    <figure class="ph">
      <div class="ph__img"><img src="${p.src}" alt="${esc(p.cap)}" ${lazy ? 'loading="lazy"' : ""} decoding="async" /></div>
      <figcaption><time>${p.ym}</time>${esc(p.cap)}</figcaption>
    </figure>`;

  const cats = [
    ["교육 & 공론", "#2f6b45"], ["기타 활동", "#9bb48c"], ["회의", "#c2cbbd"],
    ["정책 & 입법", "#2b6b99"], ["봉사 & 실천", "#c9962a"], ["연구", "#7a5a9a"],
  ].map(([c, col]) => ({ c, col, n: H.filter((h) => h.cat === c).length }));

  /* ---------- 공통: 링크 · 연도 ---------- */
  $$("[data-link]").forEach((a) => { const u = EP.links[a.dataset.link]; if (u) a.href = u; });
  if (has("mailText")) $("#mailText").textContent = EP.links.email.replace("mailto:", "");
  if (has("year")) $("#year").textContent = new Date().getFullYear();

  /* ---------- 홈 ---------- */
  if (has("heroPhotos")) {
    $("#heroPhotos").innerHTML = EP.photos.hero.map((p, i) => photo(p, i > 0)).join("");
    $("#since").innerHTML =
      `${first.y}년 ${first.m}월 서울청년정책네트워크에서 처음 모였습니다. ` +
      `그 뒤 ${latest.y}년 ${latest.m}월까지 <b>활동 ${H.length}건</b>을 기록했고, ` +
      `<b>기관 ${partnersTotal}곳</b>과 함께했습니다. 지금 정회원은 ${EP.manualStats.members}명입니다.`;
  }
  if (has("homeAreas")) {
    $("#homeAreas").innerHTML = EP.projectGroups.map((g) => `
      <div class="area">
        <h3>${g.area}</h3>
        <p>${esc(g.summary)}</p>
        <p class="area__items">${g.items.filter((it) => it.status !== "마침").map((it) => esc(it.t)).join(", ")}</p>
      </div>`).join("");
  }
  if (has("homeWins")) {
    const wins = EP.highlights.flatMap((g) => g.items.map(([d, t]) => ({ d, t })))
      .sort((a, b) => b.d.localeCompare(a.d)).slice(0, 5);
    $("#homeWins").innerHTML = wins.map((w) => `<li><time>${w.d}</time><span>${esc(w.t)}</span></li>`).join("");
  }
  if (has("homeRecent")) {
    // 최근 성과와 겹치는 '선정' 소식과 내부 회의는 빼고 보여줍니다.
    $("#homeRecent").innerHTML = H.filter((h) => h.cat !== "회의" && !/선정/.test(h.title)).slice(0, 5).map((h) => `<li><time>${h.y}.${String(h.m).padStart(2, "0")}</time><span>${esc(h.title)}</span></li>`).join("");
  }

  /* ---------- 소개 ---------- */
  if (has("steps")) {
    $("#steps").innerHTML = EP.rgai.map((r) => `
      <li class="step">
        <span class="step__key" aria-hidden="true">${r.key}</span>
        <div>
          <h3>${r.ko}<small>${r.en}</small></h3>
          <p>${esc(r.say)}</p>
          <p class="step__ex">${r.ex.map(esc).join(", ")}</p>
        </div>
      </li>`).join("");
  }
  if (has("leaders")) {
    $("#leaders").innerHTML = EP.leaders.map((l) => `
      <article class="leader">
        <h3>${esc(l.n)}<small>${l.area}</small></h3>
        <p class="leader__role">${esc(l.role)}</p>
        <blockquote>${esc(l.q)}</blockquote>
      </article>`).join("");
    $("#members").innerHTML = EP.talents.map((t) => `<b>${esc(t.n)}</b> ${t.tags.slice(0, 2).map(esc).join(", ")}`).join("<br />");
  }
  if (has("mou")) {
    const withPhoto = EP.partners.mou.filter((p) => p.photo);
    const noPhoto = EP.partners.mou.filter((p) => !p.photo);
    $("#mou").innerHTML = withPhoto.map((p) => `
      <article class="mou__item">
        <div class="ph__img"><img src="${p.photo}" alt="${esc(p.n)} 업무협약식" loading="lazy" /></div>
        <time>${p.y} 업무협약</time>
        <b>${esc(p.n)}</b>
        <p>${esc(p.d)}</p>
      </article>`).join("");
    if (noPhoto.length) {
      $("#mou").insertAdjacentHTML("afterend", `<p class="mou__more">${noPhoto.map((p) => `${p.y}에는 <b>${esc(p.n)}</b>와 협약을 맺었습니다. ${esc(p.d)}`).join(" ")}</p>`);
    }
    const orgs = (arr) => arr.map((o) => `<li><b>${esc(o.n)}</b><span>${esc(o.d)}</span></li>`).join("");
    $("#coop").innerHTML = orgs(EP.partners.coop);
    $("#support").innerHTML = orgs(EP.partners.support);
  }

  /* ---------- 하는 일 ---------- */
  if (has("projects")) {
    $("#workPhotos").innerHTML = EP.photos.work.map((p) => photo(p)).join("");
    const stateText = { 준비: "준비 중", 마침: "마침" };
    $("#projects").innerHTML = EP.projectGroups.map((g) => `
      <div class="pgroup">
        <h3>${g.area}</h3>
        ${g.items.map((it) => `
          <div class="pitem">
            <b>${esc(it.t)}${stateText[it.status] ? `<small>${stateText[it.status]}</small>` : ""}</b>
            <p>${esc(it.d)}</p>
          </div>`).join("")}
      </div>`).join("");
  }
  if (has("gallery")) {
    const gal = $("#gallery");
    gal.innerHTML = EP.photos.gallery.map((p) => photo(p)).join("");
    const step = () => (gal.querySelector(".ph")?.offsetWidth || 300) + 12;
    const go = (dir) => gal.scrollBy({ left: dir * step(), behavior: still ? "auto" : "smooth" });
    $("#galPrev").addEventListener("click", () => go(-1));
    $("#galNext").addEventListener("click", () => go(1));
    gal.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
  }

  /* ---------- 성과 ---------- */
  if (has("impactSummary")) {
    const count = (re) => H.filter((h) => re.test(h.title)).length;
    const policy = H.filter((h) => h.cat === "정책 & 입법").length;
    $("#impactSummary").innerHTML =
      `공모 · 지원사업에 <b>${count(/선정/)}번</b> 선정되었고, 기후프레스크 워크숍을 열거나 진행을 맡은 기록이 <b>${count(/기후\s?프레스크/)}건</b>입니다. ` +
      `서울청년정책네트워크와 시민참여예산 같은 정책 · 입법 활동은 <b>${policy}건</b>입니다.`;
    $("#impactNote").textContent = `${first.y}년 ${first.m}월부터 ${latest.y}년 ${latest.m}월까지의 활동 기록을 바탕으로 정리했습니다.`;
    $("#mixTitle").textContent = `기록 ${H.length}건은 이렇게 나뉩니다`;
    $("#mixbar").innerHTML = cats.map((x) => `<i style="background:${x.col};width:${(x.n / H.length) * 100}%"></i>`).join("");
    $("#mixbar").setAttribute("aria-label", cats.map((x) => `${x.c} ${x.n}건`).join(", "));
    $("#mixlegend").innerHTML = cats.map((x) => `<li><i style="background:${x.col}"></i>${x.c}<b>${x.n}</b></li>`).join("");
    $("#wins").innerHTML = EP.highlights.map((g) => `
      <div class="win"><h3>${g.group}</h3>
        <ul>${g.items.map(([d, t]) => `<li><time>${d}</time>${esc(t)}</li>`).join("")}</ul></div>`).join("");
  }

  /* ---------- 활동 기록 ---------- */
  if (has("logList")) {
    $("#recordSub").textContent = `${H.length}건, ${latest.y}년 ${latest.m}월까지`;
    $("#milestones").innerHTML = EP.milestones.map((m) => `<li><time>${m.ym.replace("-", ".")}</time><b>${esc(m.t)}</b> ${esc(m.d)}</li>`).join("");
    const years = [...new Set(H.map((h) => h.y))].sort().reverse();
    const st = { y: "전체", c: "전체", q: "", shown: 30 };
    $("#yearTabs").innerHTML = ["전체", ...years].map((y) => {
      const n = y === "전체" ? H.length : H.filter((h) => h.y === y).length;
      return `<button class="tab" role="tab" type="button" aria-selected="${y === "전체"}" data-y="${y}">${y}<span class="n">${n}</span></button>`;
    }).join("");
    $("#catSelect").innerHTML = ["전체", ...cats.map((x) => x.c)].map((c) => `<option value="${c}">${c === "전체" ? "모든 분류" : c}</option>`).join("");

    const renderLog = () => {
      const q = st.q.trim().toLowerCase();
      const list = H.filter((h) => (st.y === "전체" || h.y === st.y) && (st.c === "전체" || h.cat === st.c) && (!q || h.title.toLowerCase().includes(q)));
      $("#logCount").textContent = `${list.length}건`;
      const view = list.slice(0, st.shown);
      const qe = esc(st.q.trim()).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const mark = (t) => (q ? esc(t).replace(new RegExp(qe, "gi"), (m) => `<mark>${m}</mark>`) : esc(t));
      let html = "", last = "";
      view.forEach((h) => {
        if (h.ym !== last) { html += `<li class="log__month">${h.y}년 ${h.m}월</li>`; last = h.ym; }
        html += `<li class="log__item"><span>${h.cat}</span><div>${mark(h.title)}</div></li>`;
      });
      $("#logList").innerHTML = html || `<li class="log__empty">맞는 기록이 없습니다.</li>`;
      $("#logMore").hidden = list.length <= st.shown;
      $("#logMore").textContent = `${list.length - view.length}건 더 보기`;
    };
    $("#yearTabs").addEventListener("click", (e) => {
      const b = e.target.closest(".tab"); if (!b) return;
      st.y = b.dataset.y; st.shown = 30;
      $$("#yearTabs .tab").forEach((t) => t.setAttribute("aria-selected", t === b));
      renderLog();
    });
    $("#catSelect").addEventListener("change", (e) => { st.c = e.target.value; st.shown = 30; renderLog(); });
    let tq;
    $("#logSearch").addEventListener("input", (e) => { clearTimeout(tq); tq = setTimeout(() => { st.q = e.target.value; st.shown = 30; renderLog(); }, 150); });
    $("#logMore").addEventListener("click", () => { st.shown += 30; renderLog(); });
    renderLog();
  }

  /* ---------- 어두운 화면 ---------- */
  const themeBtn = $("#themeBtn"), root = document.documentElement;
  const paintTheme = () => {
    const dark = root.dataset.theme === "dark";
    themeBtn.setAttribute("aria-label", dark ? "밝은 화면으로 바꾸기" : "어두운 화면으로 바꾸기");
    $('meta[name="theme-color"]').setAttribute("content", dark ? "#121914" : "#1f5130");
  };
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("ep-theme", root.dataset.theme); } catch (e) {}
    paintTheme();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (e) => {
    try { if (localStorage.getItem("ep-theme")) return; } catch (err) {}
    root.dataset.theme = e.matches ? "dark" : "light"; paintTheme();
  });
  paintTheme();

  /* ---------- 메뉴 (휴대폰) ---------- */
  const toggle = $("#navToggle"), links = $("#navLinks");
  const setMenu = (open) => { toggle.setAttribute("aria-expanded", open); links.classList.toggle("open", open); toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기"); };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
})();
