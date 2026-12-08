<script lang="ts">
    import { buttonPresses, num_audio } from './StateLayer.svelte.ts';
    import DotsPatterns from '../assets/DotsPatterns.json';
    import Canvas from './Canvas.svelte';

    for (let i = 0; i < num_audio; i++) {
        
    }

    let pos = $state([-1, -1]);
    function drawLine(newPos: number[]) {
        // console.log("ITS REALLY HAPPENING FOR REAL");
        pos = [newPos[0], newPos[1]];
    }
</script>
<Canvas {pos} />
{#if buttonPresses.val >= 4}
    {#each DotsPatterns.coordinates as pattern, i}
        {#each pattern as xy}
            <input
                type="radio"
                class="radio"
                name="{i.toString()}"
                style:left="{xy[0]}px"
                style:top="{xy[1]}px"
                onclick={() => drawLine(xy)}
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
