#include "check.h"
#include "linked_list.cpp"

TEST(empty_list) {
    Node* head = nullptr;
    CHECK_EQ(size(head), 0);
    CHECK_EQ(to_vector(head), std::vector<int>{});
    CHECK(reverse(head) == nullptr);
}

TEST(push_front_puts_values_first) {
    Node* head = nullptr;
    push_front(head, 3);
    push_front(head, 2);
    push_front(head, 1);
    CHECK_EQ(to_vector(head), (std::vector<int>{1, 2, 3}));
    CHECK_EQ(size(head), 3);
    free_list(head);
}

TEST(push_back_on_empty_and_after) {
    Node* head = nullptr;
    push_back(head, 1);
    CHECK(head != nullptr);
    push_back(head, 2);
    push_back(head, 3);
    CHECK_EQ(to_vector(head), (std::vector<int>{1, 2, 3}));
    free_list(head);
}

TEST(reverse_flips_without_new_nodes) {
    Node* head = nullptr;
    for (int v : {1, 2, 3, 4}) push_back(head, v);
    Node* first = head;
    head = reverse(head);
    CHECK_EQ(to_vector(head), (std::vector<int>{4, 3, 2, 1}));
    CHECK(first != nullptr && first->next == nullptr);  // old head is now the tail
    free_list(head);
}

TEST(reverse_single_node) {
    Node* head = nullptr;
    push_back(head, 7);
    head = reverse(head);
    CHECK_EQ(to_vector(head), std::vector<int>{7});
    free_list(head);
}

TEST(free_list_empties_head) {
    Node* head = nullptr;
    for (int v : {1, 2, 3}) push_front(head, v);
    free_list(head);
    CHECK(head == nullptr);
    CHECK_EQ(size(head), 0);
}
