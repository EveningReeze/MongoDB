import db from "./connect.js";

// total suppliers from each city
const prods = await db.collection('Suppliers')
    .aggregate([
        {
            $group: {
                _id: "$address.city",
                total: { $sum: "$address.house" }
            }
        }
    ]
    )
    .toArray();



console.log(JSON.stringify(prods, null, 2));
process.exit(0);