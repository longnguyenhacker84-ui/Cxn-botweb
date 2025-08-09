export const PRODUCT_CATEGORIES = {
  fivem: {
    name: "FiveM Cheats",
    description: "Advanced mod menu cho FiveM servers",
    icon: "fas fa-gamepad",
    gradient: "from-purple-500 to-blue-500"
  },
  launcher: {
    name: "Game Launchers", 
    description: "Multi-game cheat launcher",
    icon: "fas fa-rocket",
    gradient: "from-blue-500 to-cyan-500"
  },
  accounts: {
    name: "Game Accounts",
    description: "Premium game accounts",
    icon: "fas fa-user-crown", 
    gradient: "from-yellow-500 to-orange-500"
  },
  services: {
    name: "Discord Services",
    description: "Custom bot development",
    icon: "fab fa-discord",
    gradient: "from-indigo-500 to-purple-500"
  }
};

export const ORDER_STATUS = {
  pending: {
    label: "Đang xử lý",
    color: "yellow",
    icon: "fas fa-clock"
  },
  processing: {
    label: "Đang thực hiện", 
    color: "blue",
    icon: "fas fa-cog"
  },
  completed: {
    label: "Hoàn thành",
    color: "green", 
    icon: "fas fa-check"
  },
  cancelled: {
    label: "Đã hủy",
    color: "red",
    icon: "fas fa-times"
  }
};

export const PAYMENT_METHODS = [
  {
    id: "momo",
    name: "MoMo",
    icon: "fas fa-mobile-alt",
    description: "Thanh toán qua ví MoMo"
  },
  {
    id: "banking",
    name: "Internet Banking", 
    icon: "fas fa-university",
    description: "Chuyển khoản ngân hàng"
  },
  {
    id: "card",
    name: "Thẻ cào",
    icon: "fas fa-credit-card", 
    description: "Thẻ cào điện thoại"
  }
];
