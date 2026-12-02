import { items, categories } from "#lib/mongo.js";
import type { RequestHandler } from "@sveltejs/kit";
import { ObjectId } from "mongodb";

export const POST: RequestHandler = async ({ request }) => {
    const { name, user_id } = await request.json();

    const result = await categories.insertOne({
        name: name,
        user_id: user_id,
        createdAt: new Date(),
    });

    return Response.json({
        result: result,
    });
};

export const GET: RequestHandler = async ({ url, locals }) => {
    const user_id = url.searchParams.get('user_id') ?? null;

    const results = await categories.find({
        user_id: user_id,
    }).sort({ createdAt: -1 }).toArray();

    return Response.json({
        categories: results,
    });
};

export const DELETE: RequestHandler = async ({ request }) => {
    const { id } = await request.json();

    const result = await categories.deleteOne({
        _id: new ObjectId(id),
    });

    return Response.json({
        result: result,
    });
};

export const PATCH: RequestHandler = async ({ request }) => {
    const { id, name } = await request.json();

    const result = await items.updateOne({
        _id: new ObjectId(id),
    }, {
        $set: {
            category: name,
        }
    });

    return Response.json({
        result: result,
    });
};
