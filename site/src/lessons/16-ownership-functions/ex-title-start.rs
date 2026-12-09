// @expect compile_fail E0308
fn main() {
    let title = make_title();
    println!("Tiêu đề: {title}");
}

fn make_title() {
    let t = String::from("Rust Book");
    t
}
