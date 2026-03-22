function highestOccurringChar(str) {
    let freq = {};
    let maxChar = '';
    let maxCount = 0;

    for (let ch of str) {
        if (ch !== ' ') {          // ignore spaces
            freq[ch] = (freq[ch] || 0) + 1;

            if (freq[ch] > maxCount) {
                maxCount = freq[ch];
                maxChar = ch;
            }
        }
    }
    return { character: maxChar, count: maxCount };
}

console.log(highestOccurringChar("my name is radheshyam"));