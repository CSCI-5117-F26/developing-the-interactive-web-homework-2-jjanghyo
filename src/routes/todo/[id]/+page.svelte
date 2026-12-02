<script lang="ts">
	import { refreshAll } from '$app/navigation';
    import { authClient } from '../../../lib/auth.client';
	import type { PageProps } from "./$types";

    let { data }: PageProps = $props();

    let id = $state(data.id);
    let item = $state(data.item);
    let done = $state(data.done);

    let session = authClient.useSession();

    $effect(() => {
        if (!$session.data) {
            window.location.href = "/"
        }
    })

    async function updateTodo() {
        const response = await fetch('/api/update', {
            method: 'PATCH',
            body: JSON.stringify({
                id: id,
                item: item,
            }),
        });

        const result = await response.json();
        console.log(result);

        refreshAll();
    };

    async function toggleDone() {
        await fetch('/api/item', {
            method: 'PATCH',
            body: JSON.stringify({
                id: id,
                done: !done,
            }),
        });

        refreshAll();
    };
</script>

<div class="column" id="new-todo">
    <form class="box">
        <div class="field">
            <div class="control">
            <textarea class="textarea" bind:value={item}></textarea>
            </div>
        </div>
        <button type="submit" class="button" onclick={() => updateTodo()}>UPDATE TO-DO</button>
        <input type="checkbox" checked={done} onchange={toggleDone} /> Mark as done
    </form>
</div>
