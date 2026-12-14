const STORAGE_KEY = 'space_exploration_xml_v1';

// Space-themed SVG artwork banners for mission cards and details header
const SPACE_THEMES = [
  {
    label: 'Lunar Orbit & Surface',
    bg: 'radial-gradient(circle at 75% 35%, #cbd5e1 0%, #64748b 22%, #1e293b 52%, #050814 90%)'
  },
  {
    label: 'Martian EDL & Rover',
    bg: 'radial-gradient(circle at 72% 38%, #fb923c 0%, #c2410c 26%, #431407 58%, #050814 92%)'
  },
  {
    label: 'Deep Space Telemetry',
    bg: 'radial-gradient(circle at 30% 35%, #38bdf8 0%, #1d4ed8 28%, #0f172a 62%, #050814 92%)'
  },
  {
    label: 'Planetary Exploration',
    bg: 'radial-gradient(circle at 70% 30%, #a78bfa 0%, #4338ca 28%, #1e1b4b 60%, #050814 92%)'
  }
];

// Initial XML Document containing PlayCanvas projects and 7 group members
const DEFAULT_XML = `<?xml version="1.0" encoding="UTF-8"?>
<spaceExploration>
  <projects>
    <project id="proj-1" theme="0">
      <title>Teshan 01 whatsapp</title>
      <description>An interactive 3D lunar mission built in PlayCanvas. Begin in deep space approach, execute Lunar Orbit Insertion burns to enter a stable orbit, align with the glowing surface landing beacon, and pilot the Apollo Lunar Module through low-gravity cratered terrain using 6-DOF thrusters, cockpit camera toggle, and live flight telemetry.</description>
      <link>https://web.whatsapp.com/</link>
    </project>
    <project id="proj-2" theme="1">
      <title>Teshan 02 youtube</title>
      <description>A multi-stage Martian VR-ready simulation developed in PlayCanvas. Control orbital velocity to capture the atmospheric entry corridor above the landing zone, manage retro-thrust and perpendicular lateral alignment with dual simultaneous chase and belly cameras, and deploy the surface rover to explore the outpost and collect science samples.</description>
      <link>https://www.youtube.com/</link>
    </project>
    <project id="proj-3" theme="2">
      <title>Teshan 03 facebook</title>
      <description>An interactive 3D lunar mission built in PlayCanvas. Begin in deep space approach, execute Lunar Orbit Insertion burns to enter a stable orbit, align with the glowing surface landing beacon, and pilot the Apollo Lunar Module through low-gravity cratered terrain using 6-DOF thrusters, cockpit camera toggle, and live flight telemetry.</description>
      <link>https://www.facebook.com/</link>
    </project>
    <project id="proj-4" theme="3">
      <title>Teshan 04 ---</title>
      <description>A multi-stage Martian VR-ready simulation developed in PlayCanvas. Control orbital velocity to capture the atmospheric entry corridor above the landing zone, manage retro-thrust and perpendicular lateral alignment with dual simultaneous chase and belly cameras, and deploy the surface rover to explore the outpost and collect science samples.</description>
      <link>https://youtu.be/LbxW0ku6MEg?si=-LCGXpL_olm9WbJF</link>
    </project>    
    <project id="proj-5" theme="4">
      <title>Apollo Marse Landing Simulation</title>
      <description>An interactive 3D lunar mission built in PlayCanvas. Begin in deep space approach, execute Lunar Orbit Insertion burns to enter a stable orbit, align with the glowing surface landing beacon, and pilot the Apollo Lunar Module through low-gravity cratered terrain using 6-DOF thrusters, cockpit camera toggle, and live flight telemetry.</description>
      <link>https://playcanv.as/p/CvRudg6j/</link>
    </project>
    <project id="proj-6" theme="5">
      <title>Mars Exploration With a Rover</title>
      <description>A multi-stage Martian VR-ready simulation developed in PlayCanvas. Control orbital velocity to capture the atmospheric entry corridor above the landing zone, manage retro-thrust and perpendicular lateral alignment with dual simultaneous chase and belly cameras, and deploy the surface rover to explore the outpost and collect science samples.</description>
      <link>https://playcanv.as/p/G1gpLBRX/</link>
    </project>
  </projects>
  <developers>
    <member>
      <name>Vimukthi M. Induranga</name>
      <studentNumber>EC/2022/047</studentNumber>
    </member>
    <member>
      <name>U.T.T. Silva</name>
      <studentNumber>EC/2022/032</studentNumber>
    </member>
    <member>
      <name>A.M.Sineth Adhikari</name>
      <studentNumber>EC/2022/038</studentNumber>
    </member>
    <member>
      <name>N. Gihan Pasindu</name>
      <studentNumber>EC/2022/001</studentNumber>
    </member>
    <member>
      <name>W.M.M.S Wanninayake</name>
      <studentNumber>EC/2022/031</studentNumber>
    </member>
    <member>
      <name>N.N.Rubasinghe</name>
      <studentNumber>EC/2022/022</studentNumber>
    </member>
    <member>
      <name>Induwara W.L.D.T</name>
      <studentNumber>EC/2022/003</studentNumber>
    </member>
  </developers>
</spaceExploration>`;

// Parse XML string into an XML DOM Document
function getXmlDocument() {
  let xmlString = localStorage.getItem(STORAGE_KEY);
  if (!xmlString) {
    xmlString = DEFAULT_XML;
    localStorage.setItem(STORAGE_KEY, xmlString);
  }
  const parser = new DOMParser();
  return parser.parseFromString(xmlString, 'application/xml');
}

// Serialize XML DOM Document back into storage
function saveXmlDocument(xmlDoc) {
  const serializer = new XMLSerializer();
  const xmlString = serializer.serializeToString(xmlDoc);
  localStorage.setItem(STORAGE_KEY, xmlString);
}

// Read all <project> elements from XML
function getProjects() {
  const xmlDoc = getXmlDocument();
  const nodes = xmlDoc.getElementsByTagName('project');
  const list = [];

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    list.push({
      id: node.getAttribute('id') || `proj-${i + 1}`,
      theme: parseInt(node.getAttribute('theme') || (i % SPACE_THEMES.length), 10),
      title: node.getElementsByTagName('title')[0]?.textContent || 'Untitled Mission',
      description: node.getElementsByTagName('description')[0]?.textContent || '',
      link: node.getElementsByTagName('link')[0]?.textContent || '#'
    });
  }
  return list;
}

// Append a new <project> node to XML
function addProjectToXml(title, description, link) {
  const xmlDoc = getXmlDocument();
  const projectsRoot = xmlDoc.getElementsByTagName('projects')[0];
  const existingCount = projectsRoot.getElementsByTagName('project').length;

  const newProject = xmlDoc.createElement('project');
  newProject.setAttribute('id', 'proj-' + Date.now());
  newProject.setAttribute('theme', String(existingCount % SPACE_THEMES.length));

  const titleEl = xmlDoc.createElement('title');
  titleEl.textContent = title.trim();

  const descEl = xmlDoc.createElement('description');
  descEl.textContent = description.trim();

  const linkEl = xmlDoc.createElement('link');
  linkEl.textContent = link.trim();

  newProject.appendChild(titleEl);
  newProject.appendChild(descEl);
  newProject.appendChild(linkEl);
  projectsRoot.appendChild(newProject);

  saveXmlDocument(xmlDoc);
}

// Read all 7 <member> elements from XML
function getDevelopers() {
  const xmlDoc = getXmlDocument();
  const nodes = xmlDoc.getElementsByTagName('member');
  const members = [];

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    members.push({
      name: node.getElementsByTagName('name')[0]?.textContent || 'Team Member',
      studentNumber: node.getElementsByTagName('studentNumber')[0]?.textContent || ''
    });
  }
  return members;
}

// Escape HTML entities safely
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Page 1: Home Page (Mission Cards & Project Details View)
function initHomePage() {
  const homeView = document.getElementById('homeView');
  const detailView = document.getElementById('projectDetailView');
  const projectsGrid = document.getElementById('projectsGrid');
  const backBtn = document.getElementById('backToHomeBtn');

  const projects = getProjects();

  function renderProjectCards() {
    projectsGrid.innerHTML = '';
    projects.forEach((proj) => {
      const theme = SPACE_THEMES[proj.theme % SPACE_THEMES.length];
      const card = document.createElement('article');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="card-visual" style="background: ${theme.bg};">
          <span class="planet-orb">${escapeHtml(theme.label)}</span>
        </div>
        <div class="card-content">
          <h3>${escapeHtml(proj.title)}</h3>
          <button type="button" class="btn btn-primary open-project-btn" data-id="${escapeHtml(proj.id)}">
            View Mission
          </button>
        </div>
      `;
      projectsGrid.appendChild(card);
    });

    document.querySelectorAll('.open-project-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectPage(btn.getAttribute('data-id'));
      });
    });
  }

  function openProjectPage(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;

    const theme = SPACE_THEMES[project.theme % SPACE_THEMES.length];
    document.getElementById('detailBanner').style.background = theme.bg;
    document.getElementById('detailTitle').textContent = project.title;
    document.getElementById('detailDescription').textContent = project.description;
    document.getElementById('launchProjectLink').href = project.link;

    homeView.classList.add('hidden');
    detailView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backBtn.addEventListener('click', () => {
    detailView.classList.add('hidden');
    homeView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  renderProjectCards();
}

// Page 2: Add Project Form Page
function initAddProjectPage() {
  const form = document.getElementById('newProjectForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('projectTitle').value;
    const link = document.getElementById('projectLink').value;
    const description = document.getElementById('projectDescription').value;

    if (!title.trim() || !link.trim() || !description.trim()) return;

    addProjectToXml(title, description, link);
    window.location.href = 'index.html';
  });
}

// Page 3: Development Team Page
function initTeamPage() {
  const teamGrid = document.getElementById('teamGrid');
  if (!teamGrid) return;

  const members = getDevelopers();
  teamGrid.innerHTML = '';

  members.forEach((member) => {
    const initials = member.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const card = document.createElement('div');
    card.className = 'member-card';
    card.innerHTML = `
      <div class="member-avatar">${escapeHtml(initials)}</div>
      <div class="member-name">${escapeHtml(member.name)}</div>
      <div class="member-id">${escapeHtml(member.studentNumber)}</div>
    `;
    teamGrid.appendChild(card);
  });
}

// Initialize current page
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page');
  if (page === 'home') initHomePage();
  if (page === 'add') initAddProjectPage();
  if (page === 'team') initTeamPage();
});