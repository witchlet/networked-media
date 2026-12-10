<script lang="ts">
    import { buttonPresses, num_patterns } from './StateLayer.svelte.ts';
    import DotsPatterns from '../assets/DotsPatterns.json';
    import Canvas from './Canvas.svelte';

    let positions = $state(Array.from({ length: num_patterns}, (_, i: number) => [DotsPatterns.coordinates[i][0][0], DotsPatterns.coordinates[i][0][1]]));
    function drawLine(pattern_index: number, newPos: number[]) {
        positions[pattern_index] = [newPos[0], newPos[1]];
    }
</script>

{#each positions as position}
    <Canvas pos={position} />
{/each}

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
