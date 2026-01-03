// db/data.ts

export const metrics = {
  revenue: [
    { date: "2025-01-01", value: 12000 },
    { date: "2025-01-02", value: 13500 },
    { date: "2025-01-03", value: 12800 },
    { date: "2025-01-04", value: 14500 },
    { date: "2025-01-05", value: 15000 },
    { date: "2025-01-06", value: 16200 },
    { date: "2025-01-07", value: 15800 },
  ],

  users: {
    total: 1380,
    activeToday: 346,
    newToday: 42,
    churnedToday: 11,
  },

  regions: [
    { name: "North", value: 5200, growth: 6.2 },
    { name: "South", value: 4100, growth: -1.4 },
    { name: "East", value: 6300, growth: 9.1 },
    { name: "West", value: 3200, growth: 2.3 },
  ],

  products: [
    { name: "Analytics Core", revenue: 8200 },
    { name: "Insights Pro", revenue: 5400 },
    { name: "Data Sync", revenue: 3200 },
  ],
};
