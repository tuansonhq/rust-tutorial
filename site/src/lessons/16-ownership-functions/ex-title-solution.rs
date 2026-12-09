// @expect ok
fn main() {
    let title = make_title();
    println!("Tiêu đề: {title}");
}

fn make_title() -> String {
    let t = String::from("Rust Book");
    t
}
