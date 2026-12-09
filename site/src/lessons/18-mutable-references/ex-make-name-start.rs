// @expect compile_fail E0106
fn main() {
    let name = make_name();
    println!("Tên: {name}");
}

fn make_name() -> &String {
    let s = String::from("Ferris");
    &s
}
