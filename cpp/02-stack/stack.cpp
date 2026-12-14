class IntStack {
public:
    IntStack() {
    }

    ~IntStack() {
    }

    IntStack(const IntStack&) = delete;             // no copies (see README)
    IntStack& operator=(const IntStack&) = delete;

    void push(int v) {
    }

    int pop() {
        return 0;
    }

    int top() const {
        return 0;
    }

    int size() const { return 0; }
    bool empty() const { return true; }
    int capacity() const { return 0; }

private:
    int* data_ = nullptr;
    int size_ = 0;
    int capacity_ = 0;
};
