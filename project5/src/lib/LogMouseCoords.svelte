<script lang="ts">
    let coords = $state({x: 0, y: 0});
    function handleClick(event) {
        console.log(`x: ${event.clientX}, y: ${event.clientY}`)
        coords.x = event.clientX;
        coords.y = event.clientY;
    }
</script>

<svelte:window onclick={handleClick} />
