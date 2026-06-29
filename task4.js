import db, { client } from "./connect.js";

async function run() {
  try {
    const res = await db.collection("Suppliers").aggregate([
      { $unwind: "$products" },
      { $unwind: "$products.suppliers" },
      {
        $addFields: {
          goodsSum: { $multiply: ["$products.stock", "$products.suppliers.price"] }
        }
      },
      {
        $group: {
          _id: "$_id",
          supplierName: { $first: "$name" },
          city: { $first: "$address.city" },
          totalSum: { $sum: "$goodsSum" }
        }
      },
      { $match: { totalSum: { $gt: 70000 } } },
      { $project: { supplierName: 1, city: 1, _id: 0 } }
    ]).toArray();
    console.log(JSON.stringify(res, null, 2));
  } finally {
    await client.close();
  }
}
run().catch(console.error);