import db from "./connect.js";

// for each product, find suppliers that supply the product at the lowest price


const prods = await db.collection('Products')
    .aggregate([
        {
            $addFields: {
                minPrice: { $min: "$suppliers.price" }
            }
        },
        {
            $project: {
                minPrice: 1,
                name: 1,
                suppliers: {
                    $filter: {
                        input: "$suppliers",
                        as: "item",
                        cond: { $eq: ["$$item.price", "$minPrice"] }
                    }
                }
            }
        },
        // {
        //     $lookup: {
        //         from: "Suppliers",
        //         localField: "suppliers.supplierId",
        //         foreignField: "_id",
        //         as: "good_producers",
        //     },
        // },
    ]
    )
     .project({ minPrice: 1, name: 1, producers:"$good_producers.name", _id: 0 })
    .toArray();


// https://metanit.com/nosql/mongodb/2.7.php
//https://stackoverflow.com/questions/50584694/lookup-nested-array-in-mongodb 
// const prods = await db.collection('Products').find().toArray();
console.log(JSON.stringify(prods, null, 2));
process.exit(0);