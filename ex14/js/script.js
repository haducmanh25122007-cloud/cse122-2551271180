"use strict";

const WONDERS = [
  {
    id: 1,
    name: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
    alt: "Vịnh Hạ Long với hàng dừa và bãi biển xanh",
  },
  {
    id: 2,
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
    alt: "Hang Sơn Đoòng với vòm hang và thảm thực vật xanh",
  },
  {
    id: 3,
    name: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc hùng vĩ giữa núi non Cao Bằng",
  },
  {
    id: 4,
    name: "Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg",
    alt: "Biển mây trên đỉnh Fansipan ở Lào Cai",
  },
  {
    id: 5,
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg",
    alt: "Chợ nổi và thuyền buôn trên Đồng bằng sông Cửu Long",
  },
  {
    id: 6,
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.jpg",
    alt: "Hệ thống thạch nhũ kỳ vĩ trong Động Phong Nha",
  },
];

function createWonderCard(wonder) {
  const card = document.createElement("article");
  card.className = "wonder-card";
  card.tabIndex = 0;

  const img = document.createElement("img");
  img.className = "wonder-image";
  img.src = wonder.image;
  img.alt = wonder.alt;
  img.width = 400;
  img.height = 220;
  if (wonder.id > 3) {
    img.loading = "lazy";
  }

  const body = document.createElement("div");
  body.className = "wonder-body";

  const heading = document.createElement("h2");
  heading.textContent = `${wonder.id}. ${wonder.name}`;

  const desc = document.createElement("p");
  desc.textContent = wonder.description;

  body.append(heading, desc);
  card.append(img, body);
  return card;
}

function renderWonders() {
  const grid = document.querySelector(".wonders-grid");
  if (!grid) {
    return;
  }

  const fragment = document.createDocumentFragment();
  WONDERS.forEach((wonder) => {
    fragment.appendChild(createWonderCard(wonder));
  });

  grid.replaceChildren(fragment);
}

renderWonders();
