let goals = JSON.parse(localStorage.getItem("malharGoals")) || [];

function saveGoals() {
  localStorage.setItem("malharGoals", JSON.stringify(goals));
}

const baseStyle = document.createElement("style");
baseStyle.textContent = `
*{
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

body {
  font-family: "Nunito", sans-serif;
  background: #ffead5ff;
  color: #1c0e06;
  min-height: 100vh;
}
`;
document.head.appendChild(baseStyle);

const animationStyle = document.createElement("style");
animationStyle.textContent = `
@keyframes bop {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

`;
document.head.appendChild(animationStyle);

const nav = document.createElement("nav");
nav.style.cssText = `
  background: #ff6b2b;
  position: sticky;
  top: 0;
  z-index:100;
  height: 64px;
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 4px 20px #ff6b2b66;
`;

const logo = document.createElement("div");
logo.style.display = "flex";
logo.style.alignItems = "center";
logo.style.gap = "10px";

const fire = document.createElement("span");
fire.textContent = "🔥";
fire.style.fontSize = "28px";
fire.style.display = "inline-block";
fire.style.animation = "bop 1.5s ease-in-out infinite";

const head = document.createElement("h1");
head.textContent = "Malhar House";
head.style.fontFamily = '"Baloo 2", cursive';
head.style.fontSize = "30px";
head.style.fontWeight = "800";
head.style.color = "white";
head.style.margin = "0";

logo.appendChild(fire);
logo.appendChild(head);

const btnWrapper = document.createElement("div");
btnWrapper.style.display = "flex";
btnWrapper.style.gap = "10px";

function createNavButton(text) {
  const btn = document.createElement("button");
  btn.textContent = text;
  btn.style.cssText = `
    padding: 8px 20px;
    border-radius: 999px;
    border: none;
    cursor: pointer;
    font-family: "Nunito", sans-serif;
    font-size: 13px;
    font-weight: 700;
    background: rgba(255,255,255,0.2);
    color: white;
    transition: all 0.2s ease;
  `;

  btn.onmouseenter = () => {
    btn.style.background = "white";
    btn.style.color = "#ff6b2b";
  };

  btn.onmouseleave = () => {
    btn.style.background = "rgba(255,255,255,0.2)";
    btn.style.color = "white";
  };

  return btn;
}

const goalBtn = createNavButton("✏️ Goal Daalo");
const dashBtn = createNavButton("📊 Dashboard");

goalBtn.onclick = () => {
  mainContainer.innerHTML = "";
  goalPage.style.display = "block";
};

btnWrapper.appendChild(goalBtn);
btnWrapper.appendChild(dashBtn);

nav.appendChild(logo);
nav.appendChild(btnWrapper);

document.body.appendChild(nav);

const goalPage = document.createElement("div");
document.body.appendChild(goalPage);

// hero section

const hero = document.createElement("section");
hero.style.cssText = `
background: #ffead5ff;
padding: 60px 20px`;

document.body.appendChild(hero);

const heroInner = document.createElement("div");
heroInner.style.cssText = `
  max-width: 900px;
  margin: 0 auto;
`;
hero.appendChild(heroInner);

goalPage.appendChild(hero);

const badge = document.createElement("div");
badge.textContent = "🏆 MALHAR HOUSE • GOAL TRACKER";

badge.style.cssText = `
  display: inline-block;
  background: #f9d7c7;
  color: #ff6b2b;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 25px;
`;

heroInner.appendChild(badge);

const title1 = document.createElement("h2");
title1.textContent = "Apna Goal Likho.";
title1.style.cssText = `
  font-size: 48px;
  font-weight: 800;
  margin-bottom: 10px;
  color: #1c0e06;
`;

heroInner.appendChild(title1);

const title2 = document.createElement("h2");
title2.textContent = "Dashboard Pe Dikhao!";
title2.style.cssText = `
  font-size: 48px;
  font-weight: 800;
  color: #ff6b2b;
  margin-bottom: 20px;
`;

heroInner.appendChild(title2);

const desc = document.createElement("p");
desc.textContent =
  "Apna naam aur goal type karo. Jab goal poora ho jaye, dashboard pe tick kar do!";

desc.style.cssText = `
  font-size: 16px;
  color: #5c4033;
  max-width: 600px;
  line-height: 1.6;
`;

heroInner.appendChild(desc);

// input section

const card = document.createElement("div");

card.style.cssText = `
max-width: 700px;
margin: 40px auto;
padding: 30px;
border-radius: 16px;
background: #f4f1ee;
border: 1px solid #e2cfc0;
`;

document.body.appendChild(card);

const nameLabel = document.createElement("label");
nameLabel.textContent = "Your Name";

nameLabel.style.cssText = `
display: block;
font-size: 13px;
margin-bottom: 6px;
font-weight:bold;
`;
card.appendChild(nameLabel);

const nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.placeholder = "Like: Parmeet, Nisha, Sweta....";

nameInput.style.cssText = `
width: 100%;
padding: 12px;
border-radius: 8px;
border: 1px solid #d8bfae;
margin-bottom: 20px;
`;

card.appendChild(nameInput);

const goalLabel = document.createElement("label");
goalLabel.textContent = "Your Goal";

goalLabel.style.cssText = `
display: block;
font-size: 13px;
margin-bottom: 6px;
font-weight: bold;
`;
card.appendChild(goalLabel);

const goalInput = document.createElement("textarea");
goalInput.placeholder = "like: I will do 5 array flowchart..";

goalInput.style.cssText = `
width: 100%;
padding: 12px;
border-radius: 8px;
border: 1px solid #d8bfae;
height: 100px;
margin-bottom: 25px;
`;

card.appendChild(goalInput);

const addBtn = document.createElement("button");
addBtn.textContent = "+ Goal Add kro ";

addBtn.style.cssText = `
width: 100%;
padding: 14px;
border-radius: 12px;
border: none;
background: linear-gradient(to right, #ff6a2f, #ff8f5a);
font-size: 15px;
cursor: pointer;
`;

card.appendChild(addBtn);
goalPage.appendChild(card);

addBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const text = goalInput.value.trim();

  if (!name || !text) {
    alert("Please fill all fields");
    return;
  }

  goals.push({
    name: name,
    text: text,
    done: false,
  });

  saveGoals();

  nameInput.value = "";
  goalInput.value = "";
});

const mainContainer = document.createElement("div");
document.body.appendChild(mainContainer);

// Dashboard

function showDashboardPage() {
  mainContainer.innerHTML = "";

  const dashboardPage = document.createElement("div");

  dashboardPage.style.cssText = `
  padding:40px 20px;
  background: #ffead5ff;
  min-height:100vh;
  font-family:"Nunito",sans-serif;
  `;

  const title = document.createElement("h1");
  title.innerHTML = `Malhar <span style="color:#ff6b2b">Goals</span> Board 🏆`;
  title.style.marginBottom = "30px";
  dashboardPage.appendChild(title);

  const goalContainer = document.createElement("div");
  goalContainer.id = "goalContainer";
  goalContainer.style.marginTop = "30px";

  dashboardPage.appendChild(goalContainer);

  // STATS
  const statsWrap = document.createElement("div");
  statsWrap.style.cssText = `
  display:flex;
  gap:20px;
  flex-wrap:wrap;
  margin-bottom:30px;
  margin-left: 50px;
  margin-right: 50px;
  `;
  dashboardPage.appendChild(statsWrap);

  function createStatCard(icon, number, label) {
    const card = document.createElement("div");
    card.style.cssText = `
    flex:1;
    min-width:90px;
    background:white;
    border-radius:16px;
    padding:30px;
    text-align:center;
    border:1px solid #ffffffff;
    `;

    const i = document.createElement("div");
    i.textContent = icon;
    i.style.fontSize = "28px";

    const num = document.createElement("h2");
    num.textContent = number;
    num.style.margin = "10px 0";

    const lab = document.createElement("p");
    lab.textContent = label;

    card.append(i, num, lab);
    return { card, num };
  }

  const totalStat = createStatCard("🎯", 0, "Total Goals");
  const doneStat = createStatCard("✅", 0, "Ho Gaye");
  const pendingStat = createStatCard("⏳", 0, "Baki Hai");

  statsWrap.append(totalStat.card, doneStat.card, pendingStat.card);

  // SEARCH
  const search = document.createElement("input");
  search.placeholder = "🔍 Naam ya goal se dhundo...";
  search.style.cssText = `
  width:100%;
  padding:10px;
  border-radius:10px;
  border:1px solid #d8bfae;
  margin-bottom:20px;
  `;
  dashboardPage.appendChild(search);

  // GOAL LIST
  const goalList = document.createElement("div");
  dashboardPage.appendChild(goalList);

  // STATE

  let filter = "all";

  //RENDER
  function renderGoals() {
    goalList.innerHTML = "";

    let filtered = goals.filter((g) => {
      if (filter === "done") return g.done;
      if (filter === "pending") return !g.done;
      return true;
    });

    filtered = filtered.filter(
      (g) =>
        g.name.toLowerCase().includes(search.value.toLowerCase()) ||
        g.text.toLowerCase().includes(search.value.toLowerCase()),
    );

    filtered.forEach((goal, index) => {
      const item = document.createElement("div");
      item.style.cssText = `
      background:#fff;
      padding:15px;
      border-radius:12px;
      margin-bottom:10px;
      display:flex;
      justify-content:space-between;
      align-items:center;
      border:1px solid #e2cfc0;
      `;

      const info = document.createElement("div");
      info.innerHTML = `<strong>${goal.name}</strong><br>${goal.text}`;
      if (goal.done) info.style.textDecoration = "line-through";

      const actions = document.createElement("div");

      const toggleBtn = document.createElement("button");
      toggleBtn.textContent = "✔";
      toggleBtn.onclick = () => {
        goal.done = !goal.done;
        updateStats();
        renderGoals();
      };

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "❌";
      deleteBtn.onclick = () => {
        const realIndex = goals.indexOf(goal);
        goals.splice(realIndex, 1);
        saveGoals();

        updateStats();
        renderGoals();
      };

      actions.append(toggleBtn, deleteBtn);
      item.append(info, actions);
      goalList.appendChild(item);
    });
  }

  function updateStats() {
    totalStat.num.textContent = goals.length;
    doneStat.num.textContent = goals.filter((g) => g.done).length;
    pendingStat.num.textContent = goals.filter((g) => !g.done).length;
  }

  search.oninput = renderGoals;
  saveGoals();
  updateStats();
  renderGoals();

  mainContainer.appendChild(dashboardPage);
}

dashBtn.onclick = () => {
  goalPage.style.display = "none";
  showDashboardPage();
};
