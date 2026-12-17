
db.orders.aggregate([
  {
    $unwind: "$order_items"
  },
  {
    $lookup: {
      from: "products",
      localField: "order_items.product_id",
      foreignField: "product_id",
      as: "product_details"
    }
  },
  {
    $unwind: "$product_details"
  },
  {
    $group: {
      _id: "$product_details.category",
      total_quantity_sold: {
        $sum: "$order_items.quantity"
      },
      total_revenue: {
        $sum: "$order_items.line_total"
      }
    }
  },
  {
    $sort: {
      total_revenue: -1
    }
  }
])
