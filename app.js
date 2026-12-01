const categories = [
  { id: "aesthetic", name: "Trending aesthetic", short: "Aesthetic", icon: "♡", text: true, entries: [
    ["⋆. 𐙚˚࿔ 𝐧𝐚𝐦𝐞 𝜗𝜚˚⋆","Name frame","bio name username"],["≽^• ˕ • ྀི≼","Kitty face","cat"],["ᥫ᭡","Little bow","ribbon"],["૮꒰ ˶• ༝ •˶꒱ა ♡","Bunny love","rabbit heart"],
    ["°❀⋆.ೃ࿔*:･","Flower trail","divider"],["‎ . ݁⋆ ۶ৎ ݁˖ . ݁","Ribbon sparkle","bow"],["⋆˚꩜｡","Swirl star","sparkles"],["▶︎ •၊၊||၊|။||||| 0:10","Voice note","music audio"],
    ["────୨ৎ────","Ribbon divider","bow line"],["꧁⎝ 𓆩༺✧༻𓆪 ⎠꧂","Royal frame","name gamer"],["𝜗ৎ","Tiny bow","ribbon"],["✮⋆˙","Shooting star","sparkles"],
    ["𓇼 ⋆.˚ 𓆉 𓆝 𓆡⋆.˚ 𓇼","Under the sea","ocean fish turtle"],["ᯓᡣ𐭩","Flying letter","love mail"],["𐔌՞ ܸ.ˬ.ܸ՞𐦯","Sleepy kitty","cat"],["⋆˙⟡","Twinkle","sparkles"],
    ["⊹ ࣪ ˖","Fairy dust","sparkles"],["˚₊‧꒰ა ♡ ໒꒱ ‧₊˚","Heart hug","love"],["⊹₊˚‧︵‿₊୨ᰔ୧₊‿︵‧˚₊⊹","Cloud divider","line border"],["≽^•⩊•^≼","Smiling kitty","cat"],
    ["⋆｡ﾟ☁︎｡⋆｡ ﾟ☾ ﾟ｡⋆","Cloud dreams","night moon"],["ʚ♡ɞ","Butterfly heart","love wings"],["⸜(｡˃ ᵕ ˂ )⸝♡","Yay!","happy celebrate"],["ᓚᘏᗢ","Cat loaf","kitty"],
    [".⋆❀°","Petal fall","flower"],["⋆.𐙚 ̊","Bow sparkle","ribbon"],[">⩊<","Squish face","cute"],["୨ৎ","Mini ribbon","bow"],
    ["✮ ⋆ ˚｡𖦹 ⋆｡°✩","Starry night","sparkles"],["•ﻌ•","Puppy nose","dog"],[". ݁₊ ⊹ . ݁ ⟡ ݁ . ⊹ ₊ ݁.","Sparkle line","divider"],["𖹭","Tiny heart","love"],
    ["𖦹","Little orbit","circle"],["‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙","Gothic frame","dark cross"],["⋆⭒˚.⋆","Night sky","stars"],["𐔌՞. .՞𐦯","Peeking kitty","cat"],
    ["ﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـ","Heartbeat","love pulse"],["ꨄ︎","Lace heart","love"],["꒰১ ໒꒱","Cozy frame","bracket"],["ᝰ.ᐟ","Little note","write"],
    [".✦ ݁˖","Star dust","sparkles"],["⚝","Outlined star","sparkles"],["૮ ྀིᴗ͈ . ᴗ͈ ྀིა","Sleepy bunny","rabbit"],["ᶻ 𝗓 𐰁","Sleepy zzz","sleep"],
    ["⚞^. .^⚟","Curious kitty","cat"],["──── ୨୧ ────","Bow divider","ribbon line"],["╰┈➤","Little arrow","pointer"],["⏔⏔⏔ ꒰ ᧔ෆ᧓ ꒱ ⏔⏔⏔","Heart scallop","love border"],
    ["۶ৎ","Soft ribbon","bow"],["˖ ݁♬⋆.˚𝄞","Melody","music song"],["𓂃 ࣪⋆","Feather float","sparkles"],["⋆˚࿔","Swirl","sparkles"],
    ["₍^. .^₎Ⳋ","Cat tail","kitty"],["𓍯𓂃","Thread","line"],["౨ৎ","Bow wink","ribbon"],["･ ༝ ･","Tiny face","cute"],
    ["✎﹏﹏﹏﹏","Write here","pencil"],["𖥻 ׁ ׅ title ! ﹒ ◡◡","Title tag","heading"],["☆⋆｡𖦹°‧★","Star trail","sparkles"],["˙ᵕ˙","Tiny smile","happy"],
    ["⫘⫘⫘⫘⫘⫘","Pattern line","divider"],["𓆩♡𓆪","Winged heart","love"],["── ⋆⋅☆⋅⋆ ──","Star divider","line"],["⋆˚☆˖°⋆｡° ✮˖ ࣪ ⊹⋆.˚","Galaxy","stars sparkles"],
    ["જ⁀➴","Cupid arrow","love"],["‧₊˚♪ 𝄞₊˚⊹","Song sparkle","music"],["ᡣ𐭩","Love letter","mail"],["ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧","Wink thumbs up","good"],
    ["₍^. .^₎⟆","Kitty sit","cat"],["𓊆❤︎𓊇","Heart box","love"],["☾𖤓","Sun & moon","night day"],["✦•┈๑⋅⋯ ⋯⋅๑┈•✦","Sparkle border","divider"],
    ["⋆⊱༻𖥸༺⊰⋆","Ornament","frame"],["ᨳ𐔌՞҂ ˕ ֊՞𐦯ᜊ","Grumpy kitty","cat"],["꒷꒦︶꒷꒦︶ ๋ ࣭ ⭑꒷꒦","Lace edge","divider"],["⋆｡‧˚ʚ♡ɞ˚‧｡⋆","Heart wings","love butterfly"],
    ["૮₍ ˃ ⤙ ˂ ₎ა","Pouty bunny","rabbit"],["(˶>⩊<˶)","Excited squish","happy"],["/ᐠ｡ꞈ｡ᐟ\\","Kitty cat","cat"],["ฅ^._.^ฅ","Paw kitty","cat"],
    ["❤︎","Mono heart","love black"],["☁︎","Mono cloud","sky"],["꒰ᐢ. .ᐢ꒱","Bunny ears","rabbit"],["ᐢ..ᐢ","Tiny bunny","rabbit"],
    ["(っ◞‸◟ c)","Sad hug","comfort"],["(╥﹏╥)","Crying","sad tears"],["(ㅅ´ ˘ `)","Hopeful","please"],["𓂃✍︎","Writing","pen"],
    ["☕︎","Mono coffee","drink"],["⚡︎","Mono spark","lightning"]
  ] },
  { id: "faces", name: "Smileys & feelings", short: "Smileys", icon: "😊", entries: [
    ["🥹","Happy tears","touched adorable"],["😊","Blushing smile","happy sweet"],["🥰","Feeling loved","love hearts"],["😍","Heart eyes","love crush"],["😘","Blowing a kiss","love kiss"],["😚","Sweet kiss","love"],["🤗","Big hug","warm love"],["🤭","Little giggle","laugh shy"],["🫣","Peeking","shy"],["😌","At peace","calm relaxed"],["😇","Little angel","innocent"],["☺️","Soft smile","happy"],["😋","Yummy","food delicious"],["😛","Playful","tongue"],["😜","Cheeky wink","playful"],["😉","Wink","flirt"],["😁","Big smile","happy"],["😄","Happy smile","laugh"],["😆","So funny","laugh"],["😂","Happy laughing","tears"],["🤣","Can't stop laughing","funny"],["🙂","Little smile","happy"],["🙃","Upside down","silly"],["🫠","Melting","warm shy"],["🥺","Pretty please","puppy eyes"],["😴","Sleepy","sleep dream"],["🥱","Little yawn","sleep"],["🤤","Daydreaming","food"],["🤩","Star eyes","excited"],["🥳","Party time","celebrate birthday"],["😎","Feeling cool","sunglasses"],["🤓","Little nerd","glasses"],["😶‍🌫️","Head in clouds","dream"],["😮‍💨","Little sigh","relief"],["🤠","Howdy","cowboy"],["😽","Kitty kiss","cat"],["😻","Kitty love","cat heart"],["😸","Happy kitty","cat"],["😺","Kitty smile","cat"],["😹","Kitty giggles","cat laugh"],["😿","Kitty tears","cat sad"],["🙈","Can't look","monkey shy"],["🙉","Can't hear","monkey"],["🙊","Little secret","monkey"]
  ] },
  { id: "hearts", name: "Hearts & love", short: "Hearts", icon: "🤍", entries: [
    ["🤍","White heart","love soft"],["🩷","Pink heart","love"],["💗","Growing heart","love"],["💖","Sparkling heart","love sparkles"],["💕","Two hearts","love"],["💘","Cupid's heart","love arrow"],["💝","Gift heart","love bow"],["💞","Dancing hearts","love"],["💓","Beating heart","love"],["💟","Heart decoration","love"],["❤️","Red heart","love"],["🧡","Orange heart","love"],["💛","Yellow heart","love sunshine"],["💚","Green heart","love nature"],["🩵","Light blue heart","love sky"],["💙","Blue heart","love"],["💜","Purple heart","love"],["🤎","Brown heart","love"],["🖤","Black heart","love"],["🩶","Gray heart","love"],["❤️‍🩹","Healing heart","love care"],["❤️‍🔥","Heart on fire","love"],["🫶","Heart hands","love hands"],["💌","Love letter","mail"],["💋","Kiss mark","love"],["💐","Flower bouquet","love flowers"],["💍","Little promise","ring love"],["🕊️","Peace dove","love bird"]
  ] },
  { id: "nature", name: "Flowers & nature", short: "Nature", icon: "🌷", entries: [
    ["🌷","Tulip","flower pink spring"],["🌸","Cherry blossom","flower pink spring"],["🌼","Daisy","flower"],["🌻","Sunflower","flower yellow"],["🌺","Hibiscus","flower tropical"],["🪷","Lotus","flower calm"],["🌹","Rose","flower love"],["🏵️","Rosette","flower"],["🪻","Hyacinth","flower purple"],["🌿","Little sprig","leaf green"],["🍀","Lucky clover","leaf luck"],["☘️","Shamrock","leaf green"],["🍃","Leaf in the breeze","nature"],["🌱","Little seedling","plant grow"],["🪴","Potted plant","leaf"],["🌵","Cactus","plant"],["🌾","Golden wheat","plant autumn"],["🍁","Maple leaf","autumn"],["🍂","Fallen leaves","autumn"],["🍄","Mushroom","forest"],["🍄‍🟫","Forest mushroom","brown"],["🌲","Pine tree","forest"],["🌳","Leafy tree","forest"],["🌴","Palm tree","beach"],["☀️","Sunshine","sun happy"],["🌤️","Little sunshine","sun cloud"],["☁️","Fluffy cloud","sky white"],["🌈","Rainbow","color sky"],["🌙","Crescent moon","night"],["🌛","Sleepy moon","night"],["🌝","Full moon","night"],["⭐","Little star","sparkles sky"],["🌟","Glowing star","sparkles"],["✨","Sparkles","stars magic"],["💫","Shooting star","sparkles"],["🪐","Little planet","space"],["❄️","Snowflake","winter white"],["☃️","Snow friend","winter"],["🫧","Bubbles","soft water"],["💧","Dewdrop","water"],["🌊","Ocean wave","water sea"],["🐚","Seashell","beach ocean"]
  ] },
  { id: "animals", name: "Animals & friends", short: "Animals", icon: "🐰", entries: [
    ["🧸","Teddy bear","toy cozy brown"],["🐰","Bunny","rabbit cute"],["🐻","Little bear","brown"],["🐻‍❄️","Polar bear","white"],["🐼","Panda","bear"],["🐨","Koala","bear"],["🐱","Kitten","cat"],["🐶","Puppy","dog"],["🦊","Fox","forest"],["🐹","Hamster","pet"],["🐭","Little mouse","pet"],["🐮","Baby cow","farm"],["🐷","Piglet","pink"],["🐸","Froggy","frog green"],["🐥","Baby chick","bird yellow"],["🐣","Hatching chick","bird egg"],["🐤","Little chick","bird"],["🐧","Penguin","bird"],["🐦","Little bird","fly"],["🦆","Duck","bird"],["🪿","Goose","bird"],["🦢","Swan","bird white"],["🦉","Owl","bird night"],["🦋","Butterfly","blue fly"],["🐝","Little bee","honey"],["🐞","Ladybug","luck"],["🐌","Tiny snail","slow"],["🦄","Unicorn","magic"],["🐴","Pony","horse"],["🦌","Little deer","forest"],["🐿️","Squirrel","forest"],["🦔","Hedgehog","forest"],["🦦","Otter","water"],["🦥","Sloth","sleep"],["🐾","Paw prints","cat dog"],["🐇","White rabbit","bunny"],["🐈","Little cat","kitten"],["🐩","Poodle","dog"],["🐑","Fluffy sheep","white"],["🦙","Llama","fluffy"],["🐢","Turtle","green"],["🐬","Dolphin","ocean"],["🐳","Little whale","ocean"],["🐙","Octopus","ocean"],["🪼","Jellyfish","ocean"],["🐠","Tropical fish","ocean"]
  ] },
  { id: "food", name: "Food & sweet treats", short: "Food", icon: "🍓", entries: [
    ["🍓","Strawberry","fruit red sweet"],["🍒","Cherries","fruit red"],["🍑","Peach","fruit pink"],["🍊","Tangerine","fruit orange"],["🍋","Lemon","fruit yellow"],["🍉","Watermelon","fruit summer"],["🍇","Grapes","fruit purple"],["🫐","Blueberries","fruit blue"],["🍎","Apple","fruit red"],["🍐","Pear","fruit green"],["🥝","Kiwi","fruit green"],["🥭","Mango","fruit"],["🍍","Pineapple","fruit tropical"],["🥥","Coconut","fruit tropical"],["🍌","Banana","fruit yellow"],["🥑","Avocado","green"],["🍅","Tomato","red"],["🥕","Carrot","bunny"],["🥐","Croissant","bakery breakfast"],["🥖","Baguette","bread"],["🥨","Pretzel","bakery"],["🥞","Pancakes","breakfast sweet"],["🧇","Waffle","breakfast sweet"],["🍰","Strawberry cake","dessert birthday"],["🧁","Cupcake","dessert sweet"],["🎂","Birthday cake","dessert party"],["🍪","Cookie","dessert sweet"],["🍩","Donut","dessert sweet"],["🍫","Chocolate","dessert sweet"],["🍬","Candy","dessert sweet"],["🍭","Lollipop","dessert sweet"],["🍮","Pudding","dessert sweet"],["🍨","Ice cream sundae","dessert sweet"],["🍦","Soft serve","dessert sweet"],["🍧","Shaved ice","dessert summer"],["🍡","Dango","dessert japanese"],["🍥","Fish cake","pink"],["🍙","Rice ball","japanese"],["🍱","Bento box","japanese"],["🍣","Sushi","japanese"],["🧋","Bubble tea","boba drink"],["🍵","Matcha tea","drink green"],["☕","Coffee","drink cozy"],["🥛","Glass of milk","drink white"],["🫖","Teapot","drink cozy"],["🍯","Honey pot","sweet bee"],["🧃","Juice box","drink"],["🥤","Little soda","drink"]
  ] },
  { id: "objects", name: "Objects & little things", short: "Objects", icon: "🎀", entries: [
    ["🎀","Pink bow","ribbon cute"],["🎁","Little gift","present bow birthday"],["🎈","Balloon","party birthday"],["🪄","Magic wand","sparkles"],["🪩","Disco ball","party"],["🎉","Confetti","celebrate party"],["🧶","Ball of yarn","cozy craft"],["🪡","Needle & thread","craft"],["🧵","Little thread","craft"],["🩰","Ballet slippers","pink dance"],["👑","Little crown","princess"],["👒","Sun hat","summer"],["🧣","Cozy scarf","winter"],["🧤","Mittens","winter"],["🧦","Cozy socks","winter"],["👜","Handbag","fashion"],["👛","Little purse","fashion"],["🪭","Folding fan","pretty"],["💎","Gemstone","sparkles"],["🪞","Pretty mirror","beauty"],["🪮","Hair comb","beauty"],["💄","Lipstick","beauty"],["🧴","Little lotion","care"],["🧼","Soap bubble","clean"],["🛁","Bubble bath","care"],["🕯️","Little candle","cozy light"],["💡","Bright idea","light"],["📖","Open book","read cozy"],["📚","Book stack","read"],["📓","Little notebook","write"],["✏️","Pencil","write"],["🖍️","Crayon","art"],["🎨","Paint palette","art"],["🖌️","Paintbrush","art"],["💿","Little CD","music"],["🎧","Headphones","music"],["🎵","Music note","song"],["🎶","Melody","music song"],["📷","Camera","photo"],["🧺","Picnic basket","cozy"],["🛋️","Cozy couch","home"],["🗝️","Secret key","vintage"],["🧷","Safety pin","craft"],["📎","Paperclip","stationery"],["🪽","Angel wing","white"],["🧩","Puzzle piece","game"],["🪁","Little kite","sky"],["🎠","Carousel horse","fairytale"]
  ] },
  { id: "symbols", name: "Symbols & sparkles", short: "Symbols", icon: "✧", entries: [
    ["♡","Soft heart","love white"],["♥","Classic heart","love"],["❥","Little love","heart"],["ღ","Sweet heart","love"],["❦","Floral heart","love flower"],["✧","Tiny sparkle","sparkles star"],["✦","Little sparkle","sparkles star"],["☆","Outline star","sparkles"],["★","Solid star","sparkles"],["✩","Pretty star","sparkles"],["✮","Fancy star","sparkles"],["✯","Twinkling star","sparkles"],["⋆","Mini star","sparkles"],["⊹","Little twinkle","sparkles"],["✴","Starburst","sparkles"],["✿","Little flower","daisy"],["❀","Outline flower","daisy"],["❁","Bloom","flower"],["❃","Petal","flower"],["☾","Little moon","night"],["☽","Moonrise","night"],["☼","Little sun","sunshine"],["☁","Soft cloud","sky white"],["☘","Lucky leaf","clover"],["♫","Sweet melody","music"],["♪","Little note","music"],["∞","Forever","love"],["୨୧","Little ribbon","bow"],["ʚɞ","Angel wings","butterfly"],["✎","Little pencil","write"],["☺","Simple smile","happy"],["☻","Happy face","smile"]
  ] },
  { id: "kaomoji", name: "Kaomoji & text faces", short: "Kaomoji", icon: "◡", text: true, entries: [
    ["(˶ᵔ ᵕ ᵔ˶)","Sweet smile","happy"],["(˶˃ ᵕ ˂˶)","Happy blush","shy"],["૮₍ ˶ᵔ ᵕ ᵔ˶ ₎ა","Little puppy","dog"],["(づ｡◕‿‿◕｡)づ","Sending hugs","love"],["(｡♥‿♥｡)","Heart eyes","love"],["(✿◠‿◠)","Flower smile","happy"],["(｡•́‿•̀｡)","Tiny smile","happy"],["(≧◡≦)","So excited","happy"],["(ᵔᴥᵔ)","Baby bear","animal"],["ʕ•ᴥ•ʔ","Little bear","animal"],["(=^･ω･^=)","Kitty face","cat"],["ฅ^•ﻌ•^ฅ","Cat paws","kitten"],["( ˘ ³˘)♥","Little kiss","love"],["(っ˘ω˘ς)","Cozy thoughts","calm"],["(๑˃ᴗ˂)ﻭ","You got this","happy"],["(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧","Magic sparkles","stars"],["♡(˃͈ દ ˂͈ ༶ )","Smooch","kiss love"],["(。-ω-)zzz","Sleepy little one","sleep"],["( •̀ ω •́ )✧","Feeling brave","confident"],["(´｡• ᵕ •｡`)","Gentle smile","happy"],["(๑>◡<๑)","Big happiness","smile"],["(づ￣ ³￣)づ","Hug & kiss","love"],["(◍•ᴗ•◍)","Soft & sweet","happy"],["٩(ˊᗜˋ*)و","Little celebration","happy party"]
  ] }
];

const emojis = categories.flatMap(category => category.entries.map(([glyph, name, tags]) => ({
  id: `${category.id}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  glyph, name, tags, category: category.id,
})));
const popularGlyphs = ["🌷","🎀","🧸","🤍","✨","🥹","🍓","🫧","🩷","🌸","🐰","☁️","🦋","💌","🍒","🪷","🥰","🌙","🫶","🍵","🦢","💖","🐾","🧁"];
const popular = popularGlyphs.map(glyph => emojis.find(emoji => emoji.glyph === glyph));
const curated = [...popular, ...emojis.filter(emoji => !popularGlyphs.includes(emoji.glyph))];
const byId = new Map(emojis.map(emoji => [emoji.id, emoji]));
const textCategories = new Set(categories.filter(item => item.text).map(item => item.id));
const trending = emojis.filter(emoji => emoji.category === "aesthetic").slice(0, 24);
const $ = selector => document.querySelector(selector);
const escapeHtml = value => value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
let view = "all";
let category = "all";
let combo = [];
let toastTimer;

function notify(message, error = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.className = `toast visible${error ? " error" : ""}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), error ? 5000 : 2600);
}

function readStored(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(value)) throw new Error("Invalid saved library");
    return value.filter(id => typeof id === "string" && byId.has(id));
  } catch (error) {
    console.error(`Unable to read ${key}`, error);
    notify("Your saved library couldn't be loaded. You can still explore and copy.", true);
    return [];
  }
}

let favorites = new Set(readStored("little-emoji-favorites"));
let recent = readStored("little-emoji-recent");

function persist(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key}`, error);
    notify("Your browser couldn't save this library. It will last for this visit only.", true);
  }
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
}

function buildNavigation() {
  $("#total-count").textContent = emojis.length;
  $("#hero-count").textContent = `${emojis.length}+`;
  $("#aesthetic-count").textContent = categories.find(item => item.id === "aesthetic").entries.length;
  $("#category-nav").innerHTML = categories.map(item => `<button class="side-link" data-category="${item.id}"><span class="category-icon">${item.icon}</span>${item.name}<span>${item.entries.length}</span></button>`).join("");
  $("#filter-tabs").innerHTML = `<button class="filter-tab active" data-category="all">${icon("grid")} All emojis</button>` + categories.map(item => `<button class="filter-tab" data-category="${item.id}"><span>${item.icon}</span>${item.short}</button>`).join("");
}

function results() {
  const query = $("#search").value.trim().toLocaleLowerCase();
  let list = view === "recent" ? recent.map(id => byId.get(id)) : [...curated];
  if (view === "favorites") list = list.filter(emoji => favorites.has(emoji.id));
  if (view === "popular") list = [...popular];
  if (category !== "all") list = list.filter(emoji => emoji.category === category);
  if (query) list = list.filter(emoji => `${emoji.glyph} ${emoji.name} ${emoji.tags} ${categories.find(item => item.id === emoji.category).name}`.toLocaleLowerCase().includes(query));
  if ($("#sort").value === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function fitSymbols() {
  const range = document.createRange();
  document.querySelectorAll(".trend-glyph, .emoji-card.wide .emoji-glyph").forEach(element => {
    element.style.fontSize = "";
    if (!element.clientWidth) return;
    const style = getComputedStyle(element);
    const available = element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    range.selectNodeContents(element);
    const textWidth = range.getBoundingClientRect().width;
    if (textWidth > available) element.style.fontSize = `${Math.max(10, parseFloat(style.fontSize) * available / textWidth * 0.95)}px`;
  });
}

function renderTrending() {
  const collecting = $("#collect-mode").checked;
  $("#trend-grid").innerHTML = trending.map((emoji, index) => `<button class="trend-card${combo.includes(emoji.id) ? " in-combo" : ""}" data-copy="${emoji.id}" aria-label="${collecting ? "Add to combo" : "Copy"} ${escapeHtml(emoji.name)}" title="${collecting ? "Add to combo" : "Click to copy"}: ${escapeHtml(emoji.name)}">
      <span class="trend-rank">${String(index + 1).padStart(2, "0")}</span>
      <span class="trend-glyph">${escapeHtml(emoji.glyph)}</span>
      <span class="trend-foot"><span class="trend-name">${escapeHtml(emoji.name)}</span><span class="trend-copy"><span class="idle">${icon("copy")} ${collecting ? "Add" : "Copy"}</span><span class="done">${icon("check")} Copied</span></span></span>
    </button>`).join("");
}

function render() {
  const list = results();
  renderTrending();
  const titles = { all: "All the little things", popular: "A few crowd favorites", recent: "Your recent little things", favorites: "Your favorite little things" };
  const descriptions = { all: "A collection of cute, ready to copy.", popular: "The little things everyone is loving.", recent: "A little trip down your copy history.", favorites: "A little collection, entirely you." };
  const currentCategory = categories.find(item => item.id === category);
  $("#section-title").textContent = currentCategory ? currentCategory.name : titles[view];
  $("#section-title").insertAdjacentHTML("beforeend", " <span>✦</span>");
  $("#section-description").textContent = descriptions[view];
  $("#result-count").textContent = `${list.length} ${list.length === 1 ? "emoji" : "emojis"}`;
  $("#favorite-count").textContent = favorites.size;
  document.querySelectorAll("[data-view]").forEach(button => {
    const active = button.dataset.view === view && category === "all";
    button.classList.toggle(button.classList.contains("nav-link") ? "selected" : "active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-category]").forEach(button => {
    const active = button.dataset.category === category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  $("#emoji-grid").classList.toggle("kaomoji-grid", textCategories.has(category));
  $("#emoji-grid").innerHTML = list.map(emoji => {
    const saved = favorites.has(emoji.id);
    const name = escapeHtml(emoji.name);
    return `<article class="emoji-card${textCategories.has(emoji.category) ? " wide" : ""}${combo.includes(emoji.id) ? " in-combo" : ""}" data-id="${emoji.id}">
      <button class="emoji-copy" data-copy="${emoji.id}" title="${$("#collect-mode").checked ? "Add to combo" : "Click to copy"}: ${name}" aria-label="${$("#collect-mode").checked ? "Add to combo" : "Copy"} ${name}"><span class="emoji-glyph">${escapeHtml(emoji.glyph)}</span><span class="emoji-name">${name}</span></button>
      <button class="favorite-button${saved ? " saved" : ""}" data-favorite="${emoji.id}" aria-label="${saved ? "Unsave" : "Save"} ${name}" aria-pressed="${saved}" title="${saved ? "Remove favorite" : "Save favorite"}">${icon("heart")}</button>
    </article>`;
  }).join("");
  $("#empty-state").hidden = list.length > 0;
  $("#empty-message").textContent = $("#search").value.trim() ? "Try another word, mood, or emoji." : view === "favorites" ? "Tap the little heart on an emoji to save it here." : view === "recent" ? "Copy your first emoji and it will be waiting here." : "Try a different category to find your little thing.";
  $("#surprise").disabled = list.length === 0;
  fitSymbols();
}

async function copyText(text) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard is unavailable in this browser or context");
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error("Unable to copy to clipboard", error);
    notify("Couldn't copy. Allow clipboard access, or select an emoji and copy it manually.", true);
    return false;
  }
}

async function copyEmoji(id) {
  const emoji = byId.get(id);
  if (!await copyText(emoji.glyph)) return;
  recent = [id, ...recent.filter(item => item !== id)].slice(0, 48);
  persist("little-emoji-recent", recent);
  if (view === "recent") render();
  const cards = document.querySelectorAll(`[data-id="${id}"], .trend-card[data-copy="${id}"]`);
  cards.forEach(card => card.classList.add("just-copied"));
  setTimeout(() => cards.forEach(card => card.classList.remove("just-copied")), 1200);
  notify(`${emoji.glyph} Copied! A little joy, ready to paste.`);
}

function renderCombo() {
  const collecting = $("#collect-mode").checked;
  $("#combo-tray").hidden = !collecting;
  document.body.classList.toggle("collecting", collecting);
  $("#combo-preview").innerHTML = combo.length ? combo.map((id, index) => `<button class="${textCategories.has(byId.get(id).category) ? "text-symbol" : ""}" data-remove="${index}" aria-label="Remove ${escapeHtml(byId.get(id).name)} from combo" title="Click to remove">${escapeHtml(byId.get(id).glyph)}</button>`).join("") : '<span class="emoji-name">Click a few emojis to make it yours.</span>';
  $("#combo-count").textContent = combo.length;
  $("#copy-combo").disabled = combo.length === 0;
  $("#clear-combo").disabled = combo.length === 0;
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.view) {
    view = button.dataset.view;
    category = "all";
    $("#search").value = "";
    render();
  } else if (button.dataset.category) {
    category = button.dataset.category;
    render();
  } else if (button.dataset.search) {
    $("#search").value = button.dataset.search;
    view = "all";
    category = "all";
    render();
    $("#search").focus();
  } else if (button.dataset.favorite) {
    const id = button.dataset.favorite;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    persist("little-emoji-favorites", [...favorites]);
    render();
    document.querySelector(`[data-favorite="${id}"]`)?.focus({ preventScroll: true });
  } else if (button.dataset.copy) {
    if ($("#collect-mode").checked) {
      combo.push(button.dataset.copy);
      renderCombo();
      button.closest(".emoji-card, .trend-card")?.classList.add("in-combo");
    } else {
      void copyEmoji(button.dataset.copy);
    }
  } else if (button.dataset.remove !== undefined) {
    combo.splice(Number(button.dataset.remove), 1);
    renderCombo();
    render();
  }
});
$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", render);
$("#collect-mode").addEventListener("change", () => { renderCombo(); render(); });
$("#clear-combo").addEventListener("click", () => { combo = []; renderCombo(); render(); });
$("#copy-combo").addEventListener("click", async () => {
  if (!combo.length) return;
  const ids = [...combo];
  if (await copyText(ids.map(id => byId.get(id).glyph).join(""))) {
    recent = [...new Set([...ids.slice().reverse(), ...recent])].slice(0, 48);
    persist("little-emoji-recent", recent);
    notify("Your little combo is copied. Go spread some cute!");
    if (view === "recent") render();
  }
});
$("#surprise").addEventListener("click", () => {
  const list = results();
  if (!list.length) return;
  const emoji = list[Math.floor(Math.random() * list.length)];
  if ($("#collect-mode").checked) {
    combo.push(emoji.id);
    renderCombo();
    render();
  } else {
    void copyEmoji(emoji.id);
  }
  document.querySelector(`[data-id="${emoji.id}"]`)?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
});
$("#reset-filter").addEventListener("click", () => {
  view = "all"; category = "all"; $("#search").value = ""; render();
});
$("#see-aesthetic").addEventListener("click", () => {
  view = "all"; category = "aesthetic"; $("#search").value = ""; render();
  $(".browser-section").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    $("#search").focus();
  }
});
buildNavigation();
render();
renderCombo();
let resizeFrame;
window.addEventListener("resize", () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(fitSymbols);
});
document.fonts?.ready.then(fitSymbols);
