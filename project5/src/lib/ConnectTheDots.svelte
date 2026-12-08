<script lang="ts">
    import { buttonPresses } from './StateLayer.svelte.ts'
    import patterns from '../assets/DotsPatterns.json'
</script>

{#if buttonPresses.val >= 4}
    {#each patterns.coordinates as pattern, i}
        {#each pattern as xy, j}
            <input
                type="radio"
                class="radio"
                name="{i.toString()}"
                style:left="{xy[0]}px"
                style:top="{xy[1]}px"
            >
        {/each}
    {/each}
{/if}

<style>
    .radio {
        position: absolute;
    }
</style>
