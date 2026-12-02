<script>
	import Todo from "../../../lib/components/Todo.svelte";
    import { authClient } from '../../../lib/auth.client';
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import { page } from "$app/state";

    let session = authClient.useSession();

    $effect(() => {
        if (!$session.data) {
            window.location.href = "/"
        }
    })

    let newTODO = $state(false);
    let newCategory = $state(false);

    let item = $state("");
    let category = $state("");
    let currentCat = $state(page.params.category);

    async function createTodo(item) {
        const response = await fetch('/api/item', {
            method: 'POST',
            body: JSON.stringify({
                item: item,
                user_id: $session.data?.user.id,
                category: currentCat,
            }), 
        });
        
        const result = await response.json();
        console.log(result);

        await loadTodos();
        newTODO = false;
        item = "";
    };

    async function createCategory(name) {
        const response = await fetch('/api/category', {
            method: 'POST',
            body: JSON.stringify({
                name: name,
                user_id: $session.data?.user.id,
            }), 
        });
        
        const result = await response.json();
        console.log(result);

        await loadCategories();
        newCategory = false;
        category = "";
    };
    
    let todos = $state([]);
    let categories = $state([]);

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

    async function deleteCategory(id) {
        const response = await fetch('/api/category', {
            method: 'DELETE',
            body: JSON.stringify({
                id: id,
            }),
        });
        
        const result = await response.json();

        await loadCategories();
    }

    async function loadTodos() {
        const response = await fetch(`/api/item?user_id=${$session.data?.user.id}&category=${currentCat}`, {
            method: 'GET',
        });
        
        const result = await response.json();
        todos = result.items;
    }

    async function loadCategories() {
        const response = await fetch(`/api/category?user_id=${$session.data?.user.id}`, {
            method: 'GET',
        });
        
        const result = await response.json();
        categories = result.categories;
    }

    onMount(() => {
        loadTodos();
        loadCategories();
    })
</script>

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
                        goto(`/todos/${category.name}`);
                        loadTodos();
                    }}
                    class="dropdown-item"
                >
                    {category.name}
                </a>
                <button class="delete is-small" onclick={() => deleteCategory(category._id)}></button>
            </div>
        {/each}
        <hr class="dropdown-divider" />
        <div class="field">
            <div class="control">
            <input type="text" placeholder="Type new category" bind:value={category}>
            </div>
        </div>
        <button type="submit" class="button is-small" onclick={() => createCategory(category)}>New Category</button>
    </div>
  </div>
</div>

<div class="column is-5" id="new-todo">
    {#each todos as todo (todo._id)}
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
