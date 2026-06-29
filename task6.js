import db, { client } from "./connect.js";

async function run() {
  try {
    const res = await db.collection("Suppliers").aggregate([
      { $unwind: "$sales" },
      {
        $match: {
          "sales.date": {
            $gte: new Date("2006-12-01"),
            $lte: new Date("2006-12-31")
          }
        }
      },
      { $unwind: "$sales.productsSold" },
      {
        $group: {
          _id: "$_id",
          supplierName: { $first: "$name" },
          totalSoldDec2006: { $sum: "$sales.productsSold.quantity" }
        }
      },
      { $project: { supplierName: 1, totalSoldDec2006: 1, _id: 0 } }
    ]).toArray();
    console.log(JSON.stringify(res, null, 2));
  } finally {
    await client.close();
  }
}
run().catch(console.error);