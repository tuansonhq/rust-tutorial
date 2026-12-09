// @expect ok
fn main() {
    let mut greeting = String::from("Xin chào");
    add_exclaim(&mut greeting);
    println!("{greeting}");
}

fn add_exclaim(s: &mut String) {
    s.push_str("!");
}
