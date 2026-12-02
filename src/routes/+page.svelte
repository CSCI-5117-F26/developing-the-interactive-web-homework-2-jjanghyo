<script lang="ts">
	import { goto } from '$app/navigation';
	import { authClient } from '../lib/auth.client';
	import { resolve } from '$app/paths';

    let session = authClient.useSession();

    $effect(() => {
        if ($session.data) {
            // not for logged in people!
            goto(resolve("todos"))
        }
    })

    const signIn = async () => {
        const data = await authClient.signIn.social({
            provider: "github"
        })

        return data;
    }
</script>

<button type="submit" class="submit"
    onclick={async () => {
    await signIn();
    }}
> Sign In wth Github </button>
