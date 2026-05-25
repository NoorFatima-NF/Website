// app.js - Heritage Guild Core Application Script

// Default Data Seeds
const DEFAULT_PRODUCTS = [
    {
        id: "prod-1",
        name: "Traditional Guldasta Vase",
        category: "Pottery",
        subCategory: "Vases",
        price: 12500,
        region: "Punjab",
        origin: "Multan",
        artisan: "Ustad Hafeez",
        rating: 4.9,
        reviews: 42,
        stock: 12,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDv9bmYPp8RgXs4p784_-IUX6StrnURECe1Vtuv4ZvfYjaT47DNCyiOvcMOkteNGKqNGel8ptwoq5015XKaev5nUb0u0ZKRWYxGyIZSHHIfLjy9_m0NP_qUhRBKuf4pQ3GD7IK0WO4YeLa_Zrd9fED_x1NgQmIrdXNPQOWDcmo7F2e3Vx5Iy00JoIRaQGKaSKb4pCaLt_09QPee_7uvaav9LGfTiGIY3MexT8DsKUkP6Tb9iYv8BLUVhxDXr4B6AvxqeEBFeDG4A6s",
        certified: true,
        details: "An authentic Multan blue pottery vase decorated with traditional cobalt and turquoise leaf patterns, hand-painted by master artisans."
    },
    {
        id: "prod-2",
        name: "Premium Silk Ajrak Shawl",
        category: "Textiles",
        subCategory: "Shawls",
        price: 18900,
        region: "Sindh",
        origin: "Bhit Shah",
        artisan: "Saeed Ajrak Studio",
        rating: 5.0,
        reviews: 31,
        stock: 5,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFuoPc3KDK443nN3FYG5HShXnVASYCPn0OjgiSImeVoBCwkBHVs4aq-nlCgI4R_rHQ9xgCE9Gz2gCejlBEq8p-unUK2FWO9PV6zrKDX_gOGyiCAtdm6PaCg482Zfcj-ndwYBHs2ekLsr_wRjifxp5pZJBokTieibEPcQq3eKSEio__Qo0tyHQqti06FxZ_vmPjqicz_kZPOVxm9T_1SovRrOa9AC5lEsChaMPLjHp3XOw0BAVl2FIiFmRwtNdq_Tz2G349TPrHtdk",
        certified: true,
        details: "Hand-blocked Sindhi Ajrak silk shawl utilizing 100% natural madder root and indigo vegetable dyes."
    },
    {
        id: "prod-3",
        name: "Signature Oxblood Chappal",
        category: "Leather",
        subCategory: "Footwear",
        price: 8500,
        region: "KPK",
        origin: "Peshawar",
        artisan: "Ziauddin Leathercraft",
        rating: 4.8,
        reviews: 64,
        stock: 15,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC07zWNHk_3uLNOlxbs-IO12h4AUEaBXYNP9Af8rROkEGc6zLNfzVXwe_Rc7igt9BmSXcRAnrZBX5A95ijH-eT_kw0BgByS5QLFevcEqN40_2xMSufU18vhT9k7fUnmcm2vVmzHxsdiV1tmSRmdNZGhF7MxgPx-hhpQJBo_ndvasDwCBOXr0eexvLobDbxfaIv06r-rKo6U32uACvqdoam36plhZtYrqdaYUgme0TZOEPlgyx23Vxnx3g3iLIyF8YpEbrXsIeij_bM",
        certified: true,
        details: "Traditional Peshawari chappal hand-stitched from premium full-grain cowhide leather with a signature double sole."
    },
    {
        id: "prod-4",
        name: "Hand-Embroidered Pashmina",
        category: "Textiles",
        subCategory: "Shawls",
        price: 45000,
        region: "Kashmir",
        origin: "Srinagar Sector",
        artisan: "Fatima Bano Studio",
        rating: 4.9,
        reviews: 18,
        stock: 3,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqi2MNdlcfxar6NPOkmQbGG-D6G9uZ9-dIiiAKeOmADZ2hqmIwVxSigUFO2gbKmdV9dIPEeHkjWp8NHzQEiE_uQhaEgISvEEn618HbUDtV5Xp84uSgSs86JjUFOG0f7fztaIsMO7ikfHrqJdN261CkHH5TrRYd5x2WxnsN3TZTipN5m2fTJFr7cKyJ_TwGjo7-b7Sqp2l8oWwr5Nxtb3nscM576X8sC-2FLyOY0gjrf5M0JYx7mY_8uIEQawRaMg_NzSwXgWpzpTI",
        certified: true,
        details: "Luxuriously soft pashmina wool shawl featuring extremely intricate hand-needlework floral motifs."
    },
    {
        id: "prod-5",
        name: "Master-Carved Walnut Jewelry Box",
        category: "Woodwork",
        subCategory: "Decor",
        price: 14500,
        region: "Punjab",
        origin: "Chiniot",
        artisan: "Haji Muhammad Anwar",
        rating: 4.9,
        reviews: 29,
        stock: 8,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAizu-yg0kqhdf5io0qVfkqhytAx4FBDfetI3HOaH2dKU-UA7-cNR4nJP4_kxrRDLd_d5VUhl6mhT6CtxuO3Ya7QhaE2yu9HBEzej-i9ijh_nhi75rya14NzPxvsgKlpu5GbQztaM6EVE1htoJw-v7qOh5UXPL3WotQw6RkMi3sFpABvrkR8abcIqybPR3_VraXSsem8RtGc5tpjvLyIbJI7UAWNiy6HUdJzRkx-TCeZsDU36cNK2pTo9kT3wGxjj_V0eCNGNm4baQ",
        certified: true,
        details: "Walnut wood box with intricate brass inlay and hand-carved arabesque borders from Chiniot."
    },
    {
        id: "prod-6",
        name: "Arched Carved Side Table",
        category: "Woodwork",
        subCategory: "Furniture",
        price: 42000,
        region: "Punjab",
        origin: "Chiniot",
        artisan: "Arshad Ali",
        rating: 5.0,
        reviews: 14,
        stock: 2,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCU8SFawfpHtzD0U04RAZezqyyh83Hz6DNdkyLV06xUiAM8SEZaeMeY6cD8PWzGw3xdJJG19EhiTrYi2sQMO4kD7oqUTjiGF-AU1wHwnT3Z9tjUZmCsLGIlG7XVupfC8SLIQP-pi_qu8j1yzruSSJQAMbg9T-8cgrHOqNCGAXUas7e4d6-vlhKea0ySd4MyWE9QKjg5Yzjz8CgRJ7JXNVx5lHHNpe4Q7JaakH2YMUELOuk_5kGedH2JVS8Np-cs_-NDwnn1X-LqKHY",
        certified: true,
        details: "A beautiful mahogany pedestal table carved with delicate floral patterns and finished in a rich satin coat."
    },
    {
        id: "prod-7",
        name: "Nest of Sheesham Bowls",
        category: "Woodwork",
        subCategory: "Tableware",
        price: 8900,
        region: "KPK",
        origin: "Peshawar",
        artisan: "Ziauddin Khan",
        rating: 4.8,
        reviews: 11,
        stock: 10,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDE4pP3eFDNOs0MTnjWWIYXYAUnIm0ehcXr5KeY6zbYrxL_tgu4mWCQExX9mP7c4QodKDW2LS00H0JN-MnfTsvyw7ZIt-Y3cgl5hry-ZhZm4pzLw0ksQeG7AzbL8xRZCJH91PLuITI-HYEZ6tk6CvPTBxlJ5fn8gztpbE_gBrObKcXhcS8T4KZWWfzEI-zhjmVksiUYmG0EYrFR5abHqehfpm0EFoUfgcivRCLbMym_PK6valMK1BKfG6FFM0w5aosIqG_JRR4Q17g",
        certified: false,
        details: "A stack of three nesting bowls turned from a single piece of dark seasoned Sheesham hardwood."
    },
    {
        id: "prod-8",
        name: "Geometric Cedar Wall Relief",
        category: "Woodwork",
        subCategory: "Decor",
        price: 28000,
        region: "Balochistan",
        origin: "Quetta",
        artisan: "Mir Baloch",
        rating: 4.7,
        reviews: 9,
        stock: 4,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiBULwvYDmRzDQbpVx5W-szGhluvpM_hZgmSPLCtKSZxQ-tyn8_4P0l5wHuLG1e59CnrhN9eJSMguNtUrgUGxHOgwyjHGgesenJsNynVVrZ3qO19hsY2aX0nrZR4L5eABt_AToZyg6Z6lIikHz2J5MRBikQAozUR8ZSfJuubRg4_Rf6YDNhPjirt6rsY1RUfnMB8cLPfBacIzRH7gD9NemNhzm0PYVUYsrMUH9Cab-1AwYJbyic9dO8ZVBpY5xUKdYRZPxLwnvReQ",
        certified: true,
        details: "Detailed cedar wood carving featuring complex Islamic geometry panels, ideal for luxury home decor."
    },
    {
        id: "prod-9",
        name: "Hand-Polished Rosewood Utensils",
        category: "Woodwork",
        subCategory: "Tableware",
        price: 4200,
        region: "Sindh",
        origin: "Karachi",
        artisan: "Fatima Bano",
        rating: 5.0,
        reviews: 35,
        stock: 20,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2HIW2NfeFUN7FLDIzuCSvpQSfDAZ6aYwsBNHBxDTG0QPYDjzju13qKSSakT3lty4PkNqZyML_dbCxu5udvn4EV1nglmoIVs_fYqWTcu5NJDp8hOyxbPMc2Cqe8TgluQq77TkxtrLCkoKMlwDuVhqlXndtcPnUqc0fHRsYI44h1PaM8eBtsCh1Rd7mEnW-X3glTLxRWuSagxdnATnV8A-fhK7yv9IEpRy9X1RJH-t8XLcVGkwMkJhhE9OeY-WuFPi0SAZD5GsfrDs",
        certified: false,
        details: "Minimalist kitchen serving set made from eco-friendly reclaimed dark Indian rosewood."
    },
    {
        id: "prod-10",
        name: "Lacquered Wood Art Vases",
        category: "Woodwork",
        subCategory: "Vases",
        price: 18750,
        region: "Punjab",
        origin: "Multan",
        artisan: "Shaheen Crafts",
        rating: 4.9,
        reviews: 22,
        stock: 6,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0ELxTWgWDwHYWIj0psPQde_1jCz2uxG-21EXa29AMXKByHCVuSgO6Z7t8l3KP59V7KKQUzj3MRa7nTrs5TM26Q7WXR91YSIpNQtOd5U2I4F3cmS-4c_2k_LxoisHdglKThLueRWE6jfvx70ZSzVVCFdl9OZD95TTii7X1c0O0XTvNBJ68QlZTRllD3guPvgrxpVR9k35He7uMti40w-z8ABtSQKsES7sJEyYIFI__AabrGY9g1C3HAJN8oRLAJfi-JxbqlRwI3Bc",
        certified: true,
        details: "A pair of decorative vases turned from mango wood and coated in traditional bright lacquer layers."
    },
    {
        id: "prod-11",
        name: "Signature Indigo Floral Vase",
        category: "Pottery",
        subCategory: "Vases",
        price: 12500,
        region: "Punjab",
        origin: "Multan",
        artisan: "Multan Ceramics",
        rating: 4.8,
        reviews: 128,
        stock: 12,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWld6X4HY9p7L_ghSnoc45lPZUNOv7r_2Ia7Lvg0-jfTVluR04e7rGdQHOiC_AXr1m24ZR3E2IWxL0Ha-cX4EW4ULfXI6u1fpdGWRS5CY_-Y_uJFtdACL4rkclMcEdBsU8Shla436RdYBhYmKEVR_BcoLB9jCx5RJTIVaeyYmSUscgK7K-CZnklzsmDzsGfLBVdfNKQJIpjYCOasXEQr0koL6YKTilnE1wwCyH5UmSLAB2WZ9wn-DjqZ3VQPftVLA6VLAfSl0_5SQ",
        certified: true,
        details: "Elegant tall vase featuring hand-brushed indigo vines, glazed in Master Ahmad's custom 950°C kilns."
    },
    {
        id: "prod-12",
        name: "Celestial Geometry Wall Plate",
        category: "Pottery",
        subCategory: "Plates",
        price: 8200,
        region: "Punjab",
        origin: "Multan",
        artisan: "Multan Ceramics",
        rating: 5.0,
        reviews: 43,
        stock: 9,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCngN_crknPYRHMBJeYwH-6B2IFPyEaARVWN6jRz2dljVunDVzOvx5lFN49dTd9OwAZC0hwlNlb1zBz3EniC0jn9ySZV0yeWWK6BJNDVT0kKPG3KDwe75tbKICbsB_HtriJEX-4W2xOHNz-U8cDXfaeBA8pAKNWdLB_BdsrUCmFgJEIdx9M-axpAAoYbKj98kUZKq3rgGSe_nIpQl8TraXp3AubWByrzaitGyfvNguz755PGokbUuZJqKRq5-VhNfIovM8MiNYeVOw",
        certified: true,
        details: "Deep cobalt geometric design wall hanging plate. Features pre-drilled back holes for easy gallery mounting."
    },
    {
        id: "prod-13",
        name: "Mosque Pattern Accent Tile",
        category: "Pottery",
        subCategory: "Tiles",
        price: 1800,
        region: "Punjab",
        origin: "Multan",
        artisan: "Multan Ceramics",
        rating: 4.9,
        reviews: 77,
        stock: 50,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuADsFuYJvTRa1CCSs7lpDqqnVD5NPm_SdaPUHhfrMbKweTlaf0KjzpokqWz4NVMh1V4_yNPNgVEZhe13RgZmXrZrYSniF0L49lBBH8gQUz-fZkDStKOdZYqu9XQKpRzFZFkkxqX69QOFAnkGo1VkNnRmD3kOAkjANUGU5RsVW3ay5a9Q0s4tHneAXLE_vJL_fSyNQHuzX1h7tDdBh8DQDr2vgLaVzdIm7V9thf_cwy64prQ1QzTqtswcBgvMu80J30a49Pso1UXyc4",
        certified: true,
        details: "Authentic decorative square tile glazed in the 800-year-old tradition. Heat, fire, and water resistant."
    },
    {
        id: "prod-14",
        name: "Azure Splash Serving Bowl",
        category: "Pottery",
        subCategory: "Tableware",
        price: 15000,
        region: "Punjab",
        origin: "Multan",
        artisan: "Multan Ceramics",
        rating: 4.7,
        reviews: 14,
        stock: 4,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3UNaJQz13fzC7jfOV1DQALICtHZ22CF-wUeQlejXEOMSNELvUX-ZUshGT7jzdBavEBIObrkD0wFhHhWSA6EWlyyPPutm-J920A4qoIt8Y4IVHxg8v_hAlKnXIds_IZjONCKDWMh17dnK2feCvSPR3mvBsAgn_SpQRrKdqqpOR4bUcGXiGbEwDCuEmtSA7k_R3qbClsblIaYnWqd6yNM1nVWBmdGw7iZjymNvxouOV1nCpZDQhwCYZaQHGfbaXeiJW5W70IeFhyPk",
        certified: true,
        details: "Abstract splash glazed pottery bowl blending modern aesthetics with ancestral clay processes."
    }
];

const DEFAULT_ORDERS = [
    {
        orderId: "HG-2026-88219",
        date: "2026-05-20",
        items: [
            { productId: "prod-11", quantity: 1, name: "Signature Indigo Floral Vase", price: 12500, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWld6X4HY9p7L_ghSnoc45lPZUNOv7r_2Ia7Lvg0-jfTVluR04e7rGdQHOiC_AXr1m24ZR3E2IWxL0Ha-cX4EW4ULfXI6u1fpdGWRS5CY_-Y_uJFtdACL4rkclMcEdBsU8Shla436RdYBhYmKEVR_BcoLB9jCx5RJTIVaeyYmSUscgK7K-CZnklzsmDzsGfLBVdfNKQJIpjYCOasXEQr0koL6YKTilnE1wwCyH5UmSLAB2WZ9wn-DjqZ3VQPftVLA6VLAfSl0_5SQ" }
        ],
        subtotal: 12500,
        shipping: 450,
        tax: 2125,
        total: 15075,
        status: "Shipped", // Ordered, Shipped, Delivered
        courier: "Leopard Courier: 8229104022",
        arrivalDate: "Oct 24, 6:00 PM",
        paymentMethod: "JazzCash",
        shippingAddress: {
            name: "Zainab Khan",
            street: "House 42, Block G, Phase 5 DHA",
            city: "Lahore",
            phone: "+92 321 4567890"
        }
    }
];

const DEFAULT_USER = {
    name: "Zainab Khan",
    initials: "ZK",
    phone: "+92 321 4567890",
    street: "House 42, Block G, Phase 5 DHA",
    city: "Lahore",
    province: "Punjab",
    zipCode: "54000",
    balance: 45200,
    loyaltyPoints: 750
};

// Initialize Database in LocalStorage
function initDB() {
    if (!localStorage.getItem("hg_products")) {
        localStorage.setItem("hg_products", JSON.stringify(DEFAULT_PRODUCTS));
    }
    if (!localStorage.getItem("hg_orders")) {
        localStorage.setItem("hg_orders", JSON.stringify(DEFAULT_ORDERS));
    }
    if (!localStorage.getItem("hg_user")) {
        localStorage.setItem("hg_user", JSON.stringify(DEFAULT_USER));
    }
    if (!localStorage.getItem("hg_cart")) {
        localStorage.setItem("hg_cart", JSON.stringify([]));
    }
    if (!localStorage.getItem("hg_followed_artisans")) {
        localStorage.setItem("hg_followed_artisans", JSON.stringify([]));
    }
}
initDB();

// Getter and Setter Helpers
function getProducts() {
    return JSON.parse(localStorage.getItem("hg_products")) || [];
}

function saveProducts(products) {
    localStorage.setItem("hg_products", JSON.stringify(products));
}

function getOrders() {
    return JSON.parse(localStorage.getItem("hg_orders")) || [];
}

function saveOrders(orders) {
    localStorage.setItem("hg_orders", JSON.stringify(orders));
}

function getUser() {
    return JSON.parse(localStorage.getItem("hg_user")) || DEFAULT_USER;
}

function saveUser(user) {
    localStorage.setItem("hg_user", JSON.stringify(user));
}

function getCart() {
    return JSON.parse(localStorage.getItem("hg_cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("hg_cart", JSON.stringify(cart));
    // Trigger cart count update
    syncHeader();
}

function getFollowedArtisans() {
    return JSON.parse(localStorage.getItem("hg_followed_artisans")) || [];
}

function saveFollowedArtisans(followed) {
    localStorage.setItem("hg_followed_artisans", JSON.stringify(followed));
}

// Shopping Cart Core Operations
function addToCart(productId, quantity = 1) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) {
        showToast("Product not found!", "error");
        return;
    }

    let cart = getCart();
    const existingIndex = cart.findIndex(item => item.productId === productId);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({ productId, quantity });
    }

    saveCart(cart);
    showToast(`Added ${product.name} to your gallery.`, "success");
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.productId !== productId);
    saveCart(cart);
    showToast("Item removed from cart.", "info");
}

// Update quantity on cart page
function updateCartQty(productId, delta) {
    let cart = getCart();
    const index = cart.findIndex(item => item.productId === productId);
    if (index > -1) {
        cart[index].quantity += delta;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
            showToast("Item removed from cart.", "info");
        }
        saveCart(cart);
    }
}

function clearCart() {
    saveCart([]);
}

// Global Toast System
function showToast(message, type = "success") {
    // Create toast container if it doesn't exist
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.className = "fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `px-6 py-4 rounded-lg shadow-xl text-white font-title-sm text-sm flex items-center gap-3 transition-all duration-300 transform translate-y-10 opacity-0 pointer-events-auto`;
    
    // Icon & Color mapping
    let icon = "info";
    let bg = "bg-primary";
    if (type === "success") {
        icon = "check_circle";
        bg = "bg-primary"; // Pakistani Green
    } else if (type === "error") {
        icon = "error";
        bg = "bg-[#ba1a1a]"; // Luxury red
    } else if (type === "info") {
        icon = "info";
        bg = "bg-[#5e604d]"; // Secondary cream-neutral
    }

    toast.classList.add(bg);
    toast.innerHTML = `
        <span class="material-symbols-outlined">${icon}</span>
        <span>${message}</span>
        <button class="material-symbols-outlined text-xs ml-4 cursor-pointer hover:opacity-80" onclick="this.parentElement.remove()">close</button>
    `;

    container.appendChild(toast);

    // Fade in
    setTimeout(() => {
        toast.classList.remove("translate-y-10", "opacity-0");
    }, 10);

    // Auto dismiss
    setTimeout(() => {
        toast.classList.add("opacity-0", "translate-y-[-10px]");
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Light / Dark Theme Manager
function initTheme() {
    const isDark = localStorage.getItem("hg_theme") === "dark";
    if (isDark) {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
    } else {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
    }
}

function toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
        localStorage.setItem("hg_theme", "light");
        showToast("Switched to Light Editorial mode.", "info");
    } else {
        document.documentElement.classList.remove("light");
        document.documentElement.classList.add("dark");
        localStorage.setItem("hg_theme", "dark");
        showToast("Switched to Dark Obsidian mode.", "info");
    }
    // Update any theme togglers
    updateThemeTogglers();
}

function updateThemeTogglers() {
    const togglers = document.querySelectorAll(".theme-toggle-btn");
    const isDark = document.documentElement.classList.contains("dark");
    togglers.forEach(btn => {
        btn.innerHTML = isDark 
            ? `<span class="material-symbols-outlined">light_mode</span>`
            : `<span class="material-symbols-outlined">dark_mode</span>`;
    });
}

// Global Nav & Footer Binding and Syncing
function syncHeader() {
    // 1. Sync Shopping Bag Badges
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Find shopping bag buttons and update them
    const bagButtons = document.querySelectorAll("button .material-symbols-outlined[data-icon='shopping_bag'], button .material-symbols-outlined:contains('shopping_bag'), [data-icon='shopping_bag']");
    
    // Update or create badge on standard bags
    document.querySelectorAll("button").forEach(btn => {
        const iconSpan = btn.querySelector(".material-symbols-outlined");
        if (iconSpan && (iconSpan.innerText.trim() === "shopping_bag" || iconSpan.getAttribute("data-icon") === "shopping_bag")) {
            // Check if badge exists
            let badge = btn.querySelector(".cart-badge");
            if (totalItems > 0) {
                if (!badge) {
                    badge = document.createElement("span");
                    badge.className = "cart-badge absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold";
                    btn.classList.add("relative");
                    btn.appendChild(badge);
                }
                badge.innerText = totalItems;
            } else {
                if (badge) badge.remove();
            }
        }
    });

    // 2. Sync UserInitials / Profiles
    const user = getUser();
    const profileButtons = document.querySelectorAll("button .material-symbols-outlined[data-icon='account_circle'], [data-icon='account_circle']");
    profileButtons.forEach(btn => {
        // Replace icon with a custom rounded badge with user initials if logged in
        const parent = btn.parentElement;
        if (parent && parent.tagName === "BUTTON") {
            parent.innerHTML = `
                <div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
                    ${user.initials}
                </div>
            `;
            // Bind click to open dashboard
            parent.onclick = (e) => {
                e.preventDefault();
                window.location.href = "buyer-dashboard.html";
            };
        }
    });
}

// Connect common navigation elements on DOM Load
function bindNavigation() {
    // Inject Theme Toggle into navbar if missing
    const navbars = document.querySelectorAll("nav, header");
    navbars.forEach(nav => {
        if (!nav.querySelector(".theme-toggle-btn") && nav.querySelector(".flex")) {
            const flexContainer = nav.querySelector(".flex.items-center.gap-base, .flex.items-center.gap-gutter, .flex.items-center.gap-4, .flex.items-center.space-x-6");
            if (flexContainer) {
                const toggleBtn = document.createElement("button");
                toggleBtn.className = "theme-toggle-btn p-2 text-on-surface-variant hover:text-primary transition-all rounded-full hover:bg-surface-container";
                toggleBtn.addEventListener("click", (e) => {
                    e.preventDefault();
                    toggleTheme();
                });
                flexContainer.insertBefore(toggleBtn, flexContainer.firstChild);
            }
        }
    });

    updateThemeTogglers();

    // Map general Links in headers
    document.querySelectorAll("nav a, header a, footer a").forEach(link => {
        const text = link.innerText.trim().toLowerCase();
        if (text === "pottery" || text === "blue pottery" || text === "ceramics") {
            link.href = "discovery.html?category=Pottery";
        } else if (text === "textiles" || text === "woven textiles" || text === "block print textiles") {
            link.href = "discovery.html?category=Textiles";
        } else if (text === "leather" || text === "handicrafts") {
            link.href = "discovery.html?category=Leather";
        } else if (text === "woodwork" || text === "hand-carved woodwork") {
            link.href = "discovery.html?category=Woodwork";
        } else if (text === "artisans" || text === "meet artisans" || text === "artisan profiles") {
            link.href = "artisan.html";
        } else if (text === "heritage guild" || text === "home") {
            link.href = "index.html";
        } else if (text === "vendor portal" || text === "seller dashboard") {
            link.href = "vendor-portal.html";
        }
    });

    // Map shopping bag buttons to cart.html
    document.querySelectorAll("button").forEach(btn => {
        const iconSpan = btn.querySelector(".material-symbols-outlined");
        if (iconSpan && (iconSpan.innerText.trim() === "shopping_bag" || iconSpan.getAttribute("data-icon") === "shopping_bag")) {
            btn.onclick = (e) => {
                e.preventDefault();
                window.location.href = "cart.html";
            };
        }
    });
}

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    bindNavigation();
    syncHeader();
});
