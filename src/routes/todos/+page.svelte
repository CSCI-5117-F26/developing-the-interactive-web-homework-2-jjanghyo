<script>
	import Todo from "../../lib/components/Todo.svelte";
    import { authClient } from '../../lib/auth.client';
	import { onMount } from "svelte";

    let session = authClient.useSession();

    $effect(() => {
        if (!$session.data) {
            window.location.href = "/"
        }
    })

    let newTODO = $state(false);

    let item = $state("");

    async function createTodo(item) {
        const response = await fetch('/api/item', {
            method: 'POST',
            body: JSON.stringify({
                item: item,
                user_id: $session.data?.user.id,
            }), 
        });
        
        const result = await response.json();
        console.log(result);

        await loadTodos();
        newTODO = false;
        item = "";
    };

    let todos = $state([]);

    async function toggleDone(item) {
        const response = await fetch('/api/item', {
            method: 'PATCH',
            body: JSON.stringify({
                id: item._id,
                done: !item.done,
            }),
        });
        
        const result = await response.json();
        console.log(result);

        await loadTodos();
    };

    async function loadTodos() {
        const response = await fetch(`/api/item?user_id=${$session.data?.user.id}`, {
            method: 'GET',
        });
        
        const result = await response.json();
        todos = result.items;
    }

    onMount(() => {
        loadTodos();
    })
</script>

<div class="column is-5" id="new-todo">
    {#each todos as todo}
        <Todo
            {todo}
            ontoggleDone={() => toggleDone(todo)}
        />
    {/each}
    {#if newTODO}
        <form class="box">
            <button class="delete is-small" onclick={() => newTODO = false}></button>
            <div class="field">
                <div class="control">
                <textarea class="textarea" placeholder="Type TO-DO item" bind:value={item}></textarea>
                </div>
            </div>
            <button type="submit" class="button" onclick={() => createTodo(item)}>NEW TO-DO</button>
        </form>
    {:else}
        <button onclick={() => newTODO = true}>
            <span class="icon">
                <i class="fas fa-plus-circle"></i>
                NEW
            </span>
        </button>
    {/if}
</div>

