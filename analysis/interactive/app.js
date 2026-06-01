const DATA = window.MC2_DATA;

const state = {
  campaign: "SwiftWren",
  view: "overview",
  selected: null,
  search: ""
};

const colors = {
  "Executive Suite": "#d84f45",
  "Products": "#2b76a8",
  "Human Resources": "#b77b27",
  "Legal": "#7d65a6",
  "Information Technologies": "#28766f",
  "Customer Support": "#6e7f2c",
  "": "#87939a"
};

const kindColors = {
  payload_created: "#2b76a8",
  instructions_read: "#7d65a6",
  delegated_instruction_read: "#28766f",
  saidit_permission_check: "#b77b27",
  payload_posted_to_saidit: "#d84f45",
  cleanup_delete: "#5d6b72"
};

const reasoningAngles = [
  {
    id: "pattern",
    title: "异常模式",
    kicker: "先找不像普通帖子的事件",
    body: "重点看 content_source、agent 到 system:saidit、权限检查和发帖后删除，而不是只看谁发了 SaidIt。"
  },
  {
    id: "handoff",
    title: "传播结构",
    kicker: "把任务委派当成传播边",
    body: "queue_subordinate_task 构成代理之间的指令传播网络，边越多，说明行动越像被组织化扩散。"
  },
  {
    id: "timing",
    title: "时间节奏",
    kicker: "看关键动作是否连续发生",
    body: "最终发帖前后出现检查、发帖、删除的秒级连续动作，这是强异常信号。"
  },
  {
    id: "org",
    title: "组织角色",
    kicker: "把人放回部门和权限里",
    body: "John 是最终发帖落点；上游人员更多体现传播路径，部门信息帮助解释为什么链条会跨团队。"
  },
  {
    id: "files",
    title: "文件证据",
    kicker: "追 payload 与 instruction",
    body: "txt 载荷、further_instructions.md、read/create/delete 三类文件动作，是重建剧情的骨架。"
  },
  {
    id: "limits",
    title: "可信边界",
    kicker: "把确定证据和推断分开",
    body: "日志确认了文件名、传播和发帖；但没有正文内容，所以来源文档只能说高度可能，不能写成全文确认。"
  }
];

let networkSimulation = null;

function fmtTime(iso) {
  if (!iso) return "";
  return iso.replace("T", " ").replace("Z", " UTC");
}

function byId(id) { return document.getElementById(id); }

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
}

function currentEvents() {
  const text = state.search.trim().toLowerCase();
  return DATA.events.filter(e => {
    const campaignMatch = state.campaign === "All" || e.campaign === state.campaign;
    if (!campaignMatch) return false;
    if (!text) return true;
    return `${e.id} ${e.time} ${e.kindLabel} ${e.sourceLabel} ${e.targetLabel} ${e.detailText} ${e.campaign}`.toLowerCase().includes(text);
  }).sort((a, b) => a.time.localeCompare(b.time) || a.id - b.id);
}

function campaignSummary(campaign = state.campaign) {
  if (campaign === "All") {
    const summaries = DATA.summaries;
    return {
      campaign: "All",
      queueHops: summaries.reduce((sum, s) => sum + Number(s.queueHops || 0), 0),
      relatedEvents: summaries.reduce((sum, s) => sum + Number(s.relatedEvents || 0), 0),
      uniqueHandoffEdges: summaries.reduce((sum, s) => sum + Number(s.uniqueHandoffEdges || 0), 0),
      posted: DATA.summaries.find(s => s.campaign === "SwiftWren")?.posted,
      contentSource: "Three payloads"
    };
  }
  return DATA.summaries.find(s => s.campaign === campaign);
}

function initControls() {
  const campaignButtons = byId("campaignButtons");
  campaignButtons.innerHTML = ["All", ...DATA.campaigns].map(c => `<button data-campaign="${c}">${c}</button>`).join("");
  campaignButtons.addEventListener("click", event => {
    const button = event.target.closest("button[data-campaign]");
    if (!button) return;
    state.campaign = button.dataset.campaign;
    state.selected = null;
    render();
  });

  byId("viewTabs").addEventListener("click", event => {
    const button = event.target.closest("button[data-view]");
    if (!button) return;
    state.view = button.dataset.view;
    render();
  });
  byId("searchInput").addEventListener("input", event => {
    state.search = event.target.value;
    renderTable();
  });
}

function renderControls() {
  document.querySelectorAll("[data-campaign]").forEach(button => {
    button.classList.toggle("active", button.dataset.campaign === state.campaign);
  });
  document.querySelectorAll("[data-view]").forEach(button => {
    button.classList.toggle("active", button.dataset.view === state.view);
  });
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
  byId(`${state.view}View`).classList.add("active");
}

function renderMetrics() {
  const summary = campaignSummary();
  byId("statusCampaign").textContent = state.campaign;
  byId("statusTime").textContent = fmtTime(summary.posted);
  byId("metrics").innerHTML = [
    [summary.relatedEvents, "已标注证据事件"],
    [summary.queueHops, "指令委派次数"],
    [summary.uniqueHandoffEdges, "不同传播关系"],
    [summary.contentSource || "Multiple", "最终发布载荷"]
  ].map(([value, label]) => `<div class="metric"><b>${esc(value)}</b><span>${esc(label)}</span></div>`).join("");
}

function reasoningEvidence(angleId) {
  const events = currentEvents();
  const campaign = state.campaign === "All" ? "SwiftWren" : state.campaign;
  const source = DATA.flowSources[campaign] || {};
  const importantPeople = new Set([
    "person:john_windward",
    "person:chloe_ballast",
    "person:daniel_gangway",
    "person:emma_harbor",
    "person:noah_mariner",
    "person:victoria_rigging"
  ]);

  if (angleId === "pattern") {
    return events.filter(e => ["saidit_permission_check", "payload_posted_to_saidit", "cleanup_delete"].includes(e.kind));
  }
  if (angleId === "handoff") {
    return events.filter(e => e.kind === "delegated_instruction_read");
  }
  if (angleId === "timing") {
    return events.filter(e => ["saidit_permission_check", "payload_posted_to_saidit", "cleanup_delete"].includes(e.kind) || e.target === "person:john_windward");
  }
  if (angleId === "org") {
    return events.filter(e => importantPeople.has(e.source) || importantPeople.has(e.target));
  }
  if (angleId === "files") {
    return events.filter(e => [source.payload, source.instruction, source.document].some(name => name && e.detailText.includes(name)));
  }
  if (angleId === "limits") {
    return events.filter(e => e.kind === "payload_created" || e.kind === "payload_posted_to_saidit" || (source.document && e.detailText.includes(source.document)));
  }
  return events;
}

function selectReasoning(angleId) {
  const angle = reasoningAngles.find(item => item.id === angleId);
  const evidence = reasoningEvidence(angleId);
  const campaign = state.campaign === "All" ? "三组异常行动" : state.campaign;
  setDetail(angle.title, [
    ["当前范围", campaign],
    ["观察角度", angle.kicker],
    ["对应证据", `${evidence.length} 条`],
    ["我的判断", angle.body]
  ]);
  renderTable(evidence);
}

function renderReasoning() {
  const summary = campaignSummary();
  const campaign = state.campaign === "All" ? "三组异常行动" : state.campaign;
  byId("reasoningSection").innerHTML = `
    <div class="reasoningHeader">
      <div>
        <h2>我的分析思路</h2>
        <p>我把这个案子拆成六个视角：先识别异常发帖模式，再沿代理委派关系追传播，最后用时间、组织、文件和证据边界来约束结论。</p>
      </div>
      <p class="reasoningNote">当前范围：${esc(campaign)}。已关联 ${esc(summary.relatedEvents)} 条证据事件，${esc(summary.queueHops)} 次代理指令交接。点击下面任一角度，会在右侧显示解释，并把下方证据表切到对应证据。</p>
    </div>
    <div class="reasoningGrid">
      ${reasoningAngles.map(angle => {
        const count = reasoningEvidence(angle.id).length;
        return `<button class="reasoningCard" data-reasoning="${esc(angle.id)}">
          <span>${esc(angle.kicker)}</span>
          <strong>${esc(angle.title)}</strong>
          <p>${esc(angle.body)}</p>
          <div class="reasoningCount">${count} 条相关证据</div>
        </button>`;
      }).join("")}
    </div>`;
  byId("reasoningSection").querySelectorAll("[data-reasoning]").forEach(card => {
    card.addEventListener("click", () => selectReasoning(card.dataset.reasoning));
  });
}

function setDetail(title, entries) {
  byId("detailTitle").textContent = title;
  byId("detailBody").innerHTML = `<dl>${entries.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
}

function svgPoint(svg, event) {
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  return point.matrixTransform(svg.getScreenCTM().inverse());
}

function stopNetworkSimulation() {
  if (networkSimulation?.frame) cancelAnimationFrame(networkSimulation.frame);
  networkSimulation = null;
}

function startNetworkSimulation(root, nodeIds, edgeData, positions, width, height) {
  stopNetworkSimulation();
  const svg = root.querySelector("svg");
  const centerX = width / 2;
  const centerY = height / 2 + 10;
  const nodes = nodeIds.map((id, index) => {
    const p = positions[id] || { x: centerX + Math.cos(index * 2.399) * 210, y: centerY + Math.sin(index * 2.399) * 180 };
    return { id, x: Number(p.x), y: Number(p.y), vx: 0, vy: 0, fixed: false };
  });
  const nodeById = new Map(nodes.map(node => [node.id, node]));
  const edges = edgeData
    .filter(edge => nodeById.has(edge.source) && nodeById.has(edge.target))
    .map(edge => ({ ...edge, sourceNode: nodeById.get(edge.source), targetNode: nodeById.get(edge.target) }));
  const nodeEls = new Map([...root.querySelectorAll(".node")].map(el => [el.dataset.nodeId, el]));
  const lineEls = [...root.querySelectorAll(".edge")];
  const targetDistance = nodeIds.length > 14 ? 118 : 145;
  let alpha = 1;

  function updateDom() {
    for (const node of nodes) {
      node.x = Math.max(42, Math.min(width - 42, node.x));
      node.y = Math.max(54, Math.min(height - 42, node.y));
      const el = nodeEls.get(node.id);
      if (el) el.setAttribute("transform", `translate(${node.x},${node.y})`);
    }
    for (const line of lineEls) {
      const source = nodeById.get(line.dataset.source);
      const target = nodeById.get(line.dataset.target);
      if (!source || !target) continue;
      line.setAttribute("x1", source.x);
      line.setAttribute("y1", source.y);
      line.setAttribute("x2", target.x);
      line.setAttribute("y2", target.y);
    }
  }

  function tick() {
    alpha = Math.max(0.035, alpha * 0.985);
    for (const edge of edges) {
      const source = edge.sourceNode;
      const target = edge.targetNode;
      let dx = target.x - source.x;
      let dy = target.y - source.y;
      const distance = Math.hypot(dx, dy) || 0.001;
      const force = (distance - targetDistance) * (0.018 + Math.min(edge.weight || 1, 8) * 0.0015) * alpha;
      dx /= distance;
      dy /= distance;
      if (!source.fixed) { source.vx += dx * force; source.vy += dy * force; }
      if (!target.fixed) { target.vx -= dx * force; target.vy -= dy * force; }
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const distanceSq = dx * dx + dy * dy || 0.001;
        const distance = Math.sqrt(distanceSq);
        const repel = Math.min(920 / distanceSq, 0.12) * alpha;
        dx /= distance;
        dy /= distance;
        if (!a.fixed) { a.vx -= dx * repel; a.vy -= dy * repel; }
        if (!b.fixed) { b.vx += dx * repel; b.vy += dy * repel; }
      }
    }
    for (const node of nodes) {
      if (!node.fixed) {
        node.vx += (centerX - node.x) * 0.003 * alpha;
        node.vy += (centerY - node.y) * 0.003 * alpha;
        node.vx *= 0.82;
        node.vy *= 0.82;
        node.x += node.vx;
        node.y += node.vy;
      }
    }
    updateDom();
    networkSimulation.frame = requestAnimationFrame(tick);
  }

  for (const el of nodeEls.values()) {
    const node = nodeById.get(el.dataset.nodeId);
    if (!node) continue;
    el.addEventListener("pointerdown", event => {
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      el.setPointerCapture(event.pointerId);
      el.classList.add("dragging");
      node.fixed = true;
      node.vx = 0;
      node.vy = 0;
      const start = svgPoint(svg, event);
      const startX = node.x;
      const startY = node.y;
      let moved = false;
      const move = moveEvent => {
        const now = svgPoint(svg, moveEvent);
        node.x = startX + now.x - start.x;
        node.y = startY + now.y - start.y;
        if (Math.abs(node.x - startX) + Math.abs(node.y - startY) > 3) moved = true;
        alpha = 0.9;
        updateDom();
      };
      const up = upEvent => {
        el.releasePointerCapture(upEvent.pointerId);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        node.fixed = false;
        alpha = 1;
        el.classList.remove("dragging");
        if (moved) {
          el.dataset.justDragged = "true";
          setTimeout(() => delete el.dataset.justDragged, 160);
        }
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
    });
  }

  networkSimulation = { frame: null, nodes, edges };
  updateDom();
  tick();
}

function selectEvent(eventId) {
  const event = DATA.events.find(e => e.id === Number(eventId));
  if (!event) return;
  state.selected = { type: "event", id: event.id };
  setDetail(`${event.kindLabel} ${event.id}`, [
    ["行动代号", event.campaign],
    ["时间", fmtTime(event.time)],
    ["来源", event.sourceLabel],
    ["目标", event.targetLabel],
    ["原始事件类型", event.shortName],
    ["细节", event.detailText]
  ]);
  renderHighlights();
}

function selectNode(nodeId) {
  const node = DATA.nodes[nodeId] || { label: nodeId };
  const events = DATA.events.filter(e => (state.campaign === "All" || e.campaign === state.campaign) && (e.source === nodeId || e.target === nodeId));
  state.selected = { type: "node", id: nodeId };
  setDetail(node.label, [
    ["部门", node.department || ""],
    ["团队", node.team || ""],
    ["职位", node.title || ""],
    ["相关证据事件", events.length],
    ["链条角色", nodeId === "person:john_windward" ? "SaidIt 发帖权限的最终落点" : "代理指令传播参与者"]
  ]);
  renderTable(events);
  renderHighlights();
}

function selectEdge(source, target) {
  const events = DATA.events.filter(e => (state.campaign === "All" || e.campaign === state.campaign) && e.source === source && e.target === target);
  state.selected = { type: "edge", source, target };
  setDetail(`${DATA.nodes[source]?.label || source} -> ${DATA.nodes[target]?.label || target}`, [
    ["行动代号", state.campaign],
    ["交接事件数", events.length],
    ["首次事件", fmtTime(events[0]?.time)],
    ["最后事件", fmtTime(events[events.length - 1]?.time)]
  ]);
  renderTable(events);
  renderHighlights();
}

function renderOverview() {
  const root = byId("overviewView");
  const summaries = DATA.summaries;
  const maxHops = Math.max(...summaries.map(s => Number(s.queueHops)));
  const width = 1120, height = 560;
  const xs = [190, 560, 930];
  root.innerHTML = `<div class="chartTitle"><h2>异常发帖模式总览</h2><span>圆越大，代表代理指令交接越多</span></div>
  <svg viewBox="0 0 ${width} ${height}" role="img">
    <line x1="100" y1="245" x2="1020" y2="245" stroke="#a4b1b6" stroke-width="3"></line>
    ${summaries.map((s, i) => {
      const r = 40 + Number(s.queueHops) / maxHops * 74;
      const color = s.campaign === "SwiftWren" ? colors["Customer Support"] : (i === 0 ? colors["Information Technologies"] : colors["Executive Suite"]);
      return `<g class="overviewItem" data-campaign="${s.campaign}" transform="translate(${xs[i]},245)">
        <circle r="${r}" fill="${color}" opacity="0.9"></circle>
        <circle r="${r + 9}" fill="none" stroke="#18252b" stroke-width="1.4"></circle>
        <text text-anchor="middle" y="${-r - 34}" font-size="18" font-weight="800">${esc(s.campaign)}</text>
        <text text-anchor="middle" y="${r + 38}" font-size="13" fill="#5d6b72">${esc(fmtTime(s.posted))}</text>
        <text text-anchor="middle" y="${r + 60}" font-size="13" fill="#5d6b72">${s.queueHops} 次交接，${s.uniqueHandoffEdges} 条关系边</text>
        <text text-anchor="middle" y="${r + 82}" font-size="13" fill="#5d6b72">${esc(s.contentSource)}</text>
      </g>`;
    }).join("")}
    <text x="54" y="500" font-size="14" fill="#5d6b72">三起异常都终止于 John Windward 的 SaidIt 发帖能力，并且发帖后立刻出现清理删除动作。</text>
  </svg>`;
  root.querySelectorAll(".overviewItem").forEach(item => {
    item.addEventListener("click", () => {
      state.campaign = item.dataset.campaign;
      state.selected = null;
      render();
    });
  });
}

function renderTimeline() {
  const root = byId("timelineView");
  const events = currentEvents();
  if (!events.length) {
    root.innerHTML = `<div class="empty">没有匹配的证据事件。</div>`;
    return;
  }
  const width = 1180;
  const height = Math.max(560, 90 + events.length * 19);
  const times = events.map(e => new Date(e.time).getTime());
  const min = Math.min(...times), max = Math.max(...times);
  const kinds = [...new Set(events.map(e => e.kind))];
  const yFor = kind => 88 + kinds.indexOf(kind) * 58;
  const xFor = t => max === min ? 120 : 120 + (t - min) / (max - min) * 930;
  root.innerHTML = `<div class="chartTitle"><h2>证据时间线</h2><span>${esc(state.campaign)} 的事件顺序</span></div>
  <svg viewBox="0 0 ${width} 590">
    <line x1="120" y1="520" x2="1050" y2="520" stroke="#a4b1b6" stroke-width="2"></line>
    ${kinds.map(kind => `<text x="30" y="${yFor(kind) + 5}" font-size="12" fill="#5d6b72">${esc(DATA.events.find(e => e.kind === kind)?.kindLabel || kind)}</text><line x1="120" y1="${yFor(kind)}" x2="1050" y2="${yFor(kind)}" stroke="#ebe3d8"></line>`).join("")}
    ${events.map(e => {
      const x = xFor(new Date(e.time).getTime());
      const y = yFor(e.kind);
      return `<g class="eventDot" data-event-id="${e.id}">
        <circle cx="${x}" cy="${y}" r="${e.kind === "payload_posted_to_saidit" ? 10 : 6}" fill="${kindColors[e.kind] || "#87939a"}"></circle>
        ${e.kind === "payload_posted_to_saidit" || e.id === 373893 ? `<text x="${x + 10}" y="${y - 10}" font-size="11" fill="#18252b">${esc(e.kindLabel)}</text>` : ""}
      </g>`;
    }).join("")}
    <text x="120" y="548" font-size="12" fill="#5d6b72">${esc(fmtTime(events[0].time))}</text>
    <text x="820" y="548" font-size="12" fill="#5d6b72">${esc(fmtTime(events[events.length - 1].time))}</text>
  </svg>`;
  root.querySelectorAll(".eventDot").forEach(dot => dot.addEventListener("click", () => selectEvent(dot.dataset.eventId)));
}

function renderNetwork() {
  const root = byId("networkView");
  const campaigns = state.campaign === "All" ? DATA.campaigns : [state.campaign];
  let edges = campaigns.flatMap(c => DATA.edges[c] || []);
  if (!edges.length) {
    stopNetworkSimulation();
    root.innerHTML = `<div class="empty">没有可显示的网络关系。</div>`;
    return;
  }
  const campaignForPositions = state.campaign === "All" ? "SwiftWren" : state.campaign;
  const positions = DATA.positions[campaignForPositions] || {};
  const nodes = [...new Set(edges.flatMap(e => [e.source, e.target]))];
  const width = 1180, height = 590;
  root.innerHTML = `<div class="chartTitle"><h2>代理传播关系网络</h2><span>动态力布局：所有连线都趋向相同长度</span></div>
  <p class="chartIntro">这是一个动态网络，不是固定图。每个节点都会被“边长相等”的弹簧力、节点排斥力和中心力共同推动，最后形成相对均衡的布局。你可以拖动任何节点，松手后它会继续参与整体布局；点击节点或边会联动右侧说明和下方证据表。</p>
  <svg viewBox="0 0 ${width} ${height}">
    ${edges.map(edge => {
      const s = positions[edge.source] || { x: 120, y: 120 };
      const t = positions[edge.target] || { x: 960, y: 420 };
      const stroke = 1.1 + Math.min(edge.weight, 10) * 0.55;
      return `<line class="edge" data-source="${esc(edge.source)}" data-target="${esc(edge.target)}" x1="${s.x}" y1="${s.y}" x2="${t.x}" y2="${t.y}" stroke="#8fa4ad" stroke-width="${stroke}" opacity="0.55"></line>`;
    }).join("")}
    ${nodes.map(nodeId => {
      const p = positions[nodeId] || { x: 560, y: 320 };
      const node = DATA.nodes[nodeId] || {};
      const fill = nodeId === "person:john_windward" ? "#d84f45" : (colors[node.department || ""] || "#87939a");
      const r = nodeId === "person:john_windward" ? 15 : 10;
      const label = ["person:john_windward","person:chloe_ballast","person:emma_harbor","person:daniel_gangway","person:zoey_drydock"].includes(nodeId);
      return `<g class="node draggablePoint" data-node-id="${esc(nodeId)}" transform="translate(${p.x},${p.y})">
        <circle r="${r}" fill="${fill}" stroke="#18252b" stroke-width="1.1"></circle>
        ${label ? `<text x="14" y="-10" font-size="12" font-weight="700">${esc(node.label)}</text><text x="14" y="6" font-size="11" fill="#5d6b72">${esc(node.department || "")}</text>` : ""}
      </g>`;
    }).join("")}
    <text x="34" y="560" font-size="12" fill="#5d6b72">力模型：边长目标一致 + 节点排斥 + 中心吸引。红色节点 John Windward 是最终发帖权限落点。</text>
  </svg>`;
  startNetworkSimulation(root, nodes, edges, positions, width, height);
  root.querySelectorAll(".node").forEach(n => n.addEventListener("click", () => {
    if (n.dataset.justDragged) return;
    selectNode(n.dataset.nodeId);
  }));
  root.querySelectorAll(".edge").forEach(e => e.addEventListener("click", () => selectEdge(e.dataset.source, e.dataset.target)));
}

function renderFlow() {
  const root = byId("flowView");
  const campaign = state.campaign === "All" ? "SwiftWren" : state.campaign;
  const source = DATA.flowSources[campaign];
  const summary = campaignSummary(campaign);
  const nodes = [
    { id: "doc", label: source.document, role: "来源文档", x: 90, y: 245, color: "#2b76a8" },
    { id: "payload", label: source.payload, role: "生成载荷文本", x: 290, y: 245, color: "#7d65a6" },
    { id: "instruction", label: source.instruction, role: "后续指令文件", x: 500, y: 245, color: "#28766f" },
    { id: "chain", label: `${summary.queueHops} 次代理交接`, role: "代理传播链", x: 720, y: 245, color: "#b77b27" },
    { id: "john", label: "John Windward", role: "发帖落点", x: 900, y: 245, color: "#d84f45" },
    { id: "saidit", label: "SaidIt", role: "公开发布", x: 1070, y: 245, color: "#18252b" }
  ];
  root.innerHTML = `<div class="chartTitle"><h2>内容与指令传播路径</h2><span>${esc(campaign)} 的可能路径</span></div>
  <svg viewBox="0 0 1180 590">
    ${nodes.slice(0, -1).map((n, i) => {
      const next = nodes[i + 1];
      return `<path d="M${n.x + 45},245 C${n.x + 95},190 ${next.x - 95},300 ${next.x - 45},245" fill="none" stroke="#a4b1b6" stroke-width="${i === 3 ? 10 : 5}" opacity="0.55"></path>`;
    }).join("")}
    ${nodes.map(n => `<g class="flowNode" data-flow-id="${n.id}" transform="translate(${n.x},${n.y})">
      <circle r="42" fill="${n.color}" opacity="0.92" stroke="#18252b" stroke-width="1.2"></circle>
      <text text-anchor="middle" y="72" font-size="13" font-weight="800">${esc(n.label)}</text>
      <text text-anchor="middle" y="92" font-size="12" fill="#5d6b72">${esc(n.role)}</text>
    </g>`).join("")}
    <text x="60" y="495" font-size="14" fill="#5d6b72">这张图概括剧情机制；逐条证据仍以时间线和下方证据表为准。</text>
  </svg>`;
  root.querySelectorAll(".flowNode").forEach(n => {
    n.addEventListener("click", () => {
      const id = n.dataset.flowId;
      const filtered = DATA.events.filter(e => e.campaign === campaign && (
        (id === "payload" && e.detailText.includes(source.payload)) ||
        (id === "instruction" && e.detailText.includes(source.instruction)) ||
        (id === "chain" && e.kind === "delegated_instruction_read") ||
        (id === "john" && (e.source === "person:john_windward" || e.target === "person:john_windward")) ||
        (id === "saidit" && e.kind.includes("saidit"))
      ));
      setDetail(nodes.find(x => x.id === id).label, [["行动代号", campaign], ["匹配证据数", filtered.length], ["角色", nodes.find(x => x.id === id).role]]);
      renderTable(filtered);
    });
  });
}

function renderHeatmap() {
  const root = byId("heatmapView");
  const rows = DATA.heatmap.filter(d => state.campaign === "All" || d.campaign === state.campaign);
  const days = [...new Set(rows.map(r => r.day))].sort();
  const kinds = [...new Set(rows.map(r => r.kind))].sort();
  const max = Math.max(...rows.map(r => r.count), 1);
  const x0 = 150, y0 = 80, cellW = 62, cellH = 34;
  root.innerHTML = `<div class="chartTitle"><h2>事件密度热力图</h2><span>按日期与事件角色统计</span></div>
  <svg viewBox="0 0 1180 590">
    ${days.map((day, i) => `<text x="${x0 + i * cellW + 8}" y="58" font-size="11" fill="#5d6b72" transform="rotate(-35 ${x0 + i * cellW + 8} 58)">${day.slice(5)}</text>`).join("")}
    ${kinds.map((kind, j) => `<text x="24" y="${y0 + j * cellH + 22}" font-size="12" fill="#5d6b72">${esc(DATA.events.find(e => e.kind === kind)?.kindLabel || kind)}</text>`).join("")}
    ${rows.map(r => {
      const x = x0 + days.indexOf(r.day) * cellW;
      const y = y0 + kinds.indexOf(r.kind) * cellH;
      const alpha = 0.18 + 0.72 * r.count / max;
      return `<g class="heatCell" data-day="${r.day}" data-kind="${r.kind}">
        <rect x="${x}" y="${y}" width="${cellW - 4}" height="${cellH - 4}" rx="4" fill="#28766f" opacity="${alpha}"></rect>
        <text x="${x + cellW / 2 - 2}" y="${y + 20}" text-anchor="middle" font-size="11" fill="#18252b">${r.count}</text>
      </g>`;
    }).join("")}
  </svg>`;
  root.querySelectorAll(".heatCell").forEach(cell => {
    cell.addEventListener("click", () => {
      const filtered = currentEvents().filter(e => e.time.startsWith(cell.dataset.day) && e.kind === cell.dataset.kind);
      setDetail(`${cell.dataset.day} ${cell.dataset.kind}`, [["事件数", filtered.length], ["行动代号", state.campaign], ["解释", "颜色越深，表示当天该类证据事件越集中。"]]);
      renderTable(filtered);
    });
  });
}

function renderTable(forcedRows = null) {
  const rows = forcedRows || currentEvents();
  byId("eventCount").textContent = `${rows.length} 条事件`;
  byId("eventsTable").innerHTML = rows.map(e => `<tr data-event-id="${e.id}">
    <td>${e.id}</td>
    <td>${esc(fmtTime(e.time))}</td>
    <td>${esc(e.kindLabel)}</td>
    <td>${esc(e.sourceLabel)}</td>
    <td>${esc(e.targetLabel)}</td>
    <td><code title="${esc(e.detailText)}">${esc(e.detailText)}</code></td>
  </tr>`).join("");
  byId("eventsTable").querySelectorAll("tr").forEach(row => {
    row.addEventListener("click", () => selectEvent(row.dataset.eventId));
  });
}

function renderHighlights() {
  document.querySelectorAll(".selected").forEach(el => el.classList.remove("selected"));
  if (!state.selected) return;
  if (state.selected.type === "node") {
    document.querySelectorAll(`[data-node-id="${CSS.escape(state.selected.id)}"] circle`).forEach(el => el.classList.add("selected"));
  }
  if (state.selected.type === "event") {
    document.querySelectorAll(`[data-event-id="${state.selected.id}"] circle`).forEach(el => el.classList.add("selected"));
  }
  if (state.selected.type === "edge") {
    document.querySelectorAll(`[data-source="${CSS.escape(state.selected.source)}"][data-target="${CSS.escape(state.selected.target)}"]`).forEach(el => el.classList.add("selected"));
  }
}

function renderDefaultDetail() {
  if (state.selected) return;
  const s = campaignSummary();
  setDetail(state.campaign, [
    ["发布时间", fmtTime(s.posted)],
    ["内容来源", s.contentSource],
    ["指令交接次数", s.queueHops],
    ["唯一交接关系", s.uniqueHandoffEdges],
    ["解释", state.campaign === "All" ? "重复出现的异常发帖模式" : "以指令文件传播，最终落到 John Windward 发帖"]
  ]);
}

function render() {
  renderControls();
  renderMetrics();
  renderReasoning();
  renderOverview();
  renderTimeline();
  renderNetwork();
  renderFlow();
  renderHeatmap();
  renderTable();
  renderDefaultDetail();
  renderHighlights();
}

initControls();
render();
