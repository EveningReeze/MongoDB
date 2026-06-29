import db, { client } from "./connect.js";

async function run() {
  try {
    const res = await db.collection("Suppliers").aggregate([
      { $unwind: "$products" },
      { $match: { "products.name": "Printer" } },
      { $unwind: "$products.suppliers" },
      {
        $match: {
          "products.suppliers.date": {
            $gte: new Date("2006-06-01"),
            $lte: new Date("2006-08-31")
          }
        }
      },
      { $project: { name: 1, phoneNumber: 1, _id: 0 } },
      { $group: { _id: "$name", phoneNumber: { $first: "$phoneNumber" } } },
      { $project: { name: "$_id", phoneNumber: 1, _id: 0 } }
    ]).toArray();
    console.log(JSON.stringify(res, null, 2));
  } finally {
    await client.close();
  }
}
run().catch(console.error);