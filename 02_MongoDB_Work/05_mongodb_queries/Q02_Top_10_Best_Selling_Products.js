
db.orders.aggregate([
  {
    $unwind: "$order_items"
  },
  {
    $group: {
      _id: {
        product_id: "$order_items.product_id",
        product_name: "$order_items.product_name_snapshot"
      },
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
      total_quantity_sold: -1
    }
  },
  {
    $limit: 10
  }
])
