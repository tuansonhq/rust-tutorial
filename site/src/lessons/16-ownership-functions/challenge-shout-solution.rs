// @expect ok
fn main() {
    let word = String::from("Rust");

    let word = shout(word);

    println!("Vẫn còn: {word}");
}

fn shout(s: String) -> String {
    println!("{s}!");
    s
}
