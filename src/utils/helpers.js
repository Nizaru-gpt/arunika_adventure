// Format currency to Indonesian Rupiah
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

// Format number with thousand separators
export const formatNumber = (number) => {
  return number.toLocaleString('id-ID');
};

// Calculate rental price for given days
export const calculateRentalPrice = (dailyRate, days) => {
  return dailyRate * days;
};

// Get difficulty color class
export const getDifficultyColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case 'mudah':
      return 'bg-green-100 text-green-800';
    case 'sedang':
      return 'bg-yellow-100 text-yellow-800';
    case 'sulit':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

// Get type icon component
export const getTypeIcon = (type) => {
  const icons = {
    mountain: '🏔️',
    beach: '🏖️',
    lake: '🏞️',
    forest: '🌲'
  };
  return icons[type] || '📍';
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Generate random ID
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Debounce function for search
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Check if destination is suitable for given gear
export const isGearSuitable = (destination, gear) => {
  if (!destination.gear || !gear.category) return false;
  return destination.gear.includes(gear.category);
};

// Get recommended gear for destination
export const getRecommendedGear = (destination, allProducts) => {
  if (!destination.gear) return [];
  
  return allProducts.filter(product => 
    destination.gear.includes(product.category)
  );
};

// Calculate trip budget estimation
export const calculateTripBudget = (destination, selectedGear, days) => {
  const gearCost = selectedGear.reduce((total, gear) => {
    return total + (gear.rentPrice * days);
  }, 0);
  
  // Basic trip costs estimation
  const baseCosts = {
    transportation: 500000,
    accommodation: 200000 * days,
    food: 100000 * days,
    permits: destination.permits?.includes('Rp') ? 
      parseInt(destination.permits.match(/\d+/)?.[0] || 0) * 1000 : 50000
  };
  
  return {
    gear: gearCost,
    transportation: baseCosts.transportation,
    accommodation: baseCosts.accommodation,
    food: baseCosts.food,
    permits: baseCosts.permits,
    total: gearCost + Object.values(baseCosts).reduce((a, b) => a + b, 0)
  };
};

// Get season recommendation
export const getSeasonRecommendation = (destination) => {
  const currentMonth = new Date().getMonth();
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  
  const currentMonthName = monthNames[currentMonth];
  
  if (destination.bestTime?.includes(currentMonthName)) {
    return {
      status: 'ideal',
      message: 'Waktu yang tepat untuk berkunjung!'
    };
  } else {
    return {
      status: 'caution',
      message: 'Pertimbangkan cuaca sebelum berkunjung'
    };
  }
};