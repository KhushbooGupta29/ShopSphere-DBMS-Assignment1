
db.orders.aggregate([
  {
    $group: {
      _id: "$order_status",
      total_orders: {
        $sum: 1
      }
    }
  },
  {
    $group: {
      _id: null,
      statuses: {
        $push: {
          order_status: "$_id",
          total_orders: "$total_orders"
        }
      },
      grand_total: {
        $sum: "$total_orders"
      }
    }
  },
  {
    $unwind: "$statuses"
  },
  {
    $project: {
      _id: 0,
      order_status: "$statuses.order_status",
      total_orders: "$statuses.total_orders",
      percentage: {
        $round: [
          {
            $multiply: [
              {
                $divide: [
                  "$statuses.total_orders",
                  "$grand_total"
                ]
              },
              100
            ]
          },
          2
        ]
      }
    }
  },
  {
    $sort: {
      total_orders: -1
    }
  }
])
