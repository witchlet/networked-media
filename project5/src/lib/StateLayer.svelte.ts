export const num_audio = 15;
export const num_patterns = 6;
const audioHasBeenPicked = Array(num_audio).fill(false);

export const buttonPresses = $state({
    val: -1,
    increment() {
        this.val++;
        random.random(num_audio);
    },
})

export const random = $state({
    val: -1,
    random(max: number) {
        if (audioHasBeenPicked.every(audio => audio)) {
            audioHasBeenPicked.fill(false);
        }
        do {
            this.val = Math.floor(Math.random() * max);
        } while (audioHasBeenPicked[this.val]);
        audioHasBeenPicked[this.val] = true;
    }
})
