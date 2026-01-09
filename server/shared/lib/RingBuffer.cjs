/**
 * RingBuffer Implementation
 * A fixed-size buffer that overwrites old data when full.
 */

class RingBuffer {
    constructor(capacity) {
        this.capacity = capacity;
        this.buffer = new Array(capacity);
        this.pointer = 0;
        this.length = 0;
    }

    push(item) {
        this.buffer[this.pointer] = item;
        this.pointer = (this.pointer + 1) % this.capacity;
        if (this.length < this.capacity) {
            this.length++;
        }
    }

    get(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }
        // Calculate actual index in the circular buffer
        // If buffer is full, index 0 is at pointer (oldest)
        // If not full, index 0 is at 0
        let actualIndex;
        if (this.length < this.capacity) {
            actualIndex = index;
        } else {
            actualIndex = (this.pointer + index) % this.capacity;
        }
        return this.buffer[actualIndex];
    }

    toArray() {
        if (this.length < this.capacity) {
            return this.buffer.slice(0, this.length);
        }

        // Reconstruct array from pointer
        const result = new Array(this.capacity);
        for (let i = 0; i < this.capacity; i++) {
            result[i] = this.buffer[(this.pointer + i) % this.capacity];
        }
        return result;
    }

    size() {
        return this.length;
    }

    clear() {
        this.buffer = new Array(this.capacity);
        this.pointer = 0;
        this.length = 0;
    }
}

module.exports = { RingBuffer };
