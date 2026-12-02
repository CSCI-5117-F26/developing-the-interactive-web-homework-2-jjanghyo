<script lang="ts">
	import { refreshAll } from '$app/navigation';
	import { onMount } from 'svelte';
    import { authClient } from '../../../lib/auth.client';
	import type { PageProps } from "./$types";

    let { data }: PageProps = $props();

    let id = $state(data.id);
    let item = $state(data.item);
    let done = $state(data.done);

    let session = authClient.useSession();
    let categories = $state([]);
    let currentCat = $state(data.category);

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

    async function loadCategories() {
        const response = await fetch(`/api/category?user_id=${$session.data?.user.id}`, {
            method: 'GET',
        });
        
        const result = await response.json();
        categories = result.categories;
    }

    async function changeCategory(name) {
        const response = await fetch('/api/category', {
            method: 'PATCH',
            body: JSON.stringify({
                id: id,
                name: name,
            }),
        });
        
        const result = await response.json();
        console.log(result);

        await refreshAll();
    };

    onMount(() => {
        loadCategories()
    })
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
        <div class="dropdown is-hoverable">
            <div class="dropdown-trigger">
                <button class="button" aria-haspopup="true" aria-controls="dropdown-menu">
                <span>{currentCat}</span>
                <span class="icon is-small">
                    <i class="fas fa-angle-down" aria-hidden="true"></i>
                </span>
                </button>
            </div>
            <div class="dropdown-menu" id="dropdown-menu" role="menu">
                <div class="dropdown-content">
                    {#each categories as category}
                        <div class="is-flex">
                        <a
                            onclick={() => {
                                currentCat = category.name;
                                changeCategory(category.name);
                            }}
                            class="dropdown-item"
                        >
                            {category.name}
                        </a>
                        </div>
                    {/each}
                </div>
            </div>
            </div>
    </form>
</div>
