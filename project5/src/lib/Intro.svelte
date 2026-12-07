<script lang="ts">
    const imgs = [
        'intro/0.png',
        'intro/1.png',
        'intro/2.png',
        'intro/3.png',
    ]

    let imgIndex: number = 0;
    const next = () => {
        imgIndex++;
    }
</script>

    {#each imgs as photo, i}
        {#if i == imgIndex}
            <img src={photo} />
        {/if}
    {/each}

<button type="button" onclick={next}>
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
