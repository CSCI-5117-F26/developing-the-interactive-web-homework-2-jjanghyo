<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
    
    onMount(() => {
        if (page.status === 404) {
            goto(resolve('/404'));
        }
    })
</script>
