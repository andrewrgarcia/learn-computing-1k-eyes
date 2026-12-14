class RingQueue {
public:
    explicit RingQueue(int capacity) {
    }

    ~RingQueue() {
    }

    RingQueue(const RingQueue&) = delete;
    RingQueue& operator=(const RingQueue&) = delete;

    bool push(int v) {
        return false;
    }

    int pop() {
        return 0;
    }

    int front() const {
        return 0;
    }

    int size() const { return 0; }
    bool empty() const { return true; }
    bool full() const { return false; }

private:
    // choose your own members: the array, its capacity, where the front is, how many items
};
