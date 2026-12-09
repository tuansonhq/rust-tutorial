// @expect ok
fn main() {
    let mut list = String::from("táo");

    let first = &list;
    println!("Ban đầu: {first}");

    list.push_str(", cam");
    println!("Bây giờ: {list}");
}
