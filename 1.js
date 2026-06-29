import db from "./connect.js";


const prods = await db.collection('Products')
    .aggregate([
        {
            $lookup: {
                from: "Suppliers",
                localField: "suppliers.supplierId",
                foreignField: "_id",
                as: "producer",
            },
        },
    ]
    ).toArray();