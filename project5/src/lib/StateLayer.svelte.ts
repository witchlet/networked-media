export const buttonPresses = $state({
    val: -1,
    increment() {
        this.val++;
        random.random(15);
    },
})

export const random = $state({
    val: -1,
    random(max: number) {
        this.val = Math.floor(Math.random() * max);
    }
})
