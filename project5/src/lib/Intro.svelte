<script lang="ts">
    import { buttonPresses } from './StateLayer.svelte.ts'
    let img = $derived(`intro/${buttonPresses.val}.png`)
</script>

{#if buttonPresses.val < 4}
    {#if buttonPresses.val >= 0}
        <img src = {img} />
    {/if}

    <button type="button" onclick={() => buttonPresses.increment()}>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    </button>
{/if}

<style>
    img {
        position: absolute;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    button {
        font-size: 16px;
        background-color: red;
        position: absolute;
        bottom: 5%;
        right: 5%;
        padding: 5px 10px;
        border: 2px solid transparent;
        border-radius: 4px;
        transition: border-color 0.3s;

        &:hover {
            border-color: #eeeeee;
        }
    }
</style>
