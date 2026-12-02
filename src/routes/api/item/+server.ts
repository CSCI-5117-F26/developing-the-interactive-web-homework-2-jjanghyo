import { items } from "#lib/mongo.js";
import type { RequestHandler } from "@sveltejs/kit";
import { ObjectId } from "mongodb";

export const POST: RequestHandler = async ({ request }) => {
    const { item, user_id } = await request.json();

    const result = await items.insertOne({
        item: item,
        user_id: user_id,
        done: false,
        createdAt: new Date(),
    });

    return Response.json({
        result: result,
    });
};

export const GET: RequestHandler = async ({ url }) => {
    const done = url.searchParams.get('done') ?? false;
    const user_id = url.searchParams.get('user_id') ?? null;

    const results = await items.find({
        done: done? true:false,
        user_id: user_id,
    }).toArray();

    return Response.json({
        items: results,
    });
};

export const PATCH: RequestHandler = async ({ request }) => {
    const { id, done } = await request.json();

    const result = await items.updateOne({
        _id: new ObjectId(id),
    }, {
        $set: {
            done: done,
        }
    });

    return Response.json({
        result: result,
    });
};
