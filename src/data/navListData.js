const navListData = [
    { id: 1, target: "home",       name: "Home",         icon: "bi-house-door",      active: true  },
    { id: 2, target: "categories", name: "Categories",   icon: "bi-window-stack",    active: false },
    { id: 3, target: "wishlist",   name: "My Wishlist",  icon: "bi-heart",           active: false },
    { id: 4, target: "bag",        name: "My Bag",       icon: "bi-bag",             active: false },
    { id: 5, target: "mylibrary",  name: "My Library",   icon: "bi-collection-play", active: false },
    // Виждат го само администраторите
    { id: 6, target: "admin",      name: "Manage Games", icon: "bi-gear",            active: false, adminOnly: true },
];

export default navListData;