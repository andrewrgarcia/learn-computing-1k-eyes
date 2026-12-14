// check.h — a tiny test harness for the C++ problems. No dependencies.
//
//   TEST(name) { CHECK(cond); CHECK_EQ(actual, expected); }
//
// Each test.cpp includes this file once; it provides main(), runs every TEST in
// order and exits 1 if anything failed. You never need to edit it.
#pragma once
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

namespace check {

struct Test { const char* name; void (*fn)(); };
inline std::vector<Test>& tests() { static std::vector<Test> t; return t; }
inline int failures = 0;      // failed checks in the current test
inline const char* current = "";

struct Add { Add(const char* n, void (*f)()) { tests().push_back({n, f}); } };

template <typename T> std::string show(const T& v) {
    std::ostringstream o; o << v; return o.str();
}
inline std::string show(const std::string& s) { return "\"" + s + "\""; }
inline std::string show(bool b) { return b ? "true" : "false"; }
inline std::string show(std::nullptr_t) { return "nullptr"; }
template <typename T> std::string show(const std::vector<T>& v) {
    std::string s = "{";
    for (size_t i = 0; i < v.size(); ++i) s += (i ? ", " : "") + show(v[i]);
    return s + "}";
}

inline void fail(const char* file, int line, const std::string& msg) {
    ++failures;
    std::cout << "    line " << line << ": " << msg << "\n";
    (void)file;
}

}  // namespace check

#define TEST(name)                                              \
    static void name();                                         \
    static check::Add add_##name(#name, name);                  \
    static void name()

#define CHECK(cond)                                                     \
    do { if (!(cond)) check::fail(__FILE__, __LINE__, "CHECK(" #cond ") is false"); } while (0)

#define CHECK_EQ(actual, expected)                                      \
    do {                                                                \
        auto&& a_ = (actual); auto&& e_ = (expected);                   \
        if (!(a_ == e_))                                                \
            check::fail(__FILE__, __LINE__, std::string(#actual) +      \
                " gave " + check::show(a_) + ", expected " + check::show(e_)); \
    } while (0)

int main() {
    int passed = 0, failed = 0;
    for (auto& t : check::tests()) {
        check::failures = 0;
        std::cout << "  " << t.name << "\n";
        t.fn();
        if (check::failures == 0) { ++passed; std::cout << "    ok\n"; }
        else ++failed;
    }
    std::cout << "\n" << passed << " passed, " << failed << " failed" << std::endl;
    return failed == 0 ? 0 : 1;
}
