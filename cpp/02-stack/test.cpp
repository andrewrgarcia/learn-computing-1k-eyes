#include "check.h"
#include "stack.cpp"

TEST(starts_empty_with_room_for_two) {
    IntStack s;
    CHECK(s.empty());
    CHECK_EQ(s.size(), 0);
    CHECK_EQ(s.capacity(), 2);
}

TEST(last_in_first_out) {
    IntStack s;
    s.push(1); s.push(2); s.push(3);
    CHECK_EQ(s.top(), 3);
    CHECK_EQ(s.pop(), 3);
    CHECK_EQ(s.pop(), 2);
    CHECK_EQ(s.size(), 1);
    CHECK_EQ(s.pop(), 1);
    CHECK(s.empty());
}

TEST(top_does_not_remove) {
    IntStack s;
    s.push(5);
    CHECK_EQ(s.top(), 5);
    CHECK_EQ(s.top(), 5);
    CHECK_EQ(s.size(), 1);
}

TEST(capacity_doubles) {
    IntStack s;
    s.push(1); s.push(2);
    CHECK_EQ(s.capacity(), 2);
    s.push(3);
    CHECK_EQ(s.capacity(), 4);
    s.push(4); s.push(5);
    CHECK_EQ(s.capacity(), 8);
}

TEST(survives_many_pushes) {
    IntStack s;
    for (int i = 0; i < 1000; ++i) s.push(i);
    CHECK_EQ(s.size(), 1000);
    CHECK_EQ(s.capacity(), 1024);
    bool order_ok = true;
    for (int i = 999; i >= 0; --i) if (s.pop() != i) order_ok = false;
    CHECK(order_ok);
    CHECK(s.empty());
}
