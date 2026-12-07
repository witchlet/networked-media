<script lang="ts">
    import { imgIndex } from './StateLayer.svelte.ts'
    let img = $derived(`intro/${imgIndex.value}.png`)
</script>

<img src = {img} />
<button type="button" onclick={() => imgIndex.increment()}>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
</button>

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
            border-color: #dddacd;
        }
    }
</style>
