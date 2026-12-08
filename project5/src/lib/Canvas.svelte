<script lang="ts">
    let { pos = [-1, -1] } = $props();
    let canvas = $state();
    let ctx = $derived(canvas?.getContext('2d') ?? null);
    $effect(() => {
        if (!canvas) return;
        canvas.width = innerWidth;
        canvas.height = innerHeight;
    })

    let last_pos = [-1, -1];
    $effect(() => {
        if (last_pos[0] != -1) {
            // console.log("ITS HAPPENING!!!");
            console.log(`pos: ${pos}, last_pos: ${last_pos}`);
            console.log(ctx);
            ctx.beginPath();
            ctx.moveTo(last_pos[0], last_pos[1]);
            ctx.lineTo(pos[0] + 8, pos[1] + 8); //NO IDEA WHY ITS OFFSET LOL
            ctx.stroke();
        }
        last_pos = [pos[0] + 8, pos[1] + 8];
    });
</script>

<canvas bind:this={canvas}></canvas>

<style>
    canvas {
    position: absolute;
    pointer-events: none;
    /* z-index: -1000; */
    display: block;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    }
</style>
