// @expect ok
fn main() {
    let name = make_name();
    println!("Tên: {name}");
}

fn make_name() -> String {
    let s = String::from("Ferris");
    s
}
