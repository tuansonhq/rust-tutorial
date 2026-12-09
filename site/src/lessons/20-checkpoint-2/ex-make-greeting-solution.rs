// @expect ok
fn make_greeting(name: &str) -> String {
    let mut greeting = String::from("Xin chào, ");
    greeting.push_str(name);
    greeting
}

fn main() {
    let g = make_greeting("Ferris");
    println!("{g}");
}
