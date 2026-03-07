
const STORAGE_KEY = "family-flow-v2";
const BUILD_VERSION = "v2.8.0";
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEAL_TYPES = ["breakfast", "lunch", "dinner"];
const STORE_ORDER = ["HEB", "Costco", "Walmart", "Target", "Aldi", "African Store", "General"];

const RECIPES = {
  breakfast: {
    cinnamonWaffles: {
      title: "Cinnamon Waffles",
      ingredients: [
        ["All-purpose flour", "2 cups", "HEB"],
        ["Baking powder", "1 tbsp", "HEB"],
        ["Ground cinnamon", "1 tsp", "HEB"],
        ["Sugar", "2 tbsp", "HEB"],
        ["Eggs", "2", "HEB"],
        ["Milk", "1.75 cups", "HEB"],
        ["Melted butter", "4 tbsp", "HEB"]
      ],
      steps: [
        "Whisk flour, baking powder, cinnamon, and sugar.",
        "Whisk eggs, milk, and melted butter in another bowl.",
        "Combine wet and dry mixtures until just mixed.",
        "Cook in waffle iron until golden.",
        "Serve with fruit or syrup."
      ]
    },
    greekYogurtBowl: {
      title: "Greek Yogurt Fruit Bowl",
      ingredients: [
        ["Greek yogurt", "2 cups", "HEB"],
        ["Mixed berries", "2 cups", "Costco"],
        ["Granola", "1 cup", "HEB"],
        ["Honey", "2 tbsp", "HEB"],
        ["Almonds", "0.5 cup", "HEB"]
      ],
      steps: [
        "Spoon yogurt into bowls.",
        "Top with berries and granola.",
        "Drizzle honey.",
        "Add almonds and serve chilled."
      ]
    },
    akaraToast: {
      title: "Akara Toast Stack",
      ingredients: [
        ["Brown beans", "2 cups", "African Store"],
        ["Onion", "1", "HEB"],
        ["Scotch bonnet", "1", "African Store"],
        ["Salt", "1 tsp", "HEB"],
        ["Bread slices", "8", "HEB"],
        ["Vegetable oil", "for frying", "HEB"]
      ],
      steps: [
        "Soak, peel, and blend beans with onion and pepper.",
        "Season batter with salt and whisk.",
        "Fry batter spoonfuls until golden.",
        "Toast bread and layer akara.",
        "Serve hot."
      ]
    }
  },
  lunch: {
    salmonPasta: {
      title: "Creamy Salmon Pasta",
      ingredients: [
        ["Salmon fillet", "3 pieces", "Costco"],
        ["Penne pasta", "2 packs", "HEB"],
        ["Cooking cream", "2 cups", "HEB"],
        ["Garlic", "4 cloves", "HEB"],
        ["Parmesan", "1 cup", "HEB"],
        ["Spinach", "2 cups", "HEB"]
      ],
      steps: [
        "Cook pasta and reserve some pasta water.",
        "Pan-sear salmon and flake it.",
        "Cook garlic, cream, parmesan, and spinach.",
        "Toss pasta into sauce.",
        "Fold in salmon and serve."
      ]
    },
    suyaQuesadilla: {
      title: "Suya Beef Quesadilla",
      ingredients: [
        ["Ground beef", "1 kg", "Costco"],
        ["Suya spice", "2 tbsp", "African Store"],
        ["Tortilla wraps", "2 packs", "HEB"],
        ["Mozzarella", "2 cups", "HEB"],
        ["Bell pepper", "2", "HEB"],
        ["Onion", "1", "HEB"]
      ],
      steps: [
        "Cook beef with onion, peppers, and suya spice.",
        "Layer tortilla, cheese, and beef filling.",
        "Toast both sides until crispy.",
        "Slice and serve."
      ]
    },
    chickenCouscous: {
      title: "Three-Color Chicken Couscous",
      ingredients: [
        ["Couscous", "2 packs", "HEB"],
        ["Chicken breast", "1.5 kg", "HEB"],
        ["Red bell pepper", "2", "HEB"],
        ["Yellow bell pepper", "2", "HEB"],
        ["Green peas", "1 cup", "HEB"],
        ["Chicken stock", "1 carton", "HEB"]
      ],
      steps: [
        "Cook chicken cubes until browned.",
        "Saute peppers and peas.",
        "Hydrate couscous in hot stock.",
        "Mix couscous, chicken, and vegetables.",
        "Fluff and serve."
      ]
    }
  },
  dinner: {
    partyJollof: {
      title: "Party Jollof Rice",
      ingredients: [
        ["Basmati rice", "1 bag", "HEB"],
        ["Tomato paste", "4 sachets", "HEB"],
        ["Blended tomatoes", "4 cups", "HEB"],
        ["Onions", "6", "HEB"],
        ["Chicken stock", "2 cartons", "HEB"],
        ["Thyme and curry", "2 tbsp", "HEB"]
      ],
      steps: [
        "Saute onions and fry tomato paste.",
        "Add blended tomatoes and simmer.",
        "Stir in rice and stock.",
        "Cook on low heat until tender.",
        "Rest and serve."
      ]
    },
    coconutRice: {
      title: "Oven-Baked Coconut Rice",
      ingredients: [
        ["Long grain rice", "2 bags", "HEB"],
        ["Coconut milk", "3 cans", "HEB"],
        ["Chicken breast", "1.5 kg", "HEB"],
        ["Mixed vegetables", "3 cups", "HEB"],
        ["Onion", "2", "HEB"],
        ["Garlic", "4 cloves", "HEB"]
      ],
      steps: [
        "Parboil rice and drain.",
        "Saute onion, garlic, chicken, and vegetables.",
        "Combine with rice and coconut milk.",
        "Bake covered at 375F until done.",
        "Fluff and serve."
      ]
    },
    sweetPotatoStew: {
      title: "Sweet Potato Ram Stew",
      ingredients: [
        ["Ram meat", "1 kg", "African Store"],
        ["Sweet potatoes", "8", "HEB"],
        ["Carrots", "5", "HEB"],
        ["Tomatoes", "3", "HEB"],
        ["Onion", "1", "HEB"],
        ["Scotch bonnet", "1", "African Store"]
      ],
      steps: [
        "Cook ram meat until tender.",
        "Blend tomatoes, onion, and pepper; cook base.",
        "Add sweet potatoes and carrots.",
        "Stir in cooked meat and simmer.",
        "Adjust seasoning and serve."
      ]
    }
  }
};


const RECIPE_IMAGES = {};
const DEFAULT_STORE_PRODUCTS = {
  HEB: [
    { name: "H-E-B White Sandwich Bread", price: 2.98, tags: ["bread", "white"] },
    { name: "H-E-B Whole Wheat Bread", price: 3.28, tags: ["bread", "wheat"] },
    { name: "H-E-B Brioche Bread", price: 4.29, tags: ["bread", "brioche"] },
    { name: "H-E-B Honey Wheat Bread", price: 3.48, tags: ["bread", "honey"] },
    { name: "H-E-B Milk Gallon", price: 3.89, tags: ["milk"] },
    { name: "H-E-B Eggs 18ct", price: 5.49, tags: ["eggs"] },
    { name: "H-E-B Basmati Rice", price: 14.99, tags: ["rice"] },
    { name: "H-E-B Penne Pasta", price: 2.79, tags: ["pasta"] },
    { name: "H-E-B Coconut Milk", price: 2.69, tags: ["coconut", "milk"] }
  ],
  Costco: [
    { name: "Kirkland Salmon Fillet", price: 24.99, tags: ["salmon"] },
    { name: "Kirkland Mixed Berries", price: 11.99, tags: ["berries"] },
    { name: "Kirkland Ground Beef", price: 18.99, tags: ["beef"] }
  ],
  Walmart: [
    { name: "Great Value White Bread", price: 2.24, tags: ["bread", "white"] },
    { name: "Great Value Wheat Bread", price: 2.48, tags: ["bread", "wheat"] }
  ],
  Target: [{ name: "Good and Gather Bread Loaf", price: 3.49, tags: ["bread"] }],
  Aldi: [{ name: "Aldi Wheat Bread", price: 2.29, tags: ["bread", "wheat"] }],
  "African Store": [
    { name: "Dry Beans Bag", price: 9.99, tags: ["beans"] },
    { name: "Ram Meat Pack", price: 19.99, tags: ["ram", "meat"] }
  ],
  General: []
};

const HEB_STAPLES = [
  ["H-E-B Whole Wheat Bread", "2 loaves", "HEB", 6.56],
  ["H-E-B Milk Gallon", "2 gallons", "HEB", 7.78],
  ["H-E-B Eggs 18ct", "1 pack", "HEB", 5.49],
  ["H-E-B Basmati Rice", "1 bag", "HEB", 14.99]
];

const DEFAULT_WEEK_PLAN = {
  Monday: { breakfast: "cinnamonWaffles", lunch: "salmonPasta", dinner: "partyJollof" },
  Tuesday: { breakfast: "greekYogurtBowl", lunch: "suyaQuesadilla", dinner: "coconutRice" },
  Wednesday: { breakfast: "akaraToast", lunch: "chickenCouscous", dinner: "sweetPotatoStew" },
  Thursday: { breakfast: "cinnamonWaffles", lunch: "salmonPasta", dinner: "partyJollof" },
  Friday: { breakfast: "greekYogurtBowl", lunch: "suyaQuesadilla", dinner: "coconutRice" },
  Saturday: { breakfast: "akaraToast", lunch: "chickenCouscous", dinner: "sweetPotatoStew" },
  Sunday: { breakfast: "cinnamonWaffles", lunch: "salmonPasta", dinner: "partyJollof" }
};

const defaultState = {
  users: [
    { id: "u1", username: "dad", password: "family123", name: "Dad", role: "master" },
    { id: "u2", username: "mom", password: "family123", name: "Mom", role: "admin" },
    { id: "u3", username: "kid1", password: "family123", name: "Kid 1", role: "kid" },
    { id: "u4", username: "kid2", password: "family123", name: "Kid 2", role: "kid" }
  ],
  currentUserId: null,
  meals: {},
  groceries: [],
  chores: [],
  messages: [],
  notifications: [],
  storeProducts: structuredClone(DEFAULT_STORE_PRODUCTS)
};

let state = loadState();

const authCard = document.getElementById("authCard");
const appArea = document.getElementById("appArea");
const sessionArea = document.getElementById("sessionArea");
const tabs = document.getElementById("tabs");
const mobileTabSelect = document.getElementById("mobileTabSelect");

bindEvents();
applyBuildVersion();
render();
registerPWA();

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const init = structuredClone(defaultState);
    init.meals = normalizeMeals(init.meals);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
    return init;
  }

  try {
    const parsed = JSON.parse(raw);
    const merged = { ...structuredClone(defaultState), ...parsed };
    merged.users = normalizeUsers(merged.users);
    merged.meals = normalizeMeals(merged.meals);
    merged.groceries = (merged.groceries || []).map((g) => ({
      ...g,
      id: g.id || crypto.randomUUID(),
      store: g.store || "General",
      price: normalizePrice(g.price),
      purchased: Boolean(g.purchased),
      by: g.by || "System"
    }));
    merged.chores = (merged.chores || []).map((c) => ({ ...c, id: c.id || crypto.randomUUID(), completed: Boolean(c.completed) }));
    merged.messages = (merged.messages || []).map((m) => ({ ...m, id: m.id || crypto.randomUUID(), createdAt: m.createdAt || new Date().toISOString() }));
    merged.notifications = (merged.notifications || []).map((n) => ({ ...n, id: n.id || crypto.randomUUID(), read: Boolean(n.read), createdAt: n.createdAt || new Date().toISOString() }));
    merged.storeProducts = normalizeStoreProducts(merged.storeProducts);

    if (!merged.users.some((u) => u.role === "master")) {
      const admin = merged.users.find((u) => u.role === "admin");
      if (admin) admin.role = "master";
    }

    return merged;
  } catch {
    const reset = structuredClone(defaultState);
    reset.meals = normalizeMeals(reset.meals);
    return reset;
  }
}

function normalizeUsers(users) {
  const input = Array.isArray(users) ? users : [];
  const normalized = input
    .map((u) => ({
      id: u.id || crypto.randomUUID(),
      username: String(u.username || "").toLowerCase().trim(),
      password: String(u.password || "family123"),
      name: String(u.name || "User").trim(),
      role: mapRole(u.role)
    }))
    .filter((u) => u.username && u.name);

  return normalized.length ? normalized : structuredClone(defaultState.users);
}

function mapRole(role) {
  if (role === "master" || role === "admin" || role === "kid") return role;
  if (role === "member") return "kid";
  return "kid";
}

function normalizeMeals(meals) {
  const result = {};
  DAYS.forEach((day) => {
    const row = meals && meals[day];
    result[day] = {
      breakfast: mapRecipeKey("breakfast", row && row.breakfast ? row.breakfast : null),
      lunch: mapRecipeKey("lunch", row && row.lunch ? row.lunch : null),
      dinner: mapRecipeKey("dinner", row && row.dinner ? row.dinner : null)
    };
  });
  return result;
}

function mapRecipeKey(mealType, key) {
  if (!key) return null;
  const normalized = String(key).trim();
  if (RECIPES[mealType][normalized]) return normalized;

  const legacyMap = {
    waffles: "cinnamonWaffles",
    yoghurtBowl: "greekYogurtBowl",
    akaraBurger: "akaraToast",
    quesadilla: "suyaQuesadilla",
    couscous: "chickenCouscous",
    jollof: "partyJollof",
    ramPottage: "sweetPotatoStew"
  };

  const mapped = legacyMap[normalized];
  return mapped && RECIPES[mealType][mapped] ? mapped : null;
}

function normalizeStoreProducts(input) {
  const output = structuredClone(DEFAULT_STORE_PRODUCTS);
  if (!input || typeof input !== "object") return output;

  STORE_ORDER.forEach((store) => {
    if (!Array.isArray(input[store])) return;
    output[store] = input[store]
      .map((p) => ({
        name: String(p.name || "").trim(),
        price: normalizePrice(p.price),
        tags: Array.isArray(p.tags)
          ? p.tags.map((t) => String(t).toLowerCase().trim()).filter(Boolean)
          : String(p.tags || "").split(",").map((t) => t.toLowerCase().trim()).filter(Boolean)
      }))
      .filter((p) => p.name && p.price != null);
  });

  return output;
}

function normalizePrice(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Number(n.toFixed(2)) : null;
}

function currentUser() {
  return state.users.find((u) => u.id === state.currentUserId) || null;
}

function isMaster(user = currentUser()) {
  return Boolean(user && user.role === "master");
}

function isAdminLike(user = currentUser()) {
  return Boolean(user && (user.role === "master" || user.role === "admin"));
}

function kidUsers() {
  return state.users.filter((u) => u.role === "kid");
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function bindEvents() {
  document.getElementById("loginForm")?.addEventListener("submit", handleLogin);

  tabs?.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const tab = event.target.dataset.tab;
    if (!tab) return;
    activateTab(tab);
  });

  if (mobileTabSelect) {
    mobileTabSelect.addEventListener("change", () => {
      const tab = mobileTabSelect.value;
      if (!tab) return;
      activateTab(tab);
    });
  }

  document.getElementById("refreshHomeBtn")?.addEventListener("click", () => {
    renderHome();
  });

  document.getElementById("homeTab")?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const card = target.closest(".home-card.clickable");
    if (!(card instanceof HTMLElement)) return;

    const tab = card.dataset.openTab;
    if (!tab) return;
    activateTab(tab);
  });

  document.getElementById("randomTodayBtn")?.addEventListener("click", () => {
    const day = currentDayName();
    MEAL_TYPES.forEach((mealType) => {
      state.meals[day][mealType] = randomRecipeKey(mealType);
    });
    saveState();
    renderToday();
    renderWeek();
  });

  document.getElementById("populateWeekBtn")?.addEventListener("click", () => {
    populateWeekFromDefaults();
    saveState();
    renderToday();
    renderWeek();
  });

  document.getElementById("randomWeekBtn")?.addEventListener("click", () => {
    randomizeWeek();
    saveState();
    renderToday();
    renderWeek();
  });

  document.getElementById("weekPrintBtn")?.addEventListener("click", () => window.print());

  document.getElementById("lockLandscapeBtn")?.addEventListener("click", async () => {
    try {
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock("landscape");
      } else {
        alert("Landscape lock is not supported on this browser.");
      }
    } catch {
      alert("Could not lock orientation. Use your device rotate lock for landscape.");
    }
  });

  document.getElementById("weekMatrix")?.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) return;
    if (!target.classList.contains("meal-picker")) return;

    const day = target.dataset.day;
    const mealType = target.dataset.mealtype;
    if (!day || !mealType) return;

    state.meals[day][mealType] = target.value || null;
    saveState();
    renderToday();
    renderWeek();
  });

  document.getElementById("todayMealCards")?.addEventListener("click", handleRecipeButtonClick);
  document.getElementById("weekMatrix")?.addEventListener("click", handleRecipeButtonClick);

  document.getElementById("buildShoppingBtn")?.addEventListener("click", () => {
    buildShoppingFromWeek();
    saveState();
    renderShopping();
    renderMessages();
    renderSession();
  });

  document.getElementById("loadHebStaplesBtn")?.addEventListener("click", () => {
    loadHebStaples();
    saveState();
    renderShopping();
    renderMessages();
    renderSession();
  });

  document.getElementById("groceryStore")?.addEventListener("change", () => {
    maybePrefillFormPrice();
    renderProductSuggestions();
  });

  document.getElementById("groceryItem")?.addEventListener("input", () => {
    maybePrefillFormPrice();
    renderProductSuggestions();
  });

  document.getElementById("productSuggestions")?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const btn = target.closest("button.suggestion-item");
    if (!(btn instanceof HTMLButtonElement)) return;

    const product = btn.dataset.product;
    const price = btn.dataset.price;
    if (!product || !price) return;

    document.getElementById("groceryItem").value = product;
    document.getElementById("groceryPrice").value = price;
    if (!document.getElementById("groceryQty").value.trim()) {
      document.getElementById("groceryQty").value = "1";
    }
    hideProductSuggestions();
  });

  document.getElementById("groceryForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const user = currentUser();
    if (!user) return;

    const item = getValue("groceryItem");
    const qty = getValue("groceryQty");
    const store = getValue("groceryStore") || "General";
    if (!item || !qty) return;

    const manualPrice = normalizePrice(getValue("groceryPrice"));
    const catalogPrice = getCatalogPrice(item, store);

    state.groceries.unshift({
      id: crypto.randomUUID(),
      item,
      qty,
      store,
      price: manualPrice ?? catalogPrice,
      by: user.name,
      purchased: false,
      createdAt: new Date().toISOString()
    });

    notifyKids("grocery", `${user.name} added grocery: ${item} (${qty})`);
    maybePush(`New grocery item: ${item}`);

    document.getElementById("groceryForm").reset();
    document.getElementById("groceryStore").value = "HEB";
    hideProductSuggestions();

    saveState();
    renderShopping();
    renderMessages();
    renderSession();
  });

  document.getElementById("storeFilter")?.addEventListener("change", renderShoppingListOnly);
  document.getElementById("statusFilter")?.addEventListener("change", renderShoppingListOnly);

  document.getElementById("enableNotificationsBtn")?.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      alert("Notifications are not supported on this browser.");
      return;
    }
    const result = await Notification.requestPermission();
    alert(`Notification permission: ${result}`);
  });

  document.getElementById("catalogStoreSelect")?.addEventListener("change", renderCatalogList);
  document.getElementById("catalogForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    upsertCatalogProduct();
  });
  document.getElementById("importCatalogCsvBtn")?.addEventListener("click", importCatalogCsv);

  document.getElementById("catalogList")?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const btn = target.closest("button");
    if (!(btn instanceof HTMLButtonElement)) return;

    const store = btn.dataset.store;
    const product = btn.dataset.product;
    if (!store || !product) return;

    if (btn.classList.contains("delete-product")) {
      deleteCatalogProduct(store, product);
      return;
    }

    if (btn.classList.contains("save-price")) {
      const row = btn.closest("li");
      const input = row ? row.querySelector("input.catalog-price-input") : null;
      if (input instanceof HTMLInputElement) {
        quickSavePrice(store, product, input.value);
      }
      return;
    }

    if (btn.classList.contains("edit-product")) {
      fillCatalogForm(store, product);
    }
  });

  document.getElementById("messageForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const user = currentUser();
    if (!user || !isAdminLike(user)) {
      alert("Only Master/Admin can send messages.");
      return;
    }

    const text = getValue("messageText");
    const audience = getValue("messageAudience") || "all";
    if (!text) return;

    state.messages.unshift({
      id: crypto.randomUUID(),
      fromUserId: user.id,
      fromName: user.name,
      audience,
      text,
      createdAt: new Date().toISOString()
    });

    const targets = audience === "kids" ? kidUsers().map((u) => u.id) : state.users.map((u) => u.id);
    notifyUsers(targets, "message", `${user.name}: ${text}`);
    maybePush(`Message from ${user.name}`);

    document.getElementById("messageForm").reset();
    saveState();
    renderMessages();
    renderSession();
  });

  document.getElementById("markNotificationsReadBtn")?.addEventListener("click", () => {
    const user = currentUser();
    if (!user) return;

    state.notifications.forEach((n) => {
      if (n.userId === user.id) n.read = true;
    });

    saveState();
    renderMessages();
    renderSession();
  });

  document.getElementById("kidForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const actor = currentUser();
    if (!actor || !isMaster(actor)) {
      alert("Only Master can add users.");
      return;
    }

    const name = getValue("kidName");
    const username = getValue("kidUsername").toLowerCase();
    const password = getValue("kidPassword");
    const role = getValue("kidRole") || "kid";

    if (!name || !username || !password) return;
    if (!["kid", "admin"].includes(role)) {
      alert("Role must be Kid or Admin.");
      return;
    }
    if (state.users.some((u) => u.username === username)) {
      alert("Username already exists.");
      return;
    }

    state.users.push({ id: crypto.randomUUID(), username, password, name, role });
    document.getElementById("kidForm").reset();

    saveState();
    renderKids();
    renderChoreAssignees();
  });

  document.getElementById("kidsList")?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const btn = target.closest("button.remove-user");
    if (!(btn instanceof HTMLButtonElement)) return;

    const userId = btn.dataset.userid;
    if (!userId) return;
    removeUser(userId);
  });

  document.getElementById("choreForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const actor = currentUser();
    if (!actor || !isAdminLike(actor)) {
      alert("Only Master/Admin can assign chores.");
      return;
    }

    const title = getValue("choreTitle");
    const assigneeId = getValue("choreAssignee");
    const dueDate = getValue("choreDueDate");
    if (!title || !assigneeId || !dueDate) return;

    const assignee = state.users.find((u) => u.id === assigneeId);
    if (!assignee || assignee.role !== "kid") {
      alert("Assign chores to kids only.");
      return;
    }

    state.chores.unshift({
      id: crypto.randomUUID(),
      title,
      assigneeId,
      dueDate,
      completed: false,
      createdBy: actor.id,
      createdAt: new Date().toISOString()
    });

    notifyUsers([assigneeId], "chore", `New chore: ${title} due ${dueDate}`);
    maybePush(`Chore assigned to ${assignee.name}: ${title}`);

    document.getElementById("choreForm").reset();
    saveState();
    renderChores();
    renderMessages();
    renderSession();
  });

  document.getElementById("choreList")?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const doneBtn = target.closest("button.mark-chore-done");
    if (doneBtn instanceof HTMLButtonElement) {
      const choreId = doneBtn.dataset.choreid;
      if (choreId) markChoreDone(choreId);
      return;
    }

    const removeBtn = target.closest("button.remove-chore");
    if (removeBtn instanceof HTMLButtonElement) {
      const choreId = removeBtn.dataset.choreid;
      if (choreId) removeChore(choreId);
    }
  });

  document.getElementById("closeRecipeBtn")?.addEventListener("click", closeRecipeModal);
  document.getElementById("recipeModal")?.addEventListener("click", (event) => {
    if (event.target instanceof HTMLElement && event.target.id === "recipeModal") closeRecipeModal();
  });
}

function activateTab(tab) {
  const targetPanel = document.getElementById(`${tab}Tab`);
  if (!targetPanel) return;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });

  document.querySelectorAll(".tab").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `${tab}Tab`);
  });

  if (mobileTabSelect) {
    mobileTabSelect.value = tab;
  }

  if (tab === "catalog") renderCatalogList();
  if (tab === "messages") renderMessages();
}
function handleLogin(event) {
  event.preventDefault();
  const username = getValue("username").toLowerCase();
  const password = getValue("password");
  const user = state.users.find((u) => u.username === username && u.password === password);

  if (!user) {
    alert("Invalid username or password.");
    return;
  }

  state.currentUserId = user.id;
  saveState();
  render();
}

function render() {
  const user = currentUser();
  if (!user) {
    authCard.classList.remove("hidden");
    appArea.classList.add("hidden");
    sessionArea.innerHTML = "";
    return;
  }

  authCard.classList.add("hidden");
  appArea.classList.remove("hidden");

  if (!hasFullMealPlan()) {
    populateWeekFromDefaults();
    saveState();
  }

  renderSession();
  renderStoreSelects();
  renderToday();
  renderWeek();
  renderShopping();
  renderCatalog();
  renderChoreAssignees();
  renderKids();
  renderChores();
  renderMessages();
  syncRoleVisibility();

  const active = document.querySelector(".tab-btn.active");
  activateTab(active && active.dataset.tab ? active.dataset.tab : "home");
}

function renderSession() {
  const user = currentUser();
  if (!user) {
    sessionArea.innerHTML = "";
    return;
  }

  sessionArea.innerHTML = `
    <div class="row wrap">
      <div class="muted">${escapeHTML(user.name)} <span class="pill">${escapeHTML(user.role)}</span></div>
      <div class="muted">Unread <span class="pill">${unreadCount(user.id)}</span></div>
    </div>
    <button id="logoutBtn" class="danger">Logout</button>
  `;

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    state.currentUserId = null;
    saveState();
    render();
  });
}

function unreadCount(userId) {
  return state.notifications.filter((n) => n.userId === userId && !n.read).length;
}

function syncRoleVisibility() {
  const user = currentUser();
  if (!user) return;

  const canManageUsers = isMaster(user);
  const canAssignChores = isAdminLike(user);
  const canSendMessages = isAdminLike(user);

  document.getElementById("kidsManager").classList.toggle("hidden", !canManageUsers);
  document.getElementById("choreForm").classList.toggle("hidden", !canAssignChores);
  document.getElementById("messageForm").classList.toggle("hidden", !canSendMessages);

  const hint = document.getElementById("choreRoleHint");
  if (canManageUsers) hint.textContent = "Master can add/remove users. Master and Admin can assign chores.";
  else if (canAssignChores) hint.textContent = "Admin can assign chores to kids.";
  else hint.textContent = "Kids can view chores and mark their own chores as done.";
}
function renderStoreSelects() {
  const options = STORE_ORDER.map((store) => `<option value="${escapeHTML(store)}">${escapeHTML(store)}</option>`).join("");

  const groceryStore = document.getElementById("groceryStore");
  const groceryCurrent = groceryStore.value || "HEB";
  groceryStore.innerHTML = options;
  groceryStore.value = STORE_ORDER.includes(groceryCurrent) ? groceryCurrent : "HEB";

  const catalogStore = document.getElementById("catalogStoreSelect");
  const catalogCurrent = catalogStore.value || "HEB";
  catalogStore.innerHTML = options;
  catalogStore.value = STORE_ORDER.includes(catalogCurrent) ? catalogCurrent : "HEB";
}

function hasFullMealPlan() {
  return DAYS.every((day) => {
    const row = state.meals[day];
    if (!row) return false;

    return MEAL_TYPES.every((mealType) => {
      const key = row[mealType];
      return Boolean(key && RECIPES[mealType][key]);
    });
  });
}

function renderHome() {
  const user = currentUser();
  if (!user) return;

  renderHomeTodayMeals();
  renderHomeChores(user);
  renderHomeShopping();
  renderHomeMessages(user);
  renderHomeNotifications(user);
}

function renderHomeTodayMeals() {
  const day = currentDayName();
  const list = document.getElementById("homeTodayMeals");
  if (!list) return;

  const items = MEAL_TYPES.map((mealType) => {
    const key = state.meals[day] ? state.meals[day][mealType] : null;
    const recipe = key && RECIPES[mealType][key] ? RECIPES[mealType][key].title : "Not set";
    return `<li><span><strong>${escapeHTML(capitalize(mealType))}</strong>: ${escapeHTML(recipe)}</span></li>`;
  }).join("");

  list.innerHTML = items;
}

function renderHomeChores(user) {
  const list = document.getElementById("homeChoresDue");
  if (!list) return;

  const rows = state.chores
    .filter((c) => !c.completed && (isAdminLike(user) || c.assigneeId === user.id))
    .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))
    .slice(0, 5);

  if (!rows.length) {
    list.innerHTML = "<li><span>No pending chores.</span></li>";
    return;
  }

  list.innerHTML = rows.map((c) => {
    const assignee = state.users.find((u) => u.id === c.assigneeId);
    return `<li><span>${escapeHTML(c.title)}<br><span class="muted">${escapeHTML(assignee ? assignee.name : "Unknown")} | Due ${escapeHTML(c.dueDate)}</span></span></li>`;
  }).join("");
}

function renderHomeShopping() {
  const summary = document.getElementById("homeBudgetSummary");
  const list = document.getElementById("homeRecentGroceries");
  if (!summary || !list) return;

  const open = sumPrices(state.groceries.filter((g) => !g.purchased));
  const bought = sumPrices(state.groceries.filter((g) => g.purchased));
  summary.textContent = `Open: ${formatMoney(open)} | Bought: ${formatMoney(bought)} | Total: ${formatMoney(open + bought)}`;

  const recent = state.groceries.slice(0, 5);
  if (!recent.length) {
    list.innerHTML = "<li><span>No grocery items yet.</span></li>";
    return;
  }

  list.innerHTML = recent.map((g) => `<li><span>${escapeHTML(g.item)} - ${escapeHTML(g.qty)}<br><span class="muted">${escapeHTML(g.store || "General")} | ${g.price == null ? "No price" : formatMoney(g.price)}</span></span></li>`).join("");
}

function renderHomeMessages(user) {
  const list = document.getElementById("homeRecentMessages");
  if (!list) return;

  const messages = state.messages
    .filter((m) => m.audience === "all" || (m.audience === "kids" && user.role === "kid"))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  if (!messages.length) {
    list.innerHTML = "<li><span>No messages yet.</span></li>";
    return;
  }

  list.innerHTML = messages.map((m) => `<li><span><strong>${escapeHTML(m.fromName)}</strong>: ${escapeHTML(m.text)}<br><span class="muted">${escapeHTML(formatDateTime(m.createdAt))}</span></span></li>`).join("");
}

function renderHomeNotifications(user) {
  const list = document.getElementById("homeRecentNotifications");
  if (!list) return;

  const notes = state.notifications
    .filter((n) => n.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  if (!notes.length) {
    list.innerHTML = "<li><span>No notifications.</span></li>";
    return;
  }

  list.innerHTML = notes.map((n) => `<li><span><strong>${escapeHTML(capitalize(n.type))}</strong>: ${escapeHTML(n.text)}<br><span class="muted">${escapeHTML(formatDateTime(n.createdAt))}</span></span></li>`).join("");
}
function renderToday() {
  const day = currentDayName();
  document.getElementById("todayLabel").textContent = `${day} plan`;

  const cards = document.getElementById("todayMealCards");
  cards.innerHTML = "";

  MEAL_TYPES.forEach((mealType) => {
    const key = state.meals[day][mealType];
    const recipe = key ? RECIPES[mealType][key] : null;
    const card = document.createElement("div");
    card.className = "meal-card";

    if (!recipe) {
      card.innerHTML = `<h3>${capitalize(mealType)}</h3><p class="muted">No meal set.</p>`;
      cards.appendChild(card);
      return;
    }

    card.innerHTML = `
      <img class="meal-thumb" src="${escapeHTML(getRecipeImage(key, mealType))}" alt="${escapeHTML(recipe.title)}" loading="lazy">
      <h3>${capitalize(mealType)}: ${escapeHTML(recipe.title)}</h3>
      <ul>${recipe.ingredients.slice(0, 4).map(([item, qty]) => `<li>${escapeHTML(item)} (${escapeHTML(qty)})</li>`).join("")}</ul>
      <div class="week-cell-actions">
        <button type="button" class="ghost view-recipe" data-day="${escapeHTML(day)}" data-mealtype="${escapeHTML(mealType)}">Open Recipe</button>
      </div>
    `;

    cards.appendChild(card);
  });
}

function renderWeek() {
  const table = document.getElementById("weekMatrix");
  const header = DAYS.map((day) => `<th>${escapeHTML(day)}</th>`).join("");
  const rows = MEAL_TYPES.map((mealType) => {
    const cells = DAYS.map((day) => renderMealCell(day, mealType)).join("");
    return `<tr class="meal-row-${mealType}"><th class="meal-type-col">${capitalize(mealType)}</th>${cells}</tr>`;
  }).join("");

  table.innerHTML = `
    <thead><tr><th class="meal-type-col">Meal</th>${header}</tr></thead>
    <tbody>${rows}</tbody>
  `;
}

function renderMealCell(day, mealType) {
  const key = state.meals[day][mealType];
  const options = Object.entries(RECIPES[mealType])
    .map(([recipeKey, recipe]) => `<option value="${escapeHTML(recipeKey)}" ${recipeKey === key ? "selected" : ""}>${escapeHTML(recipe.title)}</option>`)
    .join("");

  const recipeTitle = key && RECIPES[mealType][key] ? RECIPES[mealType][key].title : "";

  return `
    <td>
      <select class="meal-picker" data-day="${escapeHTML(day)}" data-mealtype="${escapeHTML(mealType)}">
        <option value="">Choose...</option>
        ${options}
      </select>
      ${key ? `<div class="week-recipe-meta"><img class="week-thumb" src="${escapeHTML(getRecipeImage(key, mealType))}" alt="${escapeHTML(recipeTitle)}" loading="lazy"><span class="meta">${escapeHTML(recipeTitle)}</span></div>` : ""}
      ${key ? `<div class="week-cell-actions"><button type="button" class="ghost view-recipe" data-day="${escapeHTML(day)}" data-mealtype="${escapeHTML(mealType)}">Recipe</button></div>` : ""}
    </td>
  `;
}

function handleRecipeButtonClick(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const btn = target.closest("button.view-recipe");
  if (!(btn instanceof HTMLButtonElement)) return;

  const day = btn.dataset.day;
  const mealType = btn.dataset.mealtype;
  if (!day || !mealType) return;

  openRecipeModal(day, mealType);
}

function openRecipeModal(day, mealType) {
  const recipeKey = state.meals[day] ? state.meals[day][mealType] : null;
  if (!recipeKey) return;

  const recipe = RECIPES[mealType][recipeKey];
  if (!recipe) return;

  document.getElementById("recipeTitle").textContent = recipe.title;
  document.getElementById("recipeMeta").textContent = `${day} - ${capitalize(mealType)}`;
  const recipeImage = document.getElementById("recipeImage");
  if (recipeImage) {
    recipeImage.src = getRecipeImage(recipeKey, mealType);
    recipeImage.alt = recipe.title;
  }
  document.getElementById("recipeIngredients").innerHTML = recipe.ingredients
    .map(([item, qty, store]) => `<li>${escapeHTML(item)} - ${escapeHTML(qty)} (${escapeHTML(store)})</li>`)
    .join("");
  document.getElementById("recipeSteps").innerHTML = recipe.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("");

  document.getElementById("recipeModal").classList.remove("hidden");
}

function closeRecipeModal() {
  document.getElementById("recipeModal").classList.add("hidden");
}

function renderShopping() {
  const storeFilter = document.getElementById("storeFilter");
  const stores = ["all", ...new Set(state.groceries.map((g) => g.store || "General"))];
  const selected = storeFilter.value || "all";

  storeFilter.innerHTML = stores.map((s) => `<option value="${escapeHTML(s)}">${escapeHTML(s === "all" ? "All stores" : s)}</option>`).join("");
  if (stores.includes(selected)) storeFilter.value = selected;

  renderBudgetSummary();
  renderShoppingListOnly();
}

function renderBudgetSummary() {
  const open = sumPrices(state.groceries.filter((g) => !g.purchased));
  const bought = sumPrices(state.groceries.filter((g) => g.purchased));
  const total = open + bought;
  document.getElementById("shoppingBudget").textContent = `Estimated budget | Open: ${formatMoney(open)} | Bought: ${formatMoney(bought)} | Total: ${formatMoney(total)}`;
}

function renderShoppingListOnly() {
  const storeFilter = getValue("storeFilter") || "all";
  const statusFilter = getValue("statusFilter") || "all";
  const list = document.getElementById("groceryList");
  list.innerHTML = "";

  const rows = state.groceries.filter((g) => {
    const storeOk = storeFilter === "all" || (g.store || "General") === storeFilter;
    const statusOk = statusFilter === "all" || (statusFilter === "open" && !g.purchased) || (statusFilter === "bought" && g.purchased);
    return storeOk && statusOk;
  });

  if (!rows.length) {
    list.innerHTML = "<li><span>No shopping items yet.</span></li>";
    return;
  }

  rows.forEach((g) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${escapeHTML(g.item)} - ${escapeHTML(g.qty)}</strong>
        <div class="muted">Store: ${escapeHTML(g.store || "General")} | Added by ${escapeHTML(g.by || "System")}</div>
        <div class="muted">Estimated price: ${g.price == null ? "Not set" : formatMoney(g.price)}</div>
      </div>
      <div><span class="badge ${g.purchased ? "done" : "pending"}">${g.purchased ? "Bought" : "Open"}</span></div>
    `;

    if (!g.purchased) {
      const btn = document.createElement("button");
      btn.className = "ghost";
      btn.textContent = "Bought";
      btn.addEventListener("click", () => {
        g.purchased = true;
        saveState();
        renderShopping();
      });
      li.lastElementChild.appendChild(document.createElement("br"));
      li.lastElementChild.appendChild(btn);
    }

    list.appendChild(li);
  });
}

function renderProductSuggestions() {
  const query = getValue("groceryItem").toLowerCase();
  const store = getValue("groceryStore") || "General";
  const box = document.getElementById("productSuggestions");

  if (!query || query.length < 2) {
    hideProductSuggestions();
    return;
  }

  const matches = (state.storeProducts[store] || [])
    .filter((p) => p.name.toLowerCase().includes(query) || p.tags.some((tag) => tag.includes(query)))
    .slice(0, 8);

  if (!matches.length) {
    hideProductSuggestions();
    return;
  }

  box.classList.remove("hidden");
  box.innerHTML = matches
    .map((p) => `<button type="button" class="suggestion-item" data-product="${escapeHTML(p.name)}" data-price="${p.price.toFixed(2)}"><span>${escapeHTML(p.name)}</span><strong>${formatMoney(p.price)}</strong></button>`)
    .join("");
}

function hideProductSuggestions() {
  const box = document.getElementById("productSuggestions");
  box.classList.add("hidden");
  box.innerHTML = "";
}

function maybePrefillFormPrice() {
  const item = getValue("groceryItem");
  const store = getValue("groceryStore") || "General";
  if (!item) return;

  const suggested = getCatalogPrice(item, store);
  if (suggested == null) return;

  const priceInput = document.getElementById("groceryPrice");
  if (!priceInput.value.trim()) priceInput.value = String(suggested);
}

function getCatalogPrice(item, store) {
  const list = state.storeProducts[store] || [];
  const lower = item.toLowerCase();
  const exact = list.find((p) => p.name.toLowerCase() === lower);
  if (exact) return exact.price;

  const fuzzy = list.find((p) => p.name.toLowerCase().includes(lower) || lower.includes(p.name.toLowerCase()));
  return fuzzy ? fuzzy.price : null;
}

function buildShoppingFromWeek() {
  const seen = new Set(state.groceries.map((g) => `${g.item}|${g.store}`.toLowerCase()));

  DAYS.forEach((day) => {
    MEAL_TYPES.forEach((mealType) => {
      const key = state.meals[day][mealType];
      const recipe = key ? RECIPES[mealType][key] : null;
      if (!recipe) return;

      recipe.ingredients.forEach(([item, qty, store]) => {
        const bucket = `${item}|${store}`.toLowerCase();
        if (seen.has(bucket)) return;
        seen.add(bucket);

        state.groceries.push({
          id: crypto.randomUUID(),
          item,
          qty,
          store,
          price: getCatalogPrice(item, store),
          by: "System",
          purchased: false,
          createdAt: new Date().toISOString()
        });
      });
    });
  });

  notifyKids("grocery", "Weekly grocery list generated from meal timetable.");
  maybePush("Shopping list built from week plan.");
}

function loadHebStaples() {
  const seen = new Set(state.groceries.map((g) => `${g.item}|${g.store}`.toLowerCase()));
  HEB_STAPLES.forEach(([item, qty, store, price]) => {
    const key = `${item}|${store}`.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);

    state.groceries.push({
      id: crypto.randomUUID(),
      item,
      qty,
      store,
      price: normalizePrice(price),
      by: "System",
      purchased: false,
      createdAt: new Date().toISOString()
    });
  });

  notifyKids("grocery", "HEB staples added to shopping list.");
  maybePush("HEB staples added.");
}
function renderCatalog() {
  document.getElementById("catalogName").value = "";
  document.getElementById("catalogPrice").value = "";
  document.getElementById("catalogTags").value = "";
  renderCatalogList();
}

function renderCatalogList() {
  const store = getValue("catalogStoreSelect") || "HEB";
  const list = document.getElementById("catalogList");
  list.innerHTML = "";

  const products = [...(state.storeProducts[store] || [])].sort((a, b) => a.name.localeCompare(b.name));
  if (!products.length) {
    list.innerHTML = "<li><span>No products for this store yet.</span></li>";
    return;
  }

  products.forEach((p) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${escapeHTML(p.name)}</strong>
        <div class="muted">${formatMoney(p.price)} | Tags: ${escapeHTML(p.tags.join(", ") || "none")}</div>
      </div>
      <div class="actions">
        <input class="catalog-price-input" type="number" min="0" step="0.01" value="${p.price.toFixed(2)}">
        <button type="button" class="ghost save-price" data-store="${escapeHTML(store)}" data-product="${escapeHTML(p.name)}">Save</button>
        <button type="button" class="ghost edit-product" data-store="${escapeHTML(store)}" data-product="${escapeHTML(p.name)}">Edit</button>
        <button type="button" class="danger delete-product" data-store="${escapeHTML(store)}" data-product="${escapeHTML(p.name)}">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function upsertCatalogProduct() {
  const store = getValue("catalogStoreSelect") || "HEB";
  const name = getValue("catalogName");
  const price = normalizePrice(getValue("catalogPrice"));
  const tags = getValue("catalogTags").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);

  if (!name || price == null) {
    alert("Please provide product name and valid price.");
    return;
  }

  const list = state.storeProducts[store] || [];
  const idx = list.findIndex((p) => p.name.toLowerCase() === name.toLowerCase());
  const product = { name, price, tags };

  if (idx >= 0) list[idx] = product;
  else list.push(product);

  state.storeProducts[store] = list;
  saveState();
  renderCatalogList();
  renderProductSuggestions();
}

function deleteCatalogProduct(store, productName) {
  state.storeProducts[store] = (state.storeProducts[store] || []).filter((p) => p.name !== productName);
  saveState();
  renderCatalogList();
  renderProductSuggestions();
}

function fillCatalogForm(store, productName) {
  const product = (state.storeProducts[store] || []).find((p) => p.name === productName);
  if (!product) return;

  document.getElementById("catalogStoreSelect").value = store;
  document.getElementById("catalogName").value = product.name;
  document.getElementById("catalogPrice").value = product.price.toFixed(2);
  document.getElementById("catalogTags").value = product.tags.join(", ");
}

function quickSavePrice(store, productName, value) {
  const price = normalizePrice(value);
  if (price == null) {
    alert("Enter a valid price.");
    return;
  }

  const list = state.storeProducts[store] || [];
  const product = list.find((p) => p.name === productName);
  if (!product) return;

  product.price = price;
  saveState();
  renderCatalogList();
  renderProductSuggestions();
}

function importCatalogCsv() {
  const text = document.getElementById("catalogCsvInput").value.trim();
  if (!text) {
    alert("Paste CSV rows first.");
    return;
  }

  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  let added = 0;

  lines.forEach((line) => {
    const cols = line.split(",").map((c) => c.trim());
    if (cols.length < 3) return;

    const [storeRaw, name, priceRaw, ...tagParts] = cols;
    const store = STORE_ORDER.includes(storeRaw) ? storeRaw : "General";
    const price = normalizePrice(priceRaw);
    if (!name || price == null) return;

    const tags = tagParts.join(",").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);

    const list = state.storeProducts[store] || [];
    const idx = list.findIndex((p) => p.name.toLowerCase() === name.toLowerCase());
    const item = { name, price, tags };

    if (idx >= 0) list[idx] = item;
    else list.push(item);

    state.storeProducts[store] = list;
    added += 1;
  });

  saveState();
  renderCatalogList();
  renderProductSuggestions();
  alert(`Imported ${added} catalog row(s).`);
}

function renderChoreAssignees() {
  const select = document.getElementById("choreAssignee");
  select.innerHTML = '<option value="">Assign to kid...</option>';

  kidUsers().forEach((kid) => {
    const option = document.createElement("option");
    option.value = kid.id;
    option.textContent = kid.name;
    select.appendChild(option);
  });
}

function renderKids() {
  const list = document.getElementById("kidsList");
  list.innerHTML = "";

  if (!state.users.length) {
    list.innerHTML = "<li><span>No users yet.</span></li>";
    return;
  }

  const actor = currentUser();
  state.users.forEach((u) => {
    const li = document.createElement("li");
    li.innerHTML = `<div><strong>${escapeHTML(u.name)}</strong><div class="muted">@${escapeHTML(u.username)} | ${escapeHTML(u.role)}</div></div>`;

    if (actor && isMaster(actor) && u.id !== actor.id) {
      const btn = document.createElement("button");
      btn.className = "danger remove-user";
      btn.dataset.userid = u.id;
      btn.textContent = "Remove";
      li.appendChild(btn);
    }

    list.appendChild(li);
  });
}

function removeUser(userId) {
  const actor = currentUser();
  if (!actor || !isMaster(actor)) return;

  const target = state.users.find((u) => u.id === userId);
  if (!target) return;
  if (target.role === "master") {
    alert("You cannot remove the master account.");
    return;
  }

  state.users = state.users.filter((u) => u.id !== userId);
  state.chores = state.chores.filter((c) => c.assigneeId !== userId);
  state.notifications = state.notifications.filter((n) => n.userId !== userId);

  saveState();
  renderKids();
  renderChoreAssignees();
  renderChores();
  renderMessages();
}

function renderChores() {
  const user = currentUser();
  const list = document.getElementById("choreList");
  list.innerHTML = "";

  if (!state.chores.length) {
    list.innerHTML = "<li><span>No chores yet.</span></li>";
    return;
  }

  state.chores.forEach((chore) => {
    const assignee = state.users.find((u) => u.id === chore.assigneeId);
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${escapeHTML(chore.title)}</strong>
        <div class="muted">For ${escapeHTML(assignee ? assignee.name : "Unknown")} | Due ${escapeHTML(chore.dueDate)}</div>
      </div>
      <div><span class="badge ${chore.completed ? "done" : "pending"}">${chore.completed ? "Done" : "Pending"}</span></div>
    `;

    const canMark = user && (user.id === chore.assigneeId || isAdminLike(user));
    if (!chore.completed && canMark) {
      const btn = document.createElement("button");
      btn.className = "ghost mark-chore-done";
      btn.dataset.choreid = chore.id;
      btn.textContent = "Mark done";
      li.lastElementChild.appendChild(document.createElement("br"));
      li.lastElementChild.appendChild(btn);
    }

    if (user && isAdminLike(user)) {
      const remove = document.createElement("button");
      remove.className = "danger remove-chore";
      remove.dataset.choreid = chore.id;
      remove.textContent = "Delete";
      li.lastElementChild.appendChild(document.createElement("br"));
      li.lastElementChild.appendChild(remove);
    }

    list.appendChild(li);
  });
}

function markChoreDone(choreId) {
  const chore = state.chores.find((c) => c.id === choreId);
  if (!chore) return;

  chore.completed = true;
  saveState();
  renderChores();
}

function removeChore(choreId) {
  state.chores = state.chores.filter((c) => c.id !== choreId);
  saveState();
  renderChores();
}

function renderMessages() {
  const user = currentUser();
  if (!user) return;

  const myNotifications = state.notifications
    .filter((n) => n.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const notificationList = document.getElementById("notificationList");
  notificationList.innerHTML = "";

  if (!myNotifications.length) {
    notificationList.innerHTML = "<li><span>No notifications.</span></li>";
  } else {
    myNotifications.forEach((n) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div>
          <strong>${escapeHTML(capitalize(n.type))}</strong>
          <div>${escapeHTML(n.text)}</div>
          <div class="muted">${escapeHTML(formatDateTime(n.createdAt))}</div>
        </div>
        <div><span class="badge ${n.read ? "done" : "pending"}">${n.read ? "Read" : "Unread"}</span></div>
      `;
      notificationList.appendChild(li);
    });
  }

  const visibleMessages = state.messages
    .filter((m) => m.audience === "all" || (m.audience === "kids" && user.role === "kid"))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const messageList = document.getElementById("messageList");
  messageList.innerHTML = "";

  if (!visibleMessages.length) {
    messageList.innerHTML = "<li><span>No family messages yet.</span></li>";
    return;
  }

  visibleMessages.forEach((m) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${escapeHTML(m.fromName)}</strong>
        <div>${escapeHTML(m.text)}</div>
        <div class="muted">Audience: ${escapeHTML(m.audience)} | ${escapeHTML(formatDateTime(m.createdAt))}</div>
      </div>
    `;
    messageList.appendChild(li);
  });
}

function notifyKids(type, text) {
  notifyUsers(kidUsers().map((u) => u.id), type, text);
}

function notifyUsers(userIds, type, text) {
  const createdAt = new Date().toISOString();
  [...new Set(userIds)].forEach((id) => {
    state.notifications.unshift({ id: crypto.randomUUID(), userId: id, type, text, read: false, createdAt });
  });
}

function maybePush(body) {
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;

  if (navigator.serviceWorker && navigator.serviceWorker.ready) {
    navigator.serviceWorker.ready.then((reg) => reg.showNotification("Family Flow", { body })).catch(() => new Notification("Family Flow", { body }));
    return;
  }

  new Notification("Family Flow", { body });
}

function populateWeekFromDefaults() {
  DAYS.forEach((day) => {
    state.meals[day] = { ...DEFAULT_WEEK_PLAN[day] };
  });
}

function randomizeWeek() {
  DAYS.forEach((day) => {
    state.meals[day] = {
      breakfast: randomRecipeKey("breakfast"),
      lunch: randomRecipeKey("lunch"),
      dinner: randomRecipeKey("dinner")
    };
  });
}

function getRecipeImage(recipeKey, mealType) {
  if (recipeKey && RECIPE_IMAGES[recipeKey]) return RECIPE_IMAGES[recipeKey];

  const fallback = {
    breakfast: "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=900&q=80",
    lunch: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80",
    dinner: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80"
  };

  return fallback[mealType] || fallback.dinner;
}

function randomRecipeKey(mealType) {
  const keys = Object.keys(RECIPES[mealType]);
  return keys[Math.floor(Math.random() * keys.length)];
}

function sumPrices(items) {
  return Number(items.reduce((sum, item) => sum + (item.price || 0), 0).toFixed(2));
}

function formatMoney(value) {
  return `$${Number(value).toFixed(2)}`;
}

function currentDayName() {
  return DAYS[(new Date().getDay() + 6) % 7];
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function formatDateTime(value) {
  try {
    return new Date(value).toLocaleString();
  } catch {
    return String(value);
  }
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function registerPWA() {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
}

function applyBuildVersion() {
  const el = document.getElementById("buildVersion");
  if (el) el.textContent = BUILD_VERSION;
}




















