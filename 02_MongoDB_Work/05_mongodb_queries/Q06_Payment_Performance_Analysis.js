
db.payments.aggregate([
  {
    $group: {
      _id: "$payment_status",
      total_transactions: {
        $sum: 1
      },
      total_amount: {
        $sum: "$amount"
      }
    }
  },
  {
    $group: {
      _id: null,
      statuses: {
        $push: {
          payment_status: "$_id",
          total_transactions: "$total_transactions",
          total_amount: "$total_amount"
        }
      },
      grand_total: {
        $sum: "$total_transactions"
      }
    }
  },
  {
    $unwind: "$statuses"
  },
  {
    $project: {
      _id: 0,
      payment_status: "$statuses.payment_status",
      total_transactions: "$statuses.total_transactions",
      total_amount: {
        $round: ["$statuses.total_amount", 2]
      },
      percentage: {
        $round: [
          {
            $multiply: [
              {
                $divide: [
                  "$statuses.total_transactions",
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
      total_transactions: -1
    }
  }
])
