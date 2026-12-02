import { items } from "#lib/mongo.js";
import type { RequestHandler } from "@sveltejs/kit";
import { ObjectId } from "mongodb";

export const PATCH: RequestHandler = async ({ request }) => {
    const { id, item } = await request.json();

    const result = await items.updateOne({
        _id: new ObjectId(id),
    }, {
        $set: {
            item: item,
        }
    });

    return Response.json({
        result: result,
    });
};
