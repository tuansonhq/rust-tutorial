// @expect ok
fn main() {
    let mut s = String::from("hello");

    {
        let r1 = &mut s;
        r1.push_str(", world");
    } // r1 hết scope ở đây, nên tạo reference mới không sao

    let r2 = &mut s;
    r2.push_str("!");

    println!("{s}");
}
