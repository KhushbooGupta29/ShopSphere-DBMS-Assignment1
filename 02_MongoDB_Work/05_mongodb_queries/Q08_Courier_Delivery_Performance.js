
db.deliveries.aggregate([
  {
    $group: {
      _id: "$courier_partner",
      total_deliveries: {
        $sum: 1
      },
      delivered_orders: {
        $sum: {
          $cond: [
            { $eq: ["$delivery_status", "Delivered"] },
            1,
            0
          ]
        }
      },
      average_delivery_days: {
        $avg: {
          $cond: [
            {
              $and: [
                { $ne: ["$dispatch_date", null] },
                { $ne: ["$actual_delivery_date", null] }
              ]
            },
            {
              $divide: [
                {
                  $subtract: [
                    "$actual_delivery_date",
                    "$dispatch_date"
                  ]
                },
                86400000
              ]
            },
            null
          ]
        }
      }
    }
  },
  {
    $project: {
      _id: 0,
      courier_partner: "$_id",
      total_deliveries: 1,
      delivered_orders: 1,
      average_delivery_days: {
        $round: ["$average_delivery_days", 2]
      }
    }
  },
  {
    $sort: {
      average_delivery_days: 1
    }
  }
])
