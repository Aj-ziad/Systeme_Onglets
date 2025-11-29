const content = [
  [
    "React is extremely popular",
    "it makes building complex , interative UI s a breese",
    "it s powerful & flexible ",
    "it has a very active and versatile ecosystem",
  ],
  ["Components , JSX & Props ", "Hooks (e.g , useEffects", "Dynamic rendering"],
  [
    "Official web page (react.dev)",
    "Next.js (FullStack frameWork)",
    "React Native (build native mobile apps with React)",
  ],
];

const why = document.getElementById("why");
const faetures = document.getElementById("faetures");
const resou = document.getElementById("resou");

const tabContent = document.getElementById("tab-content");

function displayContent(items) {
  tabContent.innerHTML = "";
  document.createElement("ul");
  document.createElement("li");
  for (let i = 0; i < items.length; i++) {
    li.innerHTML = items[i];
    ul.appendChild(li)
  }
  tabContent.appendChild(ul)
}

function highlightButton(btn){
    const buttons = document.querySelectorAll('menu button')
    buttons.forEach(btn => btn.classList.remove('active'))
    btn.classList.add('active')
}



 
