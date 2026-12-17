
db.orders.aggregate([
  {
    $group: {
      _id: "$customer_id",
      total_orders: {
        $sum: 1
      },
      total_spending: {
        $sum: "$order_total"
      }
    }
  },
  {
    $lookup: {
      from: "customers",
      localField: "_id",
      foreignField: "customer_id",
      as: "customer_details"
    }
  },
  {
    $unwind: "$customer_details"
  },
  {
    $group: {
      _id: "$customer_details.customer_segment",
      total_customers: {
        $sum: 1
      },
      total_orders: {
        $sum: "$total_orders"
      },
      total_revenue: {
        $sum: "$total_spending"
      }
    }
  },
  {
    $project: {
      _id: 0,
      customer_segment: "$_id",
      total_customers: 1,
      total_orders: 1,
      total_revenue: {
        $round: ["$total_revenue", 2]
      },
      average_spending_per_customer: {
        $round: [
          {
            $divide: [
              "$total_revenue",
              "$total_customers"
            ]
          },
          2
        ]
      }
    }
  },
  {
    $sort: {
      total_revenue: -1
    }
  }
])
