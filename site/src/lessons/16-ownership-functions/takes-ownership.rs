// @expect ok
fn main() {
    let s = String::from("hello"); // s vào scope

    takes_ownership(s);            // giá trị của s move vào hàm...
                                   // ... nên từ đây s không còn hợp lệ

    let x = 5;                     // x vào scope

    makes_copy(x);                 // i32 có Copy nên x KHÔNG bị move,
                                   // dùng tiếp x vẫn được
    println!("x vẫn dùng được: {x}");
} // x ra khỏi scope, rồi tới s. Nhưng s đã move đi nên không có gì xảy ra.

fn takes_ownership(some_string: String) { // some_string vào scope
    println!("{some_string}");
} // some_string ra khỏi scope và `drop` được gọi: bộ nhớ heap được giải phóng

fn makes_copy(some_integer: i32) { // some_integer vào scope
    println!("{some_integer}");
} // some_integer ra khỏi scope. Không có gì đặc biệt.
