<script>
    import LogMouseCoords from './lib/LogMouseCoords.svelte' //for making connect the dots patterns
    import Intro from './lib/Intro.svelte'
    import Audio from './lib/Audio.svelte'
    import ConnectTheDots from './lib/ConnectTheDots.svelte'
</script>

<LogMouseCoords />
<ConnectTheDots />
<section id="center">
    <Intro />
</section>

<Audio />
