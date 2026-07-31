const places = [
  {
    name: "인천진산과학고",
    category: "학교",
    emoji: "🏫",
    intro: "1학년 통합사회를 가르치는 지리교사로서 매일 출근하는 학교",
    address: "인천광역시 부평구 굴포로 194-9",
    lat: 37.5133,
    lng: 126.7437
  },
  {
    name: "트레이더스 인천구월점",
    category: "쇼핑",
    emoji: "🛒",
    intro: "인천에서 생활하며 장을 보는 대형마트",
    address: "인천광역시 남동구 구월로 123",
    lat: 37.4550,
    lng: 126.7310
  },
  {
    name: "인천 모래내시장",
    category: "시장",
    emoji: "🍜",
    intro: "인천의 지역 경제와 먹거리를 느낄 수 있는 전통시장",
    address: "인천광역시 남동구 구월로 62",
    lat: 37.4567,
    lng: 126.7318
  },
  {
    name: "롯데백화점 인천점",
    category: "쇼핑",
    emoji: "🏬",
    intro: "인천 시내에서 쇼핑과 외출을 즐기는 백화점",
    address: "인천광역시 미추홀구 연남로 35",
    lat: 37.4636,
    lng: 126.6506
  },
  {
    name: "송도 트리플스트리트",
    category: "문화·쇼핑",
    emoji: "🛍️",
    intro: "신도시 송도의 도시 공간을 산책하며 즐기는 거리",
    address: "인천광역시 연수구 송도동 168-4",
    lat: 37.3815,
    lng: 126.6608
  },
  {
    name: "인천대공원",
    category: "자연·휴식",
    emoji: "🌳",
    intro: "자연과 도시를 연결하는, 쉬어가기 좋은 녹색 공간",
    address: "인천광역시 남동구 장수동 746",
    lat: 37.4482,
    lng: 126.7523
  }
];

const map = L.map("map");

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

function createEmojiIcon(emoji) {
  return L.divIcon({
    className: "emoji-marker",
    html: emoji,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18]
  });
}

function createPopupContent(place) {
  return `
    <div class="popup">
      <div class="popup-name">${place.name}</div>
      <span class="popup-category">${place.category}</span>
      <p class="popup-intro">${place.intro}</p>
      <p class="popup-address">${place.address}</p>
    </div>
  `;
}

const bounds = [];

places.forEach((place) => {
  const marker = L.marker([place.lat, place.lng], {
    icon: createEmojiIcon(place.emoji)
  }).addTo(map);

  marker.bindPopup(createPopupContent(place));
  bounds.push([place.lat, place.lng]);
});

map.fitBounds(bounds, { padding: [50, 50] });

const legendList = document.getElementById("legend-list");
const seen = new Set();

places.forEach((place) => {
  const key = `${place.emoji}-${place.category}`;
  if (seen.has(key)) return;
  seen.add(key);

  const li = document.createElement("li");
  li.textContent = `${place.emoji} ${place.category}`;
  legendList.appendChild(li);
});
