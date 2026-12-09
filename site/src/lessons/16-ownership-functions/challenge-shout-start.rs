// @expect compile_fail E0382
fn main() {
    let word = String::from("Rust");

    shout(word);

    println!("Vẫn còn: {word}");
}

fn shout(s: String) {
    println!("{s}!");
}
