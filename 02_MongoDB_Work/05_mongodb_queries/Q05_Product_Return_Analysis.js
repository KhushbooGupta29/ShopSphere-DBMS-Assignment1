
db.returns.aggregate([
  {
    $group: {
      _id: "$return_reason",
      total_returns: {
        $sum: 1
      }
    }
  },
  {
    $group: {
      _id: null,
      reasons: {
        $push: {
          return_reason: "$_id",
          total_returns: "$total_returns"
        }
      },
      grand_total: {
        $sum: "$total_returns"
      }
    }
  },
  {
    $unwind: "$reasons"
  },
  {
    $project: {
      _id: 0,
      return_reason: "$reasons.return_reason",
      total_returns: "$reasons.total_returns",
      percentage: {
        $round: [
          {
            $multiply: [
              {
                $divide: [
                  "$reasons.total_returns",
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
      total_returns: -1
    }
  }
])

