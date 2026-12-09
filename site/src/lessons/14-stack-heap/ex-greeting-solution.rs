// @expect ok
fn main() {
    let mut greeting = String::from("Xin chào");

    greeting.push_str(", Lan!");

    println!("{greeting}");
}
