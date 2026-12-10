<script lang="ts">
    import { buttonPresses, num_patterns } from './StateLayer.svelte.ts';
    import DotsPatterns from '../assets/DotsPatterns.json';
    import Canvas from './Canvas.svelte';


    function dotIsPartOfPattern(coordinate: number[], i: number) {
         let flat = DotsPatterns.coordinates.flat(2); // def not optimal should change to a set lol
         if (flat.some(pair => pair[0] === coordinate[0] && pair[1] === coordinate[1])) {
         return i.toString();
        } else {
        return "0";
        }
    }

    let vw = window.innerWidth; // i don't want this to dynamically change
    let vh = window.innerHeight; // i don't want this to dynamically change

    let positions = $state(Array.from({ length: num_patterns}, (_, i: number) => [DotsPatterns.coordinates[i][0][0], DotsPatterns.coordinates[i][0][1]]));
    function drawLine(pattern_index: number, newPos: number[]) {
        positions[pattern_index] = [newPos[0], newPos[1]];
    }
</script>

{#each positions as position}
    <Canvas pos={position} />
{/each}

{#if buttonPresses.val >= 4}
    {#each {length: vw / 20}, i}
        {#each {length: vh / 20}, j}           
            {#if Number(dotIsPartOfPattern([i, j], i)) != 0}
                <input
                    type="radio"
                    class="radio"
                    name={dotIsPartOfPattern([i, j], i)}
                    style:left="{i * 20}px"
                    style:top="{j * 20}px"
                    onclick={() => drawLine(i, [i * 20, j * 20])}
                />
            {/if}
        {/each}
    {/each}
{/if}
    <!-- {#each DotsPatterns.coordinates as pattern, i} -->
    <!--     {#each pattern as xy} -->
    <!--         <input -->
    <!--             type="radio" -->
    <!--             class="radio" -->
    <!--             name="{i.toString()}" -->
    <!--             style:left="{xy[0]}px" -->
    <!--             style:top="{xy[1]}px" -->
    <!--             onclick={() => drawLine(i, xy)} -->
    <!--         /> -->
    <!--     {/each} -->
    <!-- {/each} -->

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
