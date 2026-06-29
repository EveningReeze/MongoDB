import db, { client } from "./connect.js";

async function run() {
  try {
    const res = await db.collection("Suppliers").aggregate([
      { $group: { _id: "$address.city", supplierCount: { $sum: 1 } } },
      { $project: { city: "$_id", supplierCount: 1, _id: 0 } }
    ]).toArray();
    console.log(JSON.stringify(res, null, 2));
  } finally {
    await client.close();
  }
}
run().catch(console.error);