<script lang="ts">
    import { buttonPresses } from './StateLayer.svelte.ts'
    import patterns from '../assets/DotsPatterns.json'
</script>

<div>
    {#if buttonPresses.val >= 4}
        {#each patterns.coordinates as xy}
            <input type="radio" class="radio" name="pattern" style="left: {xy[0]}px; top: {xy[1]}px">
        {/each}
    {/if}
</div>

<style>
    div {
        position: absolute;
        width: 100vw;
        height: 100vh;
    }

    .radio {
        position: relative;
    }
</style>
