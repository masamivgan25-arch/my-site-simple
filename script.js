// テーマ切替（localStorageに保存）
(function() {
  const themeToggle = document.getElementById('themeToggle');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const saved = localStorage.getItem('theme');
  if ((saved === 'light') || (!saved && prefersLight)) {
    document.documentElement.classList.add('light');
  }
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
})();

// 現在時刻表示（秒更新）
(function tickClock(){
  const el = document.getElementById('clock');
  const now = new Date();
  const pad = (n) => n.toString().padStart(2, '0');
  const s = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ` +
            `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  el.textContent = s;
  setTimeout(tickClock, 1000);
})();

// ミニTodo（localStorage保存）
(function() {
  const form = document.getElementById('todoForm');
  const input = document.getElementById('todoInput');
  const list = document.getElementById('todoList');
  const clearBtn = document.getElementById('clearTodos');
  const KEY = 'mini_todos_v1';

  const render = (items) => {
    list.innerHTML = '';
    items.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'todo-item';
      const left = document.createElement('div');
      left.className = 'left';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = item.done;
      cb.addEventListener('change', () => {
        items[idx].done = cb.checked;
        save(items); render(items);
      });

      const txt = document.createElement('span');
      txt.textContent = item.text;
      if (item.done) txt.style.opacity = 0.6;

      left.appendChild(cb);
      left.appendChild(txt);

      const del = document.createElement('button');
      del.textContent = '削除';
      del.className = 'btn btn-outline';
      del.addEventListener('click', () => {
        items.splice(idx, 1);
        save(items); render(items);
      });

      li.appendChild(left);
      li.appendChild(del);
      list.appendChild(li);
    });
  };

  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) ?? []; }
    catch { return []; }
  };
  const save = (items) => localStorage.setItem(KEY, JSON.stringify(items));

  let items = load();
  render(items);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    items.unshift({ text: v, done: false });
    save(items); render(items);
    input.value = '';
  });

  clearBtn.addEventListener('click', () => {
    items = [];
    save(items); render(items);
  });
})();

// デモ：ボタンでカードをポン
(function() {
  const btn = document.getElementById('pulseBtn');
  const card = btn.closest('.card');
  btn.addEventListener('click', () => {
    card.classList.remove('pulse');
    // リフローしてから再適用
    void card.offsetWidth;
    card.classList.add('pulse');
  });
})();
