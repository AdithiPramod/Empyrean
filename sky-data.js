const BASE_STARS = [
  { name:"Sirius", x:20, y:18, big:true, description:"The brightest star in the night sky, in Canis Major." },
  { name:"Polaris", x:43, y:35, description:"The North Star, sitting close to the north celestial pole." },
  { name:"Vega", x:70, y:60, big:true, description:"A bright star in the constellation Lyra." },
  { name:"Betelgeuse", x:80, y:25, description:"A red supergiant star in the constellation Orion." },
  { name:"Rigel", x:35, y:75, description:"A luminous blue supergiant in Orion." },
  { name:"Arcturus", x:15, y:47, big:true, description:"A bright orange giant star in Boötes." }
];
const BASE_LINES = [[0,1],[1,2],[1,3],[5,4],[0,4]];

const CONSTELLATIONS = {
  "Orion": {
    story: "Orion is a prominent constellation named after a hunter in Greek mythology. Its three aligned belt stars make it easy to recognise, and it hosts two of the brightest stars in the sky.",
    stars: [
      { name:"Meissa", x:50, y:10, description:"The hunter's head — a hot blue giant in a triple system." },
      { name:"Betelgeuse", x:29, y:30, big:true, description:"A red supergiant marking Orion's shoulder; it will one day explode as a supernova." },
      { name:"Bellatrix", x:70, y:27, description:"The 'Amazon Star', a blue-white giant forming the other shoulder." },
      { name:"Alnitak", x:41, y:51, description:"Eastern star of Orion's Belt, a hot blue supergiant." },
      { name:"Alnilam", x:50, y:50, big:true, description:"The central Belt star, a blue supergiant about 2,000 light-years away." },
      { name:"Mintaka", x:59, y:51, description:"Western Belt star, actually a multiple star system." },
      { name:"Saiph", x:36, y:81, description:"Orion's eastern knee, a blue supergiant." },
      { name:"Rigel", x:65, y:79, big:true, description:"Orion's western foot — one of the most luminous stars known." }
    ],
    lines: [[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[3,6],[5,7]]
  },
  "Ursa Major": {
    story: "Ursa Major is a large northern constellation containing the famous Big Dipper asterism. Its pointer stars lead the way to Polaris.",
    stars: [
      { name:"Dubhe", x:16, y:22, big:true, description:"The upper pointer star of the Big Dipper's bowl, an orange giant." },
      { name:"Merak", x:30, y:33, description:"The lower pointer star; a line from Merak through Dubhe points to Polaris." },
      { name:"Phecda", x:40, y:48, description:"A white main-sequence star in the bowl of the Dipper." },
      { name:"Megrez", x:52, y:42, description:"The faintest of the seven Dipper stars, joining bowl to handle." },
      { name:"Alioth", x:63, y:32, big:true, description:"The brightest star in Ursa Major, a peculiar magnetic star." },
      { name:"Mizar", x:75, y:23, description:"A famous double star, with the companion Alcor nearby." },
      { name:"Alkaid", x:87, y:15, description:"The star at the very tip of the Dipper's handle." }
    ],
    lines: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]
  },
  "Cassiopeia": {
    story: "Cassiopeia is recognisable by its distinctive W-shaped pattern of five bright stars, circling the pole opposite the Big Dipper.",
    stars: [
      { name:"Caph", x:13, y:74, description:"A yellow-white giant at one end of the Queen's W." },
      { name:"Schedar", x:30, y:40, big:true, description:"An orange giant and the brightest star in Cassiopeia." },
      { name:"Gamma Cassiopeiae", x:47, y:72, description:"An eruptive variable star that spins near break-up speed." },
      { name:"Ruchbah", x:64, y:40, description:"An eclipsing binary in the centre of the W pattern." },
      { name:"Segin", x:82, y:74, description:"A blue-white giant closing the W shape." }
    ],
    lines: [[0,1],[1,2],[2,3],[3,4]]
  },
  "Scorpius": {
    story: "Scorpius is a zodiac constellation famous for its curved, stinger-tipped shape and its bright red heart, Antares.",
    stars: [
      { name:"Graffias", x:20, y:14, description:"A binary star forming one of the Scorpion's claws." },
      { name:"Dschubba", x:31, y:27, description:"The Scorpion's forehead, a variable blue star." },
      { name:"Antares", x:43, y:42, big:true, description:"The red supergiant heart of Scorpius — 'rival of Mars'." },
      { name:"Sargas", x:58, y:57, description:"A yellow giant marking the curve of the Scorpion's tail." },
      { name:"Shaula", x:71, y:71, big:true, description:"The 'stinger' — a blue-white giant pair at the tail's tip." },
      { name:"Lesath", x:80, y:81, description:"A blue subgiant sitting close beside Shaula in the stinger." }
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5]]
  },
  "Leo": {
    story: "Leo is a zodiac constellation associated with a lion, recognisable by the backward-question-mark Sickle of stars above Regulus.",
    stars: [
      { name:"Regulus", x:18, y:80, big:true, description:"The 'Little King' — a hot blue star marking the Lion's heart." },
      { name:"Eta Leonis", x:21, y:64, description:"A blue-white supergiant in the Sickle of Leo." },
      { name:"Algieba", x:30, y:50, description:"A splendid golden double star in the Lion's mane." },
      { name:"Adhafera", x:42, y:37, description:"A white giant forming the curve of the Sickle." },
      { name:"Rasalas", x:55, y:29, description:"An orange giant at the top of the Sickle's hook." },
      { name:"Zosma", x:62, y:64, description:"A white subgiant marking the Lion's back." },
      { name:"Chort", x:67, y:74, description:"A white giant on the Lion's flank." },
      { name:"Denebola", x:86, y:68, big:true, description:"The Lion's tail, a bright blue-white star." }
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[5,7]]
  }
};

const SKY_OBJECTS = [
  {name:"Betelgeuse", constellation:"Orion", ra:5.9195, dec:7.4071, description:"A red supergiant and one of Orion's brightest stars."},
  {name:"Rigel", constellation:"Orion", ra:5.2423, dec:-8.2016, description:"A brilliant blue supergiant in Orion."},
  {name:"Bellatrix", constellation:"Orion", ra:5.4189, dec:6.3497, description:"A bright blue giant in Orion."},
  {name:"Dubhe", constellation:"Ursa Major", ra:11.0621, dec:61.7510, description:"A bright star in the Big Dipper asterism."},
  {name:"Merak", constellation:"Ursa Major", ra:11.0307, dec:56.3824, description:"One of the two pointer stars of the Big Dipper."},
  {name:"Schedar", constellation:"Cassiopeia", ra:0.6751, dec:56.5373, description:"A prominent orange giant in Cassiopeia."},
  {name:"Caph", constellation:"Cassiopeia", ra:0.1529, dec:59.1498, description:"A bright star at one end of Cassiopeia's W shape."},
  {name:"Regulus", constellation:"Leo", ra:10.1395, dec:11.9672, description:"The bright heart of the constellation Leo."},
  {name:"Denebola", constellation:"Leo", ra:11.8177, dec:14.5721, description:"A bright star marking the lion's tail."},
  {name:"Antares", constellation:"Scorpius", ra:16.4901, dec:-26.4320, description:"A red supergiant at the heart of Scorpius."},
  {name:"Shaula", constellation:"Scorpius", ra:17.5601, dec:-37.1038, description:"A bright star near the Scorpion's stinger."},
  {name:"Vega", constellation:"Lyra", ra:18.6156, dec:38.7837, description:"One of the brightest stars in Earth's night sky."},
  {name:"Deneb", constellation:"Cygnus", ra:20.6905, dec:45.2803, description:"A luminous supergiant forming the Northern Cross."},
  {name:"Altair", constellation:"Aquila", ra:19.8464, dec:8.8683, description:"A bright star in the constellation Aquila."},
  {name:"Sirius", constellation:"Canis Major", ra:6.7525, dec:-16.7161, description:"The brightest star in the night sky."},
  {name:"Aldebaran", constellation:"Taurus", ra:4.5987, dec:16.5093, description:"An orange giant in Taurus, marking the Bull's eye."}
];

const PLANETS = [
  { name:"Mercury", image:"https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=500&q=80", description:"The smallest planet and the closest to the Sun." },
  { name:"Venus", image:"https://images.unsplash.com/photo-1614732484003-ef9881555dc3?w=500&q=80", description:"Our hottest planet, covered by thick clouds." },
  { name:"Earth", image:"https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=500&q=80", description:"Our home planet, the only known world with life." },
  { name:"Mars", image:"https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=500&q=80", description:"The Red Planet, home to the largest volcano in the solar system." },
  { name:"Jupiter", image:"https://images.unsplash.com/photo-1630839437035-dac17da580d0?w=500&q=80", description:"The largest planet, famous for its Great Red Spot." },
  { name:"Saturn", image:"https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=500&q=80", description:"A gas giant famous for its spectacular ring system." },
  { name:"Uranus", image:"https://images.unsplash.com/photo-1614314107768-6018061b5b72?w=500&q=80", description:"An ice giant that rotates on its side." },
  { name:"Neptune", image:"https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=500&q=80", description:"A distant blue ice giant with powerful winds." }
];