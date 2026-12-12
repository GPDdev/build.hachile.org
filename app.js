import { projects, stages, status } from './projects.js';
import { icon, sprite } from './art.js';

const el = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const english = params.get('lang') === 'en';
const pick = (zh, en) => english ? en : zh;
const label = pair => pick(...pair);
const text = {
  skip: pick('跳到项目内容', 'Skip to projects'),
  home: pick('个人主页', 'Home'),
  portfolio: pick('项目作品集', 'Portfolio'),
  directory: pick('站点目录', 'Directory'),
  board: pick('项目看板', 'Projects'),
  roadmap: pick('路线图', 'Roadmap'),
  updates: pick('更新日志', 'Changelog'),
  all: pick('全部项目', 'All projects'),
  building: pick('开发中', 'In development'),
  testing: pick('邀请测试', 'Testing'),
  shipped: pick('已上线', 'Released'),
  test: pick('参与测试', 'Join testing'),
  feedback: pick('提出建议', 'Share an idea'),
  report: pick('反馈结果', 'Send feedback'),
  try: pick('打开项目', 'Open project'),
  progress: pick('里程碑', 'Milestones'),
  search: pick('搜索项目', 'Search projects'),
  grid: pick('网格视图', 'Grid view'),
  list: pick('列表视图', 'List view'),
  next: pick('下一步', 'Up next'),
  latest: pick('已完成', 'Completed'),
  close: pick('关闭', 'Close')
};

const pages = {
  board: [pick('项目开发看板', 'Project board'), pick('跟进开发进度，查看后续计划，抢先体验新功能。', 'Follow my projects, see what comes next and try new features.')],
  roadmap: [pick('开发路线图', 'Roadmap'), pick('查看各个项目接下来要做的事，以及已经交付的功能。', 'See the next steps for each project and what has already shipped.')],
  updates: [text.updates, pick('按时间回看功能上线、版本发布和体验改进。', 'A timeline of new features, releases and improvements.')],
  testing: [text.test, pick('挑一个任务，打开项目试一试，再把结果告诉我。', 'Pick a task, try it on the project site and let me know how it went.')]
};
const nav = { board: 'board', roadmap: 'map', updates: 'history' };
const lookup = id => projects.find(item => item.id === id);
const site = project => `https://${project.id}.hachile.org/${project.path || ''}`;
const sameStage = stage => projects.filter(p => status(p) === stage);
const modal = el('modal');
let active = 'all';
let page = 'board';
let layout = 'grid';
try {
  if (localStorage.getItem('build-layout') === 'list') layout = 'list';
} catch {}

function statusBadge(project) {
  const key = status(project);
  return `<span class="badge ${key}"><i></i>${text[key]}</span>`;
}

function projectTitle(p, heading = 'h2') {
  return `<div class="identity">${sprite(p.id)}<div><${heading}>${label(p.name)}</${heading}><small>${p.id}.hachile.org</small></div></div>`;
}

function milestoneBar(p) {
  const count = p.done.length;
  const total = count + p.next.length;
  const bars = Array.from({length: total}, (_, i) => `<i class="${i < count ? 'done' : ''}"></i>`).join('');
  return `<div class="meter"><span>${text.progress}</span><div class="blocks" aria-hidden="true">${bars}</div>
    <span class="fraction"><b>${count}</b> / ${total}</span></div>`;
}

function card(p) {
  return `<article class="card ${status(p)}">
    <div class="card-head">${projectTitle(p)}${statusBadge(p)}</div>
    <p class="summary">${label(p.summary)}</p>
    ${milestoneBar(p)}
    <div class="card-foot">
      <span>${icon('history', 15)}<time datetime="${p.updates[0][0]}">${p.updates[0][0]}</time></span>
      <button type="button" class="stretch" data-open="${p.id}" aria-label="${pick('查看进度', 'View progress')} ${label(p.name)}">${pick('查看进度', 'Details')}${icon('arrow', 16)}</button>
    </div>
  </article>`;
}

function drawResults() {
  const query = el('search').value.toLowerCase().trim().split(/\s+/);
  const match = projects.filter(p => {
    if (active !== 'all' && status(p) !== active) return false;
    const fields = [p.id, site(p), ...p.name, ...p.summary].join(' ').toLowerCase();
    return query.every(term => fields.includes(term));
  });
  el('result-count').textContent = pick(`共 ${match.length} 个项目`, match.length === 1 ? '1 project' : `${match.length} projects`);
  const results = el('results');
  results.className = 'projects ' + layout;
  results.innerHTML = match.length ? match.map(card).join('') : `
    <div class="empty">${icon('search', 30)}
      <h2>${pick('没有找到匹配的项目', 'No projects found')}</h2>
      <button type="button" class="btn secondary" data-reset>${pick('清除搜索和筛选', 'Clear search and filters')}</button>
    </div>`;
}

function setControls() {
  for (const button of el('filters').children) {
    button.setAttribute('aria-pressed', active === button.dataset.filter);
  }
  for (const button of el('layout').children) {
    button.setAttribute('aria-pressed', layout === button.dataset.layout);
  }
  drawResults();
}

function roadmap() {
  return stages.map(stage => {
    const group = sameStage(stage);
    const headings = {
      building: pick('下一步开发', 'Next up'),
      testing: pick('等待验证', 'Ready for testing'),
      shipped: pick('已经交付', 'Shipped')
    };
    return `<section class="lane ${stage}"><h2><i></i>${headings[stage]}<small>${group.length}</small></h2>
      ${group.map(p => `<article class="road-item">
        ${projectTitle(p, 'h3')}
        <ul>${(p.next.length ? p.next : p.done).map(item => `<li>${label(item)}</li>`).join('')}</ul>
        <button class="stretch" data-open="${p.id}">${pick('查看项目', 'View project')} ${icon('arrow', 16)}</button>
      </article>`).join('')}</section>`;
  }).join('');
}

function changelog() {
  const dates = new Map();
  for (const project of projects) {
    for (const [date, zh, en] of project.updates) {
      if (!dates.has(date)) dates.set(date, []);
      dates.get(date).push(`<article>
        ${sprite(project.id)}<div><h3>${label(project.name)}</h3><p>${pick(zh, en)}</p></div>
        <button class="stretch" aria-label="${label(project.name)}" data-open="${project.id}">${icon('arrow')}</button>
      </article>`);
    }
  }
  return [...dates.keys()].sort().reverse().map(date => `
    <section class="day"><h2><time datetime="${date}">${date}</time></h2>
    <div>${dates.get(date).join('')}</div></section>`).join('');
}

function testLinks(p) {
  return `<div class="actions">
    <a class="btn primary" href="${site(p)}" target="_blank" rel="noopener noreferrer">${text.try}${icon('external')}</a>
    <button type="button" class="btn secondary" data-report="${p.id}">${icon('mail')}${text.report}</button>
  </div>`;
}

function testCard(p, single = false) {
  return `<article class="test-card${single ? ' single' : ''}">
    ${single ? `<div id="modal-title">${projectTitle(p)}</div>` : projectTitle(p)}
    <h3>${label(p.next[0])}</h3>
    <ol>${p.test.map(item => `<li>${label(item)}</li>`).join('')}</ol>
    ${testLinks(p)}
  </article>`;
}

function testing() {
  return sameStage('testing').map(p => testCard(p)).join('');
}

function renderPage() {
  const hash = location.hash.slice(1);
  page = Object.hasOwn(pages, hash) ? hash : 'board';
  const [title, subtitle] = pages[page];
  document.title = `${title} | Hachile Build`;
  el('heading').textContent = title;
  el('tagline').textContent = subtitle;
  document.body.dataset.page = page;
  for (const link of el('nav').children) {
    if (link.hash === '#' + page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  el('actions').innerHTML = (page === 'testing'
    ? `<a class="btn primary" href="#board">${icon('back')}${text.board}</a>`
    : `<a class="btn primary" href="#testing">${icon('test', 19)}${text.test}</a>`)
    + `<button class="btn secondary" data-feedback>${icon('idea', 19)}${text.feedback}</button>`;
  el('toolbar').hidden = page !== 'board';
  el('result-count').textContent = '';
  if (page === 'board') {
    setControls();
  } else {
    el('results').className = page;
    el('results').innerHTML = { roadmap, updates: changelog, testing }[page]();
  }
}

function openModal(content) {
  modal.innerHTML = `<button type="button" class="close" aria-label="${text.close}" autofocus>${icon('close', 20)}</button>` + content;
  if (!modal.open) modal.showModal();
  else modal.querySelector('.close').focus();
  modal.scrollTop = 0;
}

function projectDetails(p) {
  const step = (value, complete) => `<li class="${complete ? 'complete' : ''}">
    <i>${complete ? icon('check', 13) : ''}</i>${label(value)}</li>`;
  openModal(`<article class="detail ${status(p)}">
    <div id="modal-title">${projectTitle(p)}</div>
    <p>${label(p.summary)}</p>
    ${statusBadge(p)}
    ${milestoneBar(p)}
    <ul class="steps">${p.done.map(item => step(item, true)).join('')}${p.next.map(item => step(item, false)).join('')}</ul>
    <h3>${pick('最近更新', 'Latest update')} <time>${p.updates[0][0]}</time></h3>
    <p>${label(p.updates[0].slice(1))}</p>
    <div class="actions">
      <a class="btn primary" href="${site(p)}" target="_blank" rel="noopener noreferrer">${text.try}${icon('external')}</a>
      ${p.test ? `<button class="btn secondary" data-task="${p.id}">${icon('test')}${pick('查看测试任务', 'Test task')}</button>` :
        `<button class="btn secondary" data-feedback="${p.id}">${icon('idea')}${text.feedback}</button>`}
    </div>
  </article>`);
}

function feedback(project, report = false) {
  const prompt = report ? pick('测试设备、操作步骤、预期和实际结果', 'Device, steps, expected and actual results') :
    pick('你想解决什么问题？希望怎样改进？', 'What would you change and why?');
  const title = report ? text.report : text.feedback;
  openModal(`<form class="feedback">
    <h2 id="modal-title">${title}</h2>
    <label>${pick('项目', 'Project')}
      <select name="project" ${report ? 'disabled' : ''}>
        <option value="">Hachile Build</option>
        ${projects.map(p => `<option value="${p.id}" ${p === project ? 'selected' : ''}>${label(p.name)}</option>`).join('')}
      </select>
    </label>
    ${report ? `<p>${label(project.next[0])}</p>` : ''}
    <label>${pick('内容', 'Message')}
      <textarea required name="message" rows="5" maxlength="600" placeholder="${prompt}"></textarea>
    </label>
    <p>${pick('选邮件可私下发送给我。GitHub Issue 公开可见，请在打开的页面确认提交。', 'Email me privately or open a public GitHub issue. Review and send it in the app that opens.')}</p>
    <div class="actions">
      <button type="submit" class="btn primary" value="email">${icon('mail')}${pick('打开邮箱', 'Open email')}</button>
      <button type="submit" class="btn secondary" value="issue">GitHub Issue ${icon('external', 16)}</button>
    </div>
    <button type="button" class="copy">${icon('copy', 15)} hejiale.ai@outlook.com</button>
    <span class="copy-result" role="status"></span>
  </form>`);
  const form = modal.querySelector('form');
  const message = form.elements.message;
  message.addEventListener('input', () => message.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!message.value.trim()) {
      message.setCustomValidity(pick('请填写内容', 'Enter a message'));
      message.reportValidity();
      return;
    }
    const name = form.elements.project.selectedOptions[0].textContent;
    const subject = `[${name}] ${report ? label(project.next[0]) : title}`;
    const body = message.value.trim();
    if (event.submitter?.value === 'issue') {
      const issue = new URL('https://github.com/GPDdev/build.hachile.org/issues/new');
      issue.searchParams.set('title', subject);
      issue.searchParams.set('body', body);
      window.open(issue.href, '_blank', 'noopener,noreferrer');
    } else {
      location.href = `mailto:hejiale.ai@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  });
  form.querySelector('.copy').addEventListener('click', async () => {
    const hint = form.querySelector('.copy-result');
    try {
      await navigator.clipboard.writeText('hejiale.ai@outlook.com');
      hint.textContent = pick('已复制邮箱', 'Email copied');
    } catch {
      hint.textContent = pick('请选中地址手动复制', 'Select the address to copy it');
    }
  });
}

document.documentElement.lang = english ? 'en' : 'zh-CN';
document.querySelectorAll('[data-text]').forEach(node => node.textContent = text[node.dataset.text]);
el('nav').setAttribute('aria-label', pick('主导航', 'Main navigation'));
el('nav').innerHTML = Object.entries(nav).map(([route, glyph]) =>
  `<a href="#${route}">${icon(glyph, 17)}${text[route]}</a>`).join('');
el('language').innerHTML = icon('language', 19) + pick('EN', '中文');
el('language').setAttribute('aria-label', pick('English', '简体中文'));
el('language').lang = english ? 'zh-CN' : 'en';
el('language').addEventListener('click', () => {
  const url = new URL(location.href);
  if (english) url.searchParams.delete('lang');
  else url.searchParams.set('lang', 'en');
  location.assign(url);
});
el('filters').innerHTML = ['all', ...stages].map(stage => `
  <button type="button" class="${stage}" data-filter="${stage}">
    ${stage === 'all' ? '' : '<i></i>'}${text[stage]}
    <span>${stage === 'all' ? projects.length : sameStage(stage).length}</span>
  </button>`).join('');
el('layout').innerHTML = ['grid', 'list'].map(mode =>
  `<button type="button" title="${text[mode]}" aria-label="${text[mode]}" data-layout="${mode}">${icon(mode, 17)}</button>`).join('');
el('magnifier').innerHTML = icon('search', 17);
el('search').placeholder = text.search;
el('search').setAttribute('aria-label', text.search);
el('search').addEventListener('input', drawResults);
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !modal.open && page === 'board' && document.activeElement !== el('search')) {
    event.preventDefault();
    el('search').focus();
  }
});
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.filter) {
    active = data.filter;
    setControls();
  } else if (data.layout) {
    layout = data.layout;
    try { localStorage.setItem('build-layout', layout); } catch {}
    setControls();
  } else if ('reset' in data) {
    el('search').value = '';
    active = 'all';
    setControls();
    el('search').focus();
  } else if (data.open) projectDetails(lookup(data.open));
  else if (data.task) openModal(testCard(lookup(data.task), true));
  else if (data.report) feedback(lookup(data.report), true);
  else if ('feedback' in data) feedback(lookup(data.feedback));
  else if (button.matches('.close')) modal.close();
});
modal.addEventListener('click', event => {
  if (event.target === modal) {
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
  }
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  el('content').focus({preventScroll: true});
  el('content').scrollIntoView();
});
window.addEventListener('hashchange', () => {
  if (modal.open) modal.close();
  renderPage();
  window.scrollTo(0, 0);
});
renderPage();
