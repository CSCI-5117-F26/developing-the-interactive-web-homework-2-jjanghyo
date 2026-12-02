<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import '@fortawesome/fontawesome-free/css/all.min.css';
	import type { LayoutProps } from './$types';
	import { authClient } from '../lib/auth.client';

    const session = authClient.useSession();

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@1.0.4/css/bulma.min.css">
</svelte:head>

<nav class="navbar" role="navigation" aria-label="main navigation">
  <div class="navbar-brand">
    <p class="navbar-item"><b>WHAT TO-DO?</b></p>
  </div>
</nav>

<div class="columns">
	<div class="column is-one-fifth">
		<aside class="menu">
		<p class="menu-label">Menu</p>
		<ul class="menu-list">
			{#if $session.data}
			<li><a href="/todos">TO-DO</a></li>
			<li><a href="/done">DONE</a></li>
			<li><a onclick={
				async () => {
					await authClient.signOut();
					window.location.href = "/";
				}}>Logout</a></li>
			{:else}
			<li><a href="/">HOME</a></li>
			{/if}
		</ul>
		</aside>
	</div>

	<section class="column">
		{@render children()}
	</section>
</div>
