<script lang="ts">
    import { buttonPresses, num_audio } from './StateLayer.svelte.ts';
    import DotsPatterns from '../assets/DotsPatterns.json';
    import Canvas from './Canvas.svelte';

    let positions = $state(Array.from({ length: 6}, () => [-1, -1]));
    function drawLine(pattern_index: number, newPos: number[]) {
        positions[pattern_index] = [newPos[0], newPos[1]];
    }
</script>

{#each positions as position}
    <Canvas pos={position} />
{/each}
<!-- <Canvas pos={positions[0]} /> -->
<!-- <Canvas pos={positions[1]} /> -->
<!-- <Canvas pos={positions[2]} /> -->
<!-- <Canvas pos={positions[3]} /> -->
<!-- <Canvas pos={positions[4]} /> -->
<!-- <Canvas pos={positions[5]} /> -->

{#if buttonPresses.val >= 4}
    {#each DotsPatterns.coordinates as pattern, i}
        {#each pattern as xy}
            <input
                type="radio"
                class="radio"
                name="{i.toString()}"
                style:left="{xy[0]}px"
                style:top="{xy[1]}px"
                onclick={() => drawLine(i, xy)}
            />
        {/each}
    {/each}
{/if}

<style>
    .radio {
        position: absolute;
    }
    /* canvas { */
    /*     position: absolute; */
    /*     width: 100vw; */
    /*     height: 100vh; */
    /*     pointer-events: none; */
    /* } */
</style>
