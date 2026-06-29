import db, { client } from "./connect.js";

async function run() {
  try {
    const res = await db.collection("Suppliers").aggregate([
      { $unwind: "$products" },
      { $unwind: "$products.suppliers" },
      {
        $match: {
          "products.suppliers.date": {
            $gte: new Date("2007-01-01"),
            $lte: new Date("2007-01-31")
          }
        }
      },
      { $sort: { "products.suppliers.price": -1 } },
      { $limit: 1 },
      { $project: { name: 1, phoneNumber: 1, _id: 0 } }
    ]).toArray();
    console.log(JSON.stringify(res, null, 2));
  } finally {
    await client.close();
  }
}
run().catch(console.error);