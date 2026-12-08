<script lang="ts">
    let audioElement: HTMLAudioElement;
    import { random } from './StateLayer.svelte.ts'
    let audio = $derived(`audio/${random.val}.mp3`)
    $effect(() => {
        console.log(audio);
        audioElement.play();
    })
</script>

<audio bind:this={audioElement} src = {audio}></audio>
