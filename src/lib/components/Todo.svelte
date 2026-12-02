<script>
	import { goto } from "$app/navigation";

    let { todo, ontoggleDone } = $props();
</script>

<div class="text">
    <input
        type="checkbox"
        checked={todo.done}
        onchange={ontoggleDone} />
    <span class:done={todo.done} onclick={() => goto(`/todo/${todo._id}`)}>{todo.item}</span>
</div>
<style>
    .text {
        overflow: hidden;
        width: 100%;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
    }

    .done {
    color: gray;
    text-decoration: line-through;
    }
</style>

