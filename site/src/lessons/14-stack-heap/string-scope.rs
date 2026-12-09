// @expect ok
fn main() {
    {
        let s = String::from("hello"); // s có hiệu lực từ đây
        println!("{s}");
    }                                  // hết scope: Rust gọi drop, bộ nhớ heap được trả lại

    println!("Đã ra khỏi scope");
}
