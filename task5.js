import db, { client } from "./connect.js";

async function run() {
  try {
    const res = await db.collection("Products").aggregate([
      { $addFields: { minPrice: { $min: "$suppliers.price" } } },
      {
        $project: {
          productName: "$name",
          minPrice: 1,
          cheapSuppliers: {
            $filter: {
              input: "$suppliers",
              as: "s",
              cond: { $eq: ["$$s.price", "$minPrice"] }
            }
          },
          _id: 0
        }
      },
      {
        $lookup: {
          from: "Suppliers",
          localField: "cheapSuppliers.supplierId",
          foreignField: "id",
          as: "supplierInfo"
        }
      },
      { $unwind: "$supplierInfo" },
      {
        $project: {
          productName: 1,
          minPrice: 1,
          supplierName: "$supplierInfo.name",
          supplierPhone: "$supplierInfo.phoneNumber"
        }
      }
    ]).toArray();
    console.log(JSON.stringify(res, null, 2));
  } finally {
    await client.close();
  }
}
run().catch(console.error);