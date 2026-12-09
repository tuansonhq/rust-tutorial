// @expect compile_fail E0502
fn main() {
    let mut list = String::from("táo");

    let first = &list;
    list.push_str(", cam");

    println!("Ban đầu: {first}");
    println!("Bây giờ: {list}");
}
