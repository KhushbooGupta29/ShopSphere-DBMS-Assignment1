
db.orders.aggregate([
  {
    $group: {
      _id: {
        year: { $year: "$order_date" },
        month: { $month: "$order_date" }
      },
      total_orders: {
        $sum: 1
      },
      total_revenue: {
        $sum: "$order_total"
      }
    }
  },
  {
    $project: {
      _id: 0,
      year: "$_id.year",
      month: "$_id.month",
      total_orders: 1,
      total_revenue: {
        $round: ["$total_revenue", 2]
      },
      average_order_value: {
        $round: [
          {
            $divide: [
              "$total_revenue",
              "$total_orders"
            ]
          },
          2
        ]
      }
    }
  },
  {
    $sort: {
      year: 1,
      month: 1
    }
  }
])
