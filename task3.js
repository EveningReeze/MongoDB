import db, { client } from "./connect.js";

async function run() {
  try {
    const res = await db.collection("Suppliers").aggregate([
      { $unwind: "$products" },
      { $unwind: "$products.suppliers" },
      {
        $addFields: {
          itemTotal: { $multiply: ["$products.stock", "$products.suppliers.price"] }
        }
      },
      { $group: { _id: null, totalStockCost: { $sum: "$itemTotal" } } },
      { $project: { totalStockCost: 1, _id: 0 } }
    ]).toArray();
    console.log(JSON.stringify(res, null, 2));
  } finally {
    await client.close();
  }
}
run().catch(console.error);