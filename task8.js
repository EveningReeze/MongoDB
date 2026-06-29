import db, { client } from "./connect.js";

async function run() {
  try {
    const res = await db.collection("Suppliers").aggregate([
      { $unwind: "$sales" },
      {
        $match: {
          "sales.date": {
            $gte: new Date("2006-03-01"),
            $lte: new Date("2006-05-31")
          }
        }
      },
      {
        $addFields: {
          month: { $month: "$sales.date" }
        }
      },
      {
        $group: {
          _id: "$month",
          orderCount: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          month: "$_id",
          orderCount: 1,
          _id: 0
        }
      }
    ]).toArray();
    console.log(JSON.stringify(res, null, 2));
  } finally {
    await client.close();
  }
}
run().catch(console.error);