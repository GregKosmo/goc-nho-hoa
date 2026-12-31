/* Góc nhỏ chốn cờ Hoa: không phụ thuộc thư viện nào. */
(function () {
  'use strict';

  /* Ngôn ngữ: mặc định tiếng Việt, nhớ lựa chọn của người dùng. */
  let lang = 'vi';
  try { if (localStorage.getItem('gnch.lang') === 'en') lang = 'en'; } catch { /* bỏ qua */ }
  const langListeners = [];
  const onLang = f => langListeners.push(f);

  /* ===================== MẪU EMAIL / COVER LETTER ===================== */
  const TEMPLATES = {
    lor: {
      fields: [
        ['prof', 'Họ của giáo sư', 'Smith'],
        ['name', 'Tên của bạn', 'Thu Pham'],
        ['course', 'Môn đã học', 'BIO 201'],
        ['term', 'Học kỳ', 'Fall 2025'],
        ['memory', 'Điều bạn nhớ / thích ở lớp', 'the unit on gene regulation'],
        ['target', 'Bạn đang nộp vào đâu', 'the MPH program at XYZ University'],
        ['deadline', 'Hạn nộp', 'December 15'],
      ],
      tabs: [
        {
          label: '1 · Xin thư lần đầu',
          tip: 'Gửi trước hạn 3–4 tuần. Đính kèm CV, bảng điểm và một đoạn ngắn về mục tiêu của bạn.',
          text:
`Subject: Letter of recommendation request – {{name}} ({{course}}, {{term}})

Dear Professor {{prof}},

I hope you are doing well. I took your {{course}} class in {{term}}, and I especially enjoyed {{memory}}.

I am applying to {{target}}, and I would be very grateful if you would be willing to write a strong letter of recommendation for me. The deadline is {{deadline}}.

I have attached my resume, transcript, and a short summary of my goals and the work I did in your class, in case they are helpful. I would also be happy to meet or talk by phone if that is easier.

I understand that this is a busy time, so please feel free to let me know if you are unable to write the letter.

Thank you so much for your time and consideration.

Best regards,
{{name}}`,
        },
        {
          label: '2 · Nhắc nhẹ',
          tip: 'Nhắc khoảng 1 tuần trước hạn nếu chưa nghe phản hồi. Ngắn và lịch sự.',
          text:
`Subject: Gentle reminder – recommendation letter due {{deadline}}

Dear Professor {{prof}},

I hope your week is going well. I wanted to send a gentle reminder that my recommendation letter for {{target}} is due on {{deadline}}.

Please let me know if there is anything else I can send you to make this easier. Thank you again for supporting my application.

Best regards,
{{name}}`,
        },
        {
          label: '3 · Cảm ơn & cập nhật',
          tip: 'Đừng quên bước này! Thầy cô sẽ rất vui khi biết kết quả.',
          text:
`Subject: Thank you – and an update

Dear Professor {{prof}},

Thank you so much for writing my letter of recommendation for {{target}}. I truly appreciate the time and care you put into it.

I will let you know how things turn out. Thank you again for your support.

Warm regards,
{{name}}`,
        },
      ],
    },

    prof: {
      fields: [
        ['prof', 'Họ của giáo sư', 'Nguyen'],
        ['name', 'Tên của bạn', 'Thu Pham'],
        ['school', 'Trường / năm học', 'a junior at ABC University'],
        ['major', 'Ngành', 'Biology'],
        ['paper', 'Bài báo / dự án của giáo sư bạn đã đọc', '"Title of the paper" (2025)'],
        ['why', 'Điều bạn thấy thú vị ở đó', 'your approach to using X to study Y'],
        ['skills', 'Kinh nghiệm liên quan', 'a course in statistics and a semester of lab experience'],
      ],
      tabs: [
        {
          label: '1 · Xin vào lab / research',
          tip: 'Đọc ít nhất 1 bài của giáo sư trước khi gửi. Subject rõ ràng, đính kèm CV, tối đa 150–200 chữ.',
          text:
`Subject: Prospective research assistant – {{name}}, {{major}}

Dear Professor {{prof}},

My name is {{name}}, and I am {{school}} majoring in {{major}}. I recently read {{paper}} and was especially interested in {{why}}.

I have {{skills}}, and I am looking for an opportunity to contribute to research in your lab. I would be glad to help with any tasks, from data collection to literature review.

I have attached my resume. Would you have a few minutes to talk about whether there might be a position in your lab this coming semester?

Thank you for your time.

Sincerely,
{{name}}`,
        },
        {
          label: '2 · Gửi lại sau 1–2 tuần',
          tip: 'Giáo sư bận chứ không phải từ chối. Gửi lại một lần, ngắn, đừng làm phiền quá.',
          text:
`Subject: Re: Prospective research assistant – {{name}}

Dear Professor {{prof}},

I wanted to follow up on my email from last week. I remain very interested in your work on {{why}}, and I would be happy to meet at any time that suits you.

Thank you again for your time.

Best regards,
{{name}}`,
        },
      ],
    },

    cover: {
      perTab: true, // chỉ hiện các ô mà mẫu đang mở có dùng
      fields: [
        ['name', 'Tên của bạn', 'Thu Pham'],
        ['company', 'Công ty', 'Acme Health'],
        ['role', 'Vị trí', 'Data Analyst Intern'],
        ['why', 'Điều bạn thích ở công ty', 'your mission to make healthcare more accessible'],
        ['story', 'Một trải nghiệm nổi bật (1 câu)', 'I led a team of four to analyze patient survey data and cut report time by 30%'],
        ['lesson', 'Bài học bạn rút ra từ trải nghiệm đó', 'how to explain data clearly to people outside my field'],
        ['skills', 'Kỹ năng khớp với JD', 'Python, SQL, and clear communication'],
        ['contact', 'Email / số điện thoại', 'you@university.edu'],
        ['interviewer', 'Tên người phỏng vấn', 'Emily'],
        ['topic', 'Điều hai bên đã nói mà bạn thấy hay', 'how your team uses patient data to improve care'],
      ],
      tabs: [
        {
          label: 'Cover letter 3 đoạn',
          tip: 'Giữ trong 1 trang. Thay “why” và “story” bằng chuyện thật của bạn, đó mới là phần người ta nhớ.',
          text:
`Dear Hiring Manager,

I am excited to apply for the {{role}} position at {{company}}. I have long admired {{why}}, and I would love to contribute to that work.

In my recent experience, {{story}}. This taught me {{lesson}}, and I bring {{skills}} to the role. I am also used to learning quickly in new environments, which I developed as an international student.

I would welcome the chance to talk about how I can help {{company}}. Thank you for your time and consideration. I can be reached at {{contact}}.

Sincerely,
{{name}}`,
        },
        {
          label: 'Email cảm ơn sau phỏng vấn',
          tip: 'Gửi trong vòng 24 giờ sau buổi phỏng vấn. Nhắc lại một điều cụ thể hai bên đã nói để họ nhớ ra bạn. Nhiều người phỏng vấn thì gửi riêng từng người.',
          text:
`Subject: Thank you – {{role}} interview

Hi {{interviewer}},

Thank you for taking the time to talk with me about the {{role}} position at {{company}}. I really enjoyed our conversation, especially learning about {{topic}}.

Our conversation made me even more excited about the role, and I believe my experience with {{skills}} would help me contribute to your team.

Please let me know if you need anything else from me. I look forward to hearing from you.

Best regards,
{{name}}
{{contact}}`,
        },
        {
          label: 'Email sau khi bị từ chối',
          tip: 'Gửi trong 1–2 ngày sau khi nhận tin. Lịch sự, ngắn gọn, không hỏi vặn lý do. Mục tiêu là giữ liên lạc và xin một góp ý cho lần sau.',
          text:
`Subject: Thank you – {{role}} at {{company}}

Hi {{interviewer}},

Thank you for letting me know, and for the time you spent with me during the interview process. While I am disappointed, I truly enjoyed learning about {{topic}}.

If you have a moment, I would be grateful for any feedback that could help me improve for future interviews.

I am still very interested in {{company}}, and I would love to be considered for future openings that fit my background. I hope we can stay in touch.

Best regards,
{{name}}
{{contact}}`,
        },
      ],
    },
  };

  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Bản dịch tiếng Anh cho phần giao diện của mẫu ---------- */
  const EN = {
    lor: {
      fields: { prof: "Professor's last name", name: 'Your name', course: 'Course', term: 'Term', memory: 'What you remember / liked about the class', target: 'What you are applying to', deadline: 'Deadline' },
      tabs: [
        ['1 · First request', 'Send 3–4 weeks before the deadline. Attach your resume, transcript, and a short paragraph about your goals.'],
        ['2 · Gentle reminder', 'Remind about 1 week before the deadline if you have not heard back. Short and polite.'],
        ['3 · Thanks & update', "Don't skip this step! Professors love to hear how it turned out."],
      ],
    },
    prof: {
      fields: { prof: "Professor's last name", name: 'Your name', school: 'School / year', major: 'Major', paper: 'Paper / project of theirs you read', why: 'What you found interesting', skills: 'Relevant experience' },
      tabs: [
        ['1 · Ask to join a lab', 'Read at least one of their papers first. Clear subject line, attach your resume, 150–200 words max.'],
        ['2 · Follow up in 1–2 weeks', "Professors are busy, not rejecting you. Follow up once, briefly, without pushing."],
      ],
    },
    cover: {
      fields: { name: 'Your name', company: 'Company', role: 'Role', why: 'What you like about the company', story: 'A standout experience (1 sentence)', lesson: 'What that experience taught you', skills: 'Skills that match the job description', contact: 'Email / phone', interviewer: "Interviewer's name", topic: 'Something you enjoyed discussing' },
      tabs: [
        ['3-paragraph cover letter', 'Keep it to one page. Replace “why” and “story” with your real story; that is the part people remember.'],
        ['Thank-you after an interview', 'Send within 24 hours. Mention one specific thing you discussed so they remember you. If several people interviewed you, write to each one separately.'],
        ['After a rejection', 'Send within 1–2 days of the news. Be polite and brief, and do not argue. The goal is to stay in touch and get feedback for next time.'],
      ],
    },
  };
  const UI = {
    copy: ['Sao chép email', 'Copy email'],
    copied: ['Đã sao chép ✓', 'Copied ✓'],
    copyFail: ['Hãy chọn và copy thủ công nhé', 'Please select and copy manually'],
    eg: ['vd: ', 'e.g. '],
    del: ['Xoá', 'Delete'],
    late: [' (quá hạn)', ' (overdue)'],
    confirm: ['Xoá hết tất cả đơn trong bảng? Không hoàn tác được nha.', 'Delete every application in the tracker? This cannot be undone.'],
    stats: [['Tổng', 'Total'], ['Đã nộp', 'Applied'], ['Phỏng vấn', 'Interviewing'], ['Offer', 'Offers']],
    csv: [['Công ty', 'Vị trí', 'Hạn nộp', 'Trạng thái', 'Link', 'Ghi chú'], ['Company', 'Role', 'Deadline', 'Status', 'Link', 'Notes']],
    title: ['Góc nhỏ chốn cờ Hoa · Mùa tìm việc 2027', 'Góc nhỏ chốn cờ Hoa · Job-hunt season 2027'],
  };
  const u = k => UI[k][lang === 'en' ? 1 : 0];

  function renderTemplate(root) {
    const key = root.dataset.tpl;
    const def = TEMPLATES[key];
    const values = {};
    let active = 0;

    root.innerHTML =
      '<div class="tabs" role="tablist"></div>' +
      '<div class="tpl-body"><div class="fields"></div>' +
      '<div class="out"><p class="tip"></p><pre></pre>' +
      '<button type="button" class="btn copy"></button> <span class="copied" aria-live="polite"></span></div></div>';

    const tabsEl = root.querySelector('.tabs');
    const fieldsEl = root.querySelector('.fields');
    const pre = root.querySelector('pre');
    const tipEl = root.querySelector('.tip');
    const copyBtn = root.querySelector('.copy');
    const copiedEl = root.querySelector('.copied');

    def.tabs.forEach((t, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'tab';
      b.setAttribute('role', 'tab');
      b.addEventListener('click', () => { active = i; update(); });
      tabsEl.appendChild(b);
    });

    const labelSpans = {}, inputs = {};
    def.fields.forEach(([k]) => {
      const l = document.createElement('label');
      const sp = document.createElement('span');
      const inp = document.createElement('input');
      inp.addEventListener('input', () => { values[k] = inp.value.trim(); update(); });
      l.append(sp, inp);
      fieldsEl.appendChild(l);
      labelSpans[k] = sp; inputs[k] = inp;
    });

    const labelOf = k => lang === 'en' ? EN[key].fields[k] : def.fields.find(f => f[0] === k)[1];
    const fill = (text, html) => text.replace(/\{\{(\w+)\}\}/g, (_, k) => {
      const v = values[k];
      if (v) return html ? esc(v) : v;
      return html ? `<span class="ph">[${esc(labelOf(k))}]</span>` : `[${labelOf(k)}]`;
    });

    function update() {
      const t = def.tabs[active];
      def.tabs.forEach((tb, i) => {
        tabsEl.children[i].textContent = lang === 'en' ? EN[key].tabs[i][0] : tb.label;
        tabsEl.children[i].setAttribute('aria-selected', String(i === active));
      });
      def.fields.forEach(([k, , ph]) => { labelSpans[k].textContent = labelOf(k); inputs[k].placeholder = u('eg') + ph; inputs[k].parentElement.style.display = def.perTab && !t.text.includes('{{' + k + '}}') ? 'none' : ''; });
      tipEl.textContent = '💡 ' + (lang === 'en' ? EN[key].tabs[active][1] : t.tip);
      copyBtn.textContent = u('copy');
      // chỉ escape phần chữ tĩnh của mẫu, giá trị người dùng được escape trong fill()
      pre.innerHTML = fill(esc(t.text).replace(/&#39;/g, "'"), true);
    }

    copyBtn.addEventListener('click', async () => {
      const text = fill(def.tabs[active].text, false);
      try { await navigator.clipboard.writeText(text); copiedEl.textContent = u('copied'); }
      catch { copiedEl.textContent = u('copyFail'); }
      setTimeout(() => (copiedEl.textContent = ''), 2500);
    });

    onLang(update);
  }
  document.querySelectorAll('.tpl').forEach(renderTemplate);

  /* ===================== BẢNG THEO DÕI ===================== */
  const KEY = 'gnch.tracker.v1';
  // Giá trị lưu trữ luôn là tiếng Việt (ổn định giữa hai ngôn ngữ); chỉ phần hiển thị được dịch.
  const STATUSES = ['Muốn nộp', 'Đã nộp', 'Phỏng vấn', 'Offer', 'Rớt', 'Không phản hồi'];
  const STATUS_EN = { 'Muốn nộp': 'Want to apply', 'Đã nộp': 'Applied', 'Phỏng vấn': 'Interviewing', 'Offer': 'Offer', 'Rớt': 'Rejected', 'Không phản hồi': 'No response' };
  const sLabel = s => lang === 'en' ? STATUS_EN[s] : s;
  const OPEN = ['Muốn nộp'];
  let rows = [];
  try { rows = JSON.parse(localStorage.getItem(KEY)) || []; } catch { rows = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch { /* chế độ riêng tư */ } };

  const form = document.getElementById('tracker-form');
  const tbody = document.querySelector('#tracker-table tbody');
  const emptyEl = document.getElementById('tracker-empty');
  const statsEl = document.getElementById('stats');

  function safeUrl(x) { try { const p = new URL(x); return /^https?:$/.test(p.protocol) ? p.href : ''; } catch { return ''; } }
  const fmtDate = d => d ? d.split('-').reverse().join('/') : '';

  function buildFormStatus() {
    const sel = form.elements.status;
    const cur = sel.value || STATUSES[0];
    sel.innerHTML = '';
    STATUSES.forEach(s => { const o = document.createElement('option'); o.value = s; o.textContent = sLabel(s); o.selected = s === cur; sel.appendChild(o); });
  }

  function renderTracker() {
    const today = new Date().toISOString().slice(0, 10);
    const sorted = [...rows].sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'));
    tbody.innerHTML = '';
    sorted.forEach(r => {
      const tr = document.createElement('tr');
      const url = safeUrl(r.link);
      const late = r.deadline && r.deadline < today && OPEN.includes(r.status);

      const cOrg = document.createElement('td');
      if (url) { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = r.org; cOrg.appendChild(a); }
      else cOrg.textContent = r.org;

      const cRole = document.createElement('td'); cRole.textContent = r.role || '';
      const cDate = document.createElement('td'); cDate.textContent = fmtDate(r.deadline) + (late ? u('late') : ''); if (late) cDate.className = 'overdue';

      const cStat = document.createElement('td');
      const sel = document.createElement('select');
      STATUSES.forEach(s => { const o = document.createElement('option'); o.value = s; o.textContent = sLabel(s); o.selected = s === r.status; sel.appendChild(o); });
      sel.addEventListener('change', () => { r.status = sel.value; save(); renderTracker(); });
      cStat.appendChild(sel);

      const cNote = document.createElement('td'); cNote.textContent = r.note || '';
      const cDel = document.createElement('td');
      const del = document.createElement('button'); del.className = 'del'; del.type = 'button'; del.title = u('del'); del.textContent = '✕';
      del.addEventListener('click', () => { rows = rows.filter(x => x.id !== r.id); save(); renderTracker(); });
      cDel.appendChild(del);

      tr.append(cOrg, cRole, cDate, cStat, cNote, cDel);
      tbody.appendChild(tr);
    });
    emptyEl.style.display = rows.length ? 'none' : 'block';

    const count = s => rows.filter(r => r.status === s).length;
    const vals = [rows.length, count('Đã nộp'), count('Phỏng vấn'), count('Offer')];
    statsEl.innerHTML = '';
    UI.stats.forEach((pair, i) => {
      const d = document.createElement('div'); d.className = 'stat';
      d.innerHTML = '<b></b><span></span>'; d.firstChild.textContent = vals[i]; d.lastChild.textContent = pair[lang === 'en' ? 1 : 0];
      statsEl.appendChild(d);
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    rows.push({ id: Date.now() + Math.random(), org: f.org.trim(), role: f.role.trim(), deadline: f.deadline, status: f.status, link: f.link.trim(), note: f.note.trim() });
    save(); form.reset(); buildFormStatus(); renderTracker();
  });

  document.getElementById('clear-all').addEventListener('click', () => {
    if (rows.length && confirm(u('confirm'))) { rows = []; save(); renderTracker(); }
  });

  document.getElementById('export-csv').addEventListener('click', () => {
    const cell = v => { v = String(v ?? ''); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    const head = UI.csv[lang === 'en' ? 1 : 0];
    const lines = [head.map(cell).join(',')].concat(rows.map(r => [r.org, r.role, r.deadline, sLabel(r.status), r.link, r.note].map(cell).join(',')));
    const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = lang === 'en' ? 'application-tracker.csv' : 'bang-theo-doi-don.csv';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  onLang(() => { buildFormStatus(); renderTracker(); });

  /* ===================== CV: sửa trực tiếp + in ===================== */
  const sheet = document.getElementById('resume-sheet');
  sheet.setAttribute('contenteditable', 'true');
  sheet.setAttribute('spellcheck', 'false');
  document.getElementById('print-resume').addEventListener('click', () => {
    document.body.classList.add('printing-resume');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-resume'));

  /* ===================== BẬT / TẮT NGÔN NGỮ ===================== */
  function applyLang() {
    document.documentElement.lang = lang;
    document.title = u('title');
    document.querySelectorAll('[data-en]').forEach(el => {
      if (el.dataset.vi === undefined) el.dataset.vi = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.vi;
    });
    document.querySelectorAll('[data-en-placeholder]').forEach(el => {
      if (el.dataset.viPlaceholder === undefined) el.dataset.viPlaceholder = el.placeholder;
      el.placeholder = lang === 'en' ? el.dataset.enPlaceholder : el.dataset.viPlaceholder;
    });
    document.querySelectorAll('.lang-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    langListeners.forEach(f => f());
  }
  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang;
    try { localStorage.setItem('gnch.lang', lang); } catch { /* bỏ qua */ }
    applyLang();
  }));
  applyLang();
})();
