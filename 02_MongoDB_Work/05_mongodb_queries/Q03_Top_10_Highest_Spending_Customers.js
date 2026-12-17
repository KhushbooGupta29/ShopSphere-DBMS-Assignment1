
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
    $project: {
      _id: 0,
      customer_id: "$_id",
      customer_name: {
        $concat: [
          "$customer_details.first_name",
          " ",
          "$customer_details.last_name"
        ]
      },
      total_orders: 1,
      total_spending: {
        $round: ["$total_spending", 2]
      }
    }
  },
  {
    $sort: {
      total_spending: -1
    }
  },
  {
    $limit: 10
  }
])
