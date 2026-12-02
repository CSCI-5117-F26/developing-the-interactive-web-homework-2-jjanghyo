import { items } from "#lib/mongo.js";
import { ObjectId } from "mongodb";
import type { PageServerLoad } from './$types';
import { redirect } from "@sveltejs/kit";

export const load: PageServerLoad = async ({ params, locals }) => {
    const id = params.id;

    const item = await items.findOne({
        _id: new ObjectId(id),
        user_id: locals.user.id
    });

    return {
        id: id,
        item: item.item,
        done: item.done,
        category: item.category,
    };
};
