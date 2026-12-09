// @expect ok
fn main() {
    let s1 = gives_ownership();        // gives_ownership move giá trị trả về vào s1

    let s2 = String::from("hello");    // s2 vào scope

    let s3 = takes_and_gives_back(s2); // s2 move vào takes_and_gives_back,
                                       // hàm này lại move giá trị trả về vào s3
    println!("{s1} {s3}");
} // s3 ra khỏi scope và bị drop. s2 đã move đi nên không có gì xảy ra.
  // s1 ra khỏi scope và bị drop.

fn gives_ownership() -> String {             // gives_ownership sẽ move giá trị trả về
                                             // cho hàm gọi nó
    let some_string = String::from("yours"); // some_string vào scope

    some_string                              // some_string được trả về và move ra hàm gọi
}

// Hàm này nhận một String và trả về một String.
fn takes_and_gives_back(a_string: String) -> String {
    // a_string vào scope

    a_string // a_string được trả về và move ra hàm gọi
}
