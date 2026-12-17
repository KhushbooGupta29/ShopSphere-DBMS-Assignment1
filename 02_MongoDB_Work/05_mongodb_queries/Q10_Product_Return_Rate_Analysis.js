
db.returns.aggregate([
  {
    $group: {
      _id: "$product_id",
      total_return_requests: { $sum: 1 }
    }
  },
  {
    $lookup: {
      from: "orders",
      let: { pid: "$_id" },
      pipeline: [
        { $unwind: "$order_items" },
        {
          $match: {
            $expr: {
              $eq: ["$order_items.product_id", "$$pid"]
            }
          }
        },
        {
          $group: {
            _id: null,
            total_quantity_sold: {
              $sum: "$order_items.quantity"
            }
          }
        }
      ],
      as: "sales_data"
    }
  },
  { $unwind: "$sales_data" },
  {
    $lookup: {
      from: "products",
      localField: "_id",
      foreignField: "product_id",
      as: "product_details"
    }
  },
  { $unwind: "$product_details" },
  {
    $project: {
      _id: 0,
      product_id: "$_id",
      product_name: "$product_details.product_name",
      total_return_requests: 1,
      total_quantity_sold: "$sales_data.total_quantity_sold",
      return_request_to_unit_sales_ratio_pct: {
        $round: [
          {
            $multiply: [
              {
                $divide: [
                  "$total_return_requests",
                  "$sales_data.total_quantity_sold"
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
  { $sort: { return_request_to_unit_sales_ratio_pct: -1 } }
])
