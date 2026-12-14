#include "check.h"
#include "ring_queue.cpp"

TEST(starts_empty) {
    RingQueue q(3);
    CHECK(q.empty());
    CHECK(!q.full());
    CHECK_EQ(q.size(), 0);
}

TEST(first_in_first_out) {
    RingQueue q(3);
    CHECK(q.push(1));
    CHECK(q.push(2));
    CHECK(q.push(3));
    CHECK_EQ(q.front(), 1);
    CHECK_EQ(q.pop(), 1);
    CHECK_EQ(q.pop(), 2);
    CHECK_EQ(q.size(), 1);
}

TEST(full_queue_refuses_push) {
    RingQueue q(2);
    CHECK(q.push(1));
    CHECK(q.push(2));
    CHECK(q.full());
    CHECK(!q.push(3));
    CHECK_EQ(q.size(), 2);
    CHECK_EQ(q.pop(), 1);   // 3 never got in
    CHECK_EQ(q.pop(), 2);
}

TEST(wraps_around_the_array) {
    RingQueue q(3);
    q.push(1); q.push(2); q.push(3);
    q.pop(); q.pop();             // front is now near the end of the array
    CHECK(q.push(4));             // these two must wrap to the start
    CHECK(q.push(5));
    CHECK(q.full());
    CHECK_EQ(q.pop(), 3);
    CHECK_EQ(q.pop(), 4);
    CHECK_EQ(q.pop(), 5);
    CHECK(q.empty());
}

TEST(many_rounds) {
    RingQueue q(4);
    int next_in = 0, next_out = 0;
    bool ok = true;
    for (int round = 0; round < 100; ++round) {
        while (q.push(next_in)) ++next_in;
        for (int k = 0; k < 3; ++k) if (q.pop() != next_out++) ok = false;
    }
    CHECK(ok);
    CHECK_EQ(q.size(), 1);
}
